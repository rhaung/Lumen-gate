/**
 * Lumen Gate — Zero-Dependency Offline RFC 6238 TOTP & QR Code SVG Engine
 *
 * - Generates 160-bit Base32 secrets compatible with Google Authenticator, Authy,
 *   Microsoft Authenticator, and Apple Passwords.
 * - Computes & verifies standard 6-digit SHA-1 TOTP codes (30s period, +-1 step skew).
 * - Renders crisp, 100% offline QR Code SVGs (Byte mode, ECC Level L, auto-version 1..10)
 *   so your secret key NEVER touches any external website or API.
 */
(() => {
  const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

  function base32Encode(bytes) {
    let bits = 0;
    let value = 0;
    let output = "";
    for (let i = 0; i < bytes.length; i++) {
      value = (value << 8) | bytes[i];
      bits += 8;
      while (bits >= 5) {
        output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
        bits -= 5;
      }
    }
    if (bits > 0) {
      output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
    }
    return output;
  }

  function base32Decode(str) {
    const clean = String(str || "")
      .toUpperCase()
      .replace(/[^A-Z2-7]/g, "");
    let bits = 0;
    let value = 0;
    const out = [];
    for (let i = 0; i < clean.length; i++) {
      const idx = BASE32_ALPHABET.indexOf(clean[i]);
      if (idx === -1) continue;
      value = (value << 5) | idx;
      bits += 5;
      if (bits >= 8) {
        out.push((value >>> (bits - 8)) & 0xff);
        bits -= 8;
      }
    }
    return new Uint8Array(out);
  }

  function generateSecret(byteLength = 20) {
    const bytes = new Uint8Array(byteLength);
    crypto.getRandomValues(bytes);
    return base32Encode(bytes);
  }

  function formatSecret(secret) {
    return String(secret || "")
      .replace(/\s+/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function buildOtpAuthUri(accountLabel, secret, issuer = "Lumen") {
    const cleanIssuer = encodeURIComponent(issuer);
    const cleanLabel = encodeURIComponent(`${issuer}:${accountLabel || "Chrome"}`);
    // Standard SHA1 / 6 digits / 30s defaults are implicit in Google Authenticator,
    // keeping the URI compact (Version 4-5 QR) with large, fast-scanning modules.
    return `otpauth://totp/${cleanLabel}?secret=${encodeURIComponent(secret)}&issuer=${cleanIssuer}`;
  }

  async function generateTOTP(secretBase32, timestampSec = Math.floor(Date.now() / 1000), period = 30) {
    const keyBytes = base32Decode(secretBase32);
    const counter = Math.floor(timestampSec / period);
    const msg = new Uint8Array(8);
    let hi = Math.floor(counter / 0x100000000);
    let lo = counter >>> 0;
    for (let i = 3; i >= 0; i--) {
      msg[i] = hi & 0xff;
      hi >>>= 8;
    }
    for (let i = 7; i >= 4; i--) {
      msg[i] = lo & 0xff;
      lo >>>= 8;
    }

    const cryptoKey = await crypto.subtle.importKey(
      "raw",
      keyBytes,
      { name: "HMAC", hash: "SHA-1" },
      false,
      ["sign"]
    );
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, msg));
    const offset = sig[sig.length - 1] & 0x0f;
    const binCode =
      ((sig[offset] & 0x7f) << 24) |
      ((sig[offset + 1] & 0xff) << 16) |
      ((sig[offset + 2] & 0xff) << 8) |
      (sig[offset + 3] & 0xff);

    return String(binCode % 1000000).padStart(6, "0");
  }

  function constantTimeStrEqual(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  }

  async function verifyTOTP(secretBase32, userCode, skewSteps = 1, timestampSec = Math.floor(Date.now() / 1000)) {
    const clean = String(userCode || "").replace(/\s+/g, "");
    if (!/^\d{6}$/.test(clean)) return false;
    for (let delta = -skewSteps; delta <= skewSteps; delta++) {
      const expected = await generateTOTP(secretBase32, timestampSec + delta * 30, 30);
      if (constantTimeStrEqual(clean, expected)) return true;
    }
    return false;
  }

  /* ========================================================================
     Minimal Spec-Compliant Offline QR Code Encoder (Versions 1-10, ECC Level L)
     Supports up to 271 bytes (an otpauth://totp URI is ~100-130 bytes -> V6-V7).
     ======================================================================== */
  // GF(256) with primitive polynomial 0x11d
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  const RS_POLY_CACHE = new Map();

  function rsGeneratorPoly(degree) {
    const cached = RS_POLY_CACHE.get(degree);
    if (cached) return cached;
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    RS_POLY_CACHE.set(degree, poly);
    return poly;
  }

  function rsRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // [version]: { dataCW, ecPerBlock, blocks: [[count, dataCWPerBlock], ...], align: [...] }
  // Verified against ISO/IEC 18004 Table 9 for ECC Level L (versions 1..10)
  const QR_V_L = {
    1:  { dataCW: 19,  ecPerBlock: 7,  blocks: [[1, 19]],            align: [] },
    2:  { dataCW: 34,  ecPerBlock: 10, blocks: [[1, 34]],            align: [6, 18] },
    3:  { dataCW: 55,  ecPerBlock: 15, blocks: [[1, 55]],            align: [6, 22] },
    4:  { dataCW: 80,  ecPerBlock: 20, blocks: [[1, 80]],            align: [6, 26] },
    5:  { dataCW: 108, ecPerBlock: 26, blocks: [[1, 108]],           align: [6, 30] },
    6:  { dataCW: 136, ecPerBlock: 18, blocks: [[2, 68]],            align: [6, 34] },
    7:  { dataCW: 156, ecPerBlock: 20, blocks: [[2, 78]],            align: [6, 22, 38] },
    8:  { dataCW: 194, ecPerBlock: 24, blocks: [[2, 97]],            align: [6, 24, 42] },
    9:  { dataCW: 232, ecPerBlock: 30, blocks: [[2, 116]],           align: [6, 26, 46] },
    10: { dataCW: 274, ecPerBlock: 18, blocks: [[2, 68], [2, 69]],   align: [6, 28, 50] },
  };

  function encodeQRMatrix(text) {
    const bytes = new TextEncoder().encode(text);

    // Choose smallest version (1..10) that fits Byte mode (4-bit mode + 8/16-bit len + bytes)
    let version = 0;
    for (let v = 1; v <= 10; v++) {
      const lenBits = v <= 9 ? 8 : 16;
      const maxBytes = Math.floor((QR_V_L[v].dataCW * 8 - 4 - lenBits) / 8);
      if (bytes.length <= maxBytes) {
        version = v;
        break;
      }
    }
    if (!version) {
      throw new Error("QR payload too long for versions 1-10");
    }

    const spec = QR_V_L[version];
    const bits = [];
    const pushBits = (val, count) => {
      for (let i = count - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode indicator (0100) + length + payload
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Terminator + byte alignment + pad codewords (0xEC, 0x11)
    const maxBits = spec.dataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCodewords.push(b);
    }
    let padToggle = 0;
    while (dataCodewords.length < spec.dataCW) {
      dataCodewords.push(padToggle++ % 2 === 0 ? 0xec : 0x11);
    }

    // Split into blocks & compute RS error correction
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, cwLen] of spec.blocks) {
      for (let b = 0; b < count; b++) {
        const slice = dataCodewords.slice(offset, offset + cwLen);
        offset += cwLen;
        dataBlocks.push(slice);
        ecBlocks.push(Array.from(rsRemainder(slice, spec.ecPerBlock)));
      }
    }

    // Interleave data codewords, then EC codewords
    const finalCW = [];
    const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) finalCW.push(blk[i]);
      }
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (const blk of ecBlocks) {
        finalCW.push(blk[i]);
      }
    }

    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // Finder patterns + separators
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const core = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inside && (border || core));
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns — ONLY skip the 3 finder pattern corners (never skip timing-line overlaps!)
    const pos = spec.align;
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if (
          (i === 0 && j === 0) ||
          (i === 0 && j === pos.length - 1) ||
          (i === pos.length - 1 && j === 0)
        ) {
          continue;
        }
        const r = pos[i];
        const c = pos[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(r + dr, c + dc, dist === 2 || dist === 0);
          }
        }
      }
    }

    // Reserve format information areas & dark module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version information blocks for Version >= 7 (ISO/IEC 18004 BCH(18,6))
    if (version >= 7) {
      let rem = version << 12;
      for (let i = 17; i >= 12; i--) {
        if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
      }
      const vBits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data + EC bits in standard zig-zag order
    const allBits = [];
    for (const cw of finalCW) {
      for (let i = 7; i >= 0; i--) allBits.push((cw >>> i) & 1);
    }

    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            modules[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          }
        }
      }
      upward = !upward;
    }

    // Apply Mask 0 ((r + c) % 2 === 0) and write BCH Format Info for ECC L (01) + Mask 0 (000)
    const maskId = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && (r + c) % 2 === 0) {
          modules[r][c] ^= 1;
        }
      }
    }

    // Format bits: ECC Level L = 0b01, Mask = 0b000 -> ISO/IEC 18004 BCH(15,5)
    const fmtData = (0b01 << 3) | maskId;
    let fmtRem = fmtData << 10;
    for (let i = 14; i >= 10; i--) {
      if ((fmtRem >>> i) & 1) fmtRem ^= 0x537 << (i - 10);
    }
    const fmtBits = ((fmtData << 10) | fmtRem) ^ 0x5412;

    const getFmt = (i) => ((fmtBits >>> i) & 1);
    for (let i = 0; i <= 5; i++) modules[8][i] = getFmt(14 - i);
    modules[8][7] = getFmt(8);
    modules[8][8] = getFmt(7);
    modules[7][8] = getFmt(6);
    for (let i = 9; i < 15; i++) modules[14 - i][8] = getFmt(14 - i);

    for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = getFmt(i);
    for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = getFmt(i);
    modules[size - 8][8] = 1;

    return modules;
  }

  function renderQRSvg(text, quietZone = 4) {
    const matrix = encodeQRMatrix(text);
    const n = matrix.length;
    const total = n + quietZone * 2;
    // Merge consecutive dark modules per row into horizontal runs (~55% smaller SVG path)
    const runs = [];
    for (let r = 0; r < n; r++) {
      const row = matrix[r];
      const y = r + quietZone;
      let c = 0;
      while (c < n) {
        if (!row[c]) {
          c++;
          continue;
        }
        const start = c;
        while (c < n && row[c]) c++;
        const len = c - start;
        runs.push(`M${start + quietZone},${y}h${len}v1h-${len}z`);
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" aria-label="Authenticator QR Code"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${runs.join("")}" fill="#0f172a"/></svg>`;
  }

  const api = {
    base32Encode,
    base32Decode,
    generateSecret,
    formatSecret,
    buildOtpAuthUri,
    generateTOTP,
    verifyTOTP,
    encodeQRMatrix,
    renderQRSvg,
  };

  if (typeof window !== "undefined") {
    window.LumenTOTP = api;
  } else if (typeof globalThis !== "undefined") {
    globalThis.LumenTOTP = api;
  }
})();

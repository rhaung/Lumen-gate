/**
 * Lumen Chrome Gate — Local Salted PBKDF2 Auth Store
 * Stores hashed Gmail & password credentials safely in chrome.storage.local
 * using Web Crypto PBKDF2-HMAC-SHA256 (120,000 iterations, random 16-byte salt).
 */
(() => {
  const USERS_KEY = "lumen_gate_users";
  const BRUTEFORCE_KEY = "lumen_gate_bruteforce";
  const TOTP_KEY = "lumen_gate_totp";
  const TOTP_SESSION_KEY = "lumen_gate_totp_reset";
  const MAX_FAILED_ATTEMPTS = 5;
  const LOCKOUT_MS = 30 * 1000;
  const TOTP_RESET_WINDOW_MS = 2 * 60 * 1000;
  const ITERATIONS = 120000;

  function toHex(bytes) {
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function fromHex(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
  }

  function constantTimeEqual(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a[i] ^ b[i];
    }
    return diff === 0;
  }

  async function deriveHash(password, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );
    const bits = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: ITERATIONS,
        hash: "SHA-256",
      },
      keyMaterial,
      256
    );
    return new Uint8Array(bits);
  }

  async function hashPassword(password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const dk = await deriveHash(password, salt);
    return `${toHex(salt)}$${toHex(dk)}`;
  }

  async function verifyPassword(password, stored) {
    if (!stored || !stored.includes("$")) return false;
    const [saltHex, dkHex] = stored.split("$", 2);
    try {
      const salt = fromHex(saltHex);
      const expected = fromHex(dkHex);
      const actual = await deriveHash(password, salt);
      return constantTimeEqual(actual, expected);
    } catch {
      return false;
    }
  }

  async function loadUsers() {
    const data = await chrome.storage.local.get([USERS_KEY]);
    const users = data[USERS_KEY];
    return users && typeof users === "object" ? users : {};
  }

  async function saveUsers(users) {
    await chrome.storage.local.set({ [USERS_KEY]: users });
  }

  async function hasAnyUser() {
    const users = await loadUsers();
    return Object.keys(users).length > 0;
  }

  async function signup(name, email, password) {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPassword = String(password || "");

    if (!cleanName || !cleanEmail || !cleanEmail.includes("@")) {
      return { ok: false, errorKey: "toastInvalidSignup" };
    }
    if (cleanPassword.length < 6) {
      return { ok: false, errorKey: "toastShortPass" };
    }

    const users = await loadUsers();
    const hasExisting = Object.keys(users).length > 0;
    if (hasExisting) {
      const session = await getSession();
      if (!session.unlocked) {
        return { ok: false, errorKey: "toastRegisterLocked" };
      }
    }
    if (users[cleanEmail]) {
      return { ok: false, errorKey: "toastAccountExists" };
    }

    const record = {
      name: cleanName,
      email: cleanEmail,
      passwordHash: await hashPassword(cleanPassword),
      createdAt: Date.now(),
    };
    users[cleanEmail] = record;
    await saveUsers(users);
    return { ok: true, user: { name: record.name, email: record.email } };
  }

  async function loadBruteForceState() {
    const data = await chrome.storage.local.get([BRUTEFORCE_KEY]);
    const st = data[BRUTEFORCE_KEY];
    if (!st || typeof st !== "object") {
      return { failedAttempts: 0, lockUntil: 0 };
    }
    return {
      failedAttempts: Number(st.failedAttempts) || 0,
      lockUntil: Number(st.lockUntil) || 0,
    };
  }

  async function saveBruteForceState(state) {
    await chrome.storage.local.set({ [BRUTEFORCE_KEY]: state });
  }

  async function getLockoutState() {
    const st = await loadBruteForceState();
    const now = Date.now();
    if (st.lockUntil > now) {
      return {
        lockedOut: true,
        remainingSec: Math.ceil((st.lockUntil - now) / 1000),
        failedAttempts: st.failedAttempts,
        maxAttempts: MAX_FAILED_ATTEMPTS,
      };
    }
    return {
      lockedOut: false,
      remainingSec: 0,
      failedAttempts: st.failedAttempts,
      maxAttempts: MAX_FAILED_ATTEMPTS,
    };
  }

  async function login(identifier, password) {
    const lockState = await getLockoutState();
    if (lockState.lockedOut) {
      return {
        ok: false,
        errorKey: "toastLockedOut",
        lockedOut: true,
        remainingSec: lockState.remainingSec,
      };
    }

    const cleanId = String(identifier || "").trim().toLowerCase();
    const cleanPassword = String(password || "");
    if (!cleanId || !cleanPassword) {
      return { ok: false, errorKey: "toastSignInFailed" };
    }

    const users = await loadUsers();
    const candidates = [];

    // Match by saved Gmail/email OR by saved username (case-insensitive)
    if (users[cleanId]) {
      candidates.push(users[cleanId]);
    }
    for (const rec of Object.values(users)) {
      if (
        rec &&
        typeof rec.name === "string" &&
        rec.name.trim().toLowerCase() === cleanId &&
        !candidates.includes(rec)
      ) {
        candidates.push(rec);
      }
    }

    for (const record of candidates) {
      const valid = await verifyPassword(cleanPassword, record.passwordHash);
      if (valid) {
        await saveBruteForceState({ failedAttempts: 0, lockUntil: 0 });
        return { ok: true, user: { name: record.name, email: record.email } };
      }
    }

    // Record failed attempt and enforce persistent 30s lockout + auto-close on 5th failure
    const prev = await loadBruteForceState();
    const nextAttempts = prev.failedAttempts + 1;
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      const lockUntil = Date.now() + LOCKOUT_MS;
      await saveBruteForceState({ failedAttempts: 0, lockUntil });
      return {
        ok: false,
        errorKey: "toastTooManyAttempts",
        lockedOut: true,
        remainingSec: Math.ceil(LOCKOUT_MS / 1000),
        shouldCloseChrome: true,
      };
    }

    await saveBruteForceState({ failedAttempts: nextAttempts, lockUntil: 0 });
    return {
      ok: false,
      errorKey: "toastSignInFailedAttempts",
      remainingAttempts: MAX_FAILED_ATTEMPTS - nextAttempts,
    };
  }

  async function deleteAccount(email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const users = await loadUsers();
    if (!users[cleanEmail]) {
      return { ok: false, errorKey: "toastDeleteFailed" };
    }
    delete users[cleanEmail];
    await saveUsers(users);
    return { ok: true };
  }

  /* ========================================================================
     100% Offline Google Authenticator (RFC 6238 TOTP) for Forgot Password
     ======================================================================== */
  async function loadTotpRecord() {
    const data = await chrome.storage.local.get([TOTP_KEY]);
    const rec = data[TOTP_KEY];
    if (!rec || typeof rec !== "object" || !rec.secret) {
      return null;
    }
    return rec;
  }

  async function getAuthenticatorState() {
    const rec = await loadTotpRecord();
    return {
      configured: Boolean(rec && rec.secret),
      enabledAt: rec?.enabledAt || null,
    };
  }

  async function beginAuthenticatorSetup(accountLabel) {
    const session = await getSession();
    if (!session.unlocked) {
      return { ok: false, errorKey: "toastSetupRequiresUnlock" };
    }
    const secret = window.LumenTOTP.generateSecret(20);
    const uri = window.LumenTOTP.buildOtpAuthUri(accountLabel || "Chrome", secret, "Lumen");
    const qrSvg = window.LumenTOTP.renderQRSvg(uri, 4);
    return {
      ok: true,
      secret,
      formattedSecret: window.LumenTOTP.formatSecret(secret),
      uri,
      qrSvg,
    };
  }

  async function confirmAuthenticatorSetup(secret, code) {
    const session = await getSession();
    if (!session.unlocked) {
      return { ok: false, errorKey: "toastSetupRequiresUnlock" };
    }
    const cleanCode = String(code || "").replace(/\s+/g, "");
    if (!/^\d{6}$/.test(cleanCode)) {
      return { ok: false, errorKey: "toastOtpInvalidFormat" };
    }
    const valid = await window.LumenTOTP.verifyTOTP(secret, cleanCode, 1);
    if (!valid) {
      return { ok: false, errorKey: "toastTotpSetupMismatch" };
    }
    await chrome.storage.local.set({
      [TOTP_KEY]: {
        secret,
        enabledAt: Date.now(),
      },
    });
    return { ok: true };
  }

  async function verifyResetCode(inputCode) {
    const lockState = await getLockoutState();
    if (lockState.lockedOut) {
      return {
        ok: false,
        errorKey: "toastLockedOut",
        lockedOut: true,
        remainingSec: lockState.remainingSec,
      };
    }

    const rec = await loadTotpRecord();
    if (!rec) {
      return { ok: false, errorKey: "toastTotpNotConfigured" };
    }

    const cleanCode = String(inputCode || "").replace(/\s+/g, "");
    if (!/^\d{6}$/.test(cleanCode)) {
      return { ok: false, errorKey: "toastOtpInvalidFormat" };
    }

    const valid = await window.LumenTOTP.verifyTOTP(rec.secret, cleanCode, 1);
    if (!valid) {
      // Share brute-force lockout protection on wrong Authenticator codes too
      const prev = await loadBruteForceState();
      const nextAttempts = prev.failedAttempts + 1;
      if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
        const lockUntil = Date.now() + LOCKOUT_MS;
        await saveBruteForceState({ failedAttempts: 0, lockUntil });
        return {
          ok: false,
          errorKey: "toastTooManyAttempts",
          lockedOut: true,
          remainingSec: Math.ceil(LOCKOUT_MS / 1000),
          shouldCloseChrome: true,
        };
      }
      await saveBruteForceState({ failedAttempts: nextAttempts, lockUntil: 0 });
      return {
        ok: false,
        errorKey: "toastOtpWrong",
        attemptsLeft: MAX_FAILED_ATTEMPTS - nextAttempts,
      };
    }

    await saveBruteForceState({ failedAttempts: 0, lockUntil: 0 });
    await chrome.storage.session.set({
      [TOTP_SESSION_KEY]: {
        verified: true,
        expiresAt: Date.now() + TOTP_RESET_WINDOW_MS,
      },
    });
    return { ok: true };
  }

  async function clearPendingResetCode() {
    await chrome.storage.session.remove([TOTP_SESSION_KEY]);
  }

  async function getVerifiedResetAccounts() {
    const data = await chrome.storage.session.get([TOTP_SESSION_KEY]);
    const st = data[TOTP_SESSION_KEY];
    if (!st || !st.verified || Date.now() > st.expiresAt) {
      return { ok: false, errorKey: "toastOtpExpired", accounts: [] };
    }
    const users = await loadUsers();
    const accounts = Object.values(users).map((u) => ({
      name: u.name,
      email: u.email,
    }));
    return { ok: true, accounts };
  }

  async function resetVerifiedPassword(targetEmail, newPassword) {
    const data = await chrome.storage.session.get([TOTP_SESSION_KEY]);
    const st = data[TOTP_SESSION_KEY];
    if (!st || !st.verified || Date.now() > st.expiresAt) {
      return { ok: false, errorKey: "toastOtpExpired" };
    }
    const cleanPassword = String(newPassword || "");
    if (cleanPassword.length < 6) {
      return { ok: false, errorKey: "toastShortPass" };
    }

    const users = await loadUsers();
    const keys = Object.keys(users);
    if (keys.length === 0) {
      return { ok: false, errorKey: "toastSignInFailed" };
    }

    const cleanTarget = String(targetEmail || "").trim().toLowerCase();
    const emailKey = cleanTarget && users[cleanTarget] ? cleanTarget : keys[0];

    users[emailKey] = {
      ...users[emailKey],
      passwordHash: await hashPassword(cleanPassword),
      passwordUpdatedAt: Date.now(),
    };
    await saveUsers(users);
    await saveBruteForceState({ failedAttempts: 0, lockUntil: 0 });
    await chrome.storage.session.remove([TOTP_SESSION_KEY]);

    return {
      ok: true,
      user: { name: users[emailKey].name, email: users[emailKey].email },
    };
  }

  async function resetVerifiedAccountAndLogout() {
    const data = await chrome.storage.session.get([TOTP_SESSION_KEY]);
    const st = data[TOTP_SESSION_KEY];
    if (!st || !st.verified || Date.now() > st.expiresAt) {
      return { ok: false, errorKey: "toastOtpExpired" };
    }
    await saveUsers({});
    await saveBruteForceState({ failedAttempts: 0, lockUntil: 0 });
    await chrome.storage.session.remove([TOTP_SESSION_KEY]);
    await chrome.storage.session.set({ unlocked: false, currentUser: null });
    return { ok: true, remainingUsers: 0 };
  }

  async function resetAndLogout() {
    const session = await getSession();
    if (!session.unlocked) {
      return { ok: false, errorKey: "toastOtpRequired" };
    }
    await saveUsers({});
    await saveBruteForceState({ failedAttempts: 0, lockUntil: 0 });
    await chrome.storage.session.set({ unlocked: false, currentUser: null });
    return { ok: true };
  }

  async function getSession() {
    const data = await chrome.storage.session.get(["unlocked", "currentUser"]);
    return {
      unlocked: Boolean(data.unlocked),
      user: data.currentUser || null,
    };
  }

  async function unlockChrome(user, nextUrl) {
    return chrome.runtime.sendMessage({
      type: "UNLOCK_SESSION",
      user,
      nextUrl,
    });
  }

  async function lockChrome() {
    return chrome.runtime.sendMessage({
      type: "LOCK_NOW",
    });
  }

  async function ensureLockedFullscreen() {
    return chrome.runtime.sendMessage({
      type: "ENSURE_LOCK_FULLSCREEN",
    });
  }

  async function checkFullscreenExit() {
    return chrome.runtime.sendMessage({
      type: "CHECK_FULLSCREEN_EXIT",
    });
  }

  async function closeChrome() {
    return chrome.runtime.sendMessage({
      type: "CLOSE_CHROME",
    });
  }

  window.LumenGateAuth = {
    hasAnyUser,
    signup,
    login,
    getLockoutState,
    deleteAccount,
    resetAndLogout,
    getAuthenticatorState,
    beginAuthenticatorSetup,
    confirmAuthenticatorSetup,
    verifyResetCode,
    clearPendingResetCode,
    getVerifiedResetAccounts,
    resetVerifiedPassword,
    resetVerifiedAccountAndLogout,
    getSession,
    unlockChrome,
    lockChrome,
    ensureLockedFullscreen,
    checkFullscreenExit,
    closeChrome,
  };
})();

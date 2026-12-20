<div align="center">

# Lumen Gate

**Borderless Liquid Glass Firewall for Google Chrome — 100% Offline, Zero Dependencies.**

[![Live Website](https://img.shields.io/badge/Live%20Website-rhaung.github.io%2FLumen--gate-6366f1?style=for-the-badge)](https://rhaung.github.io/Lumen-gate/)
[![Interactive Demo](https://img.shields.io/badge/Live%20Login%20Demo-Try%20Online-0ea5e9?style=for-the-badge)](https://rhaung.github.io/Lumen-gate/demo/)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-7c3aed?style=for-the-badge)](chrome-extension/manifest.json)
[![Zero Dependencies](https://img.shields.io/badge/Privacy-100%25%20Offline-10b981?style=for-the-badge)](#security-architecture)

**Languages:** English • 繁體中文 • 日本語 &nbsp;|&nbsp; **Themes:** Light & Dark Liquid Glass

</div>

---

## Overview

**Lumen Gate** combines a hardened **Manifest V3 Google Chrome Firewall Extension** (`chrome-extension/`), an optional **Windows Native Messaging Taskbar Guard** (`native-host/`), a scroll-driven **Liquid Glass showcase website** (`index.html`), and an interactive **Liquid Glass authentication demo** (`demo/` + `server.py`).

| Component | Purpose | Highlight |
| :--- | :--- | :--- |
| **[Showcase Website](https://rhaung.github.io/Lumen-gate/)** | Scroll-driven product introduction | CSS `scroll()` / `view()` motion, interactive hero preview, Light/Dark circular wipe, EN/繁/JA |
| **[Live Login Demo](https://rhaung.github.io/Lumen-gate/demo/)** | Interactive Liquid Glass auth UI | Works both on GitHub Pages (browser sandbox) & locally with `server.py` (`demo@lumen.io` / `demo1234`) |
| **Chrome Extension (`chrome-extension/`)** | Offline browser firewall | Borderless fullscreen lock, zero-refresh unlock, offline TOTP QR, idle auto-lock countdown |
| **Windows Guard (`native-host/`)** | Optional taskbar-close defense | Per-user HKCU Native Messaging host (no admin rights) protecting even the Chrome Home Page |

---

## Chrome Extension Capabilities

### Lockdown & Zero-Refresh Workflow
- **Borderless Fullscreen Gate**: Launches a chromeless fullscreen window on tick 0 (`type: "popup", state: "fullscreen"`) with zero address bar, zero tabs, and instant blocking of `Ctrl+N`, `Ctrl+T`, right-click menus, and DevTools shortcuts.
- **Zero-Refresh Unlock**: On lock, open Chrome windows are minimized in place behind a blank Lumen Gate shield tab (`guard.html`) so videos, drafts, and scroll positions resume immediately on unlock with **0 ms page reload** (and automatic tab recovery if closed).
- **Smart Soft-Lock vs Hard-Lock**:
  - Choose in **Manage Account → Settings** whether Chrome automatically re-locks when closed/terminated (**Lock when Chrome closes**).
  - On manual or inactivity timer locks, pressing `Esc` or `F1`–`F12` safely **minimizes** instead of terminating Chrome.
- **Inactivity Auto-Lock & Countdown Bar**: Configure any idle timeout (`1`–`1440` minutes). Shortly before locking, a live ticking badge and Liquid Glass popup countdown appear in the extension bar with a one-click **Stay Unlocked** button.
- **Beforeunload & Taskbar Defense**: Automatically snaps back to Lumen Gate if an unsaved-changes dialog is cancelled, displays a Liquid Glass warning modal on unauthorized close attempts, and pairs with the optional Windows Native Messaging Guard for Home Page protection.

### Security Architecture
- **Salted PBKDF2-HMAC-SHA256**: 120,000 iterations with a random 16-byte salt and constant-time digest comparison in `chrome.storage.local` (unlock with either username or Gmail).
- **5-Attempt Brute-Force Lockout**: Shared persistent attempt counter across password and Authenticator verification; 5 failures trigger a 30-second cooldown that survives browser restarts.
- **100% Offline Google Authenticator (RFC 6238 TOTP)**: Built-in local ISO/IEC 18004 QR SVG encoder and TOTP verifier for zero-cloud password reset — no Google Cloud, EmailJS, or external APIs required.
- **Synced Light/Dark & Multilingual UI**: Full English, 繁體中文, and 日本語 parity across the fullscreen gate, Manage Account modal, Settings, and toolbar countdown popup.

---

## Quick Install (Chrome Extension)

1. **Get the files** — clone or [download ZIP](https://github.com/rhaung/Lumen-gate/archive/refs/heads/main.zip):
   ```bash
   git clone https://github.com/rhaung/Lumen-gate.git
   ```
2. **Load in Google Chrome**:
   - Open `chrome://extensions` and enable **Developer mode**.
   - Click **Load unpacked** and select `lumen-gate/chrome-extension`.
3. **First-time setup**:
   - Register your initial username, Gmail, and password.
   - Open **Manage Account** to bind offline **Google Authenticator** and customize **Settings** (Lock-on-Close & Inactivity Auto-Lock timer).
   - *(Optional)* Enable **Allow in Incognito** under the extension's **Details** page.
4. **Optional — Enable Windows Taskbar Guard (No Admin Required)**:
   ```powershell
   powershell -ExecutionPolicy Bypass -File native-host\install-guard.ps1
   ```
   To remove it later:
   ```powershell
   powershell -ExecutionPolicy Bypass -File native-host\uninstall-guard.ps1
   ```

---

## Run Locally with Python Auth Server

```bash
python3 server.py 8080
```

Or using the launcher script:

```bash
./start.sh 8080
```

- Showcase site: `http://127.0.0.1:8080/`
- Live Login Demo (with real Python PBKDF2 backend + CSV audit export): `http://127.0.0.1:8080/demo/`
- Pre-seeded demo credentials: `demo@lumen.io` / `demo1234`
- Type `shutdown` + Enter (or `Ctrl+C`) in the server terminal to stop cleanly and export the UTF-8 CSV account-changes audit sheet.

---

## Project Structure

```text
lumen-gate/
├── index.html                 # Scroll-driven Liquid Glass showcase website (GitHub Pages root)
├── styles.css                 # Layered Liquid Glass tokens, scroll()/view() timelines & fallbacks
├── app.js                     # Name Pill scroll-spy, sticky vault sync, interactive preview & i18n
├── .nojekyll                  # Direct static serving on GitHub Pages
├── demo/                      # Standalone Liquid Glass login & sign-up demo
│   ├── index.html             # Split-panel Liquid Glass demo UI with back-home pill
│   ├── styles.css             # Liquid Wave, kinetic typing & Light/Dark theme styles
│   └── app.js                 # Full auth client with automatic GitHub Pages sandbox fallback
├── chrome-extension/          # Lumen Gate Manifest V3 Chrome Firewall Extension
│   ├── manifest.json          # MV3 config (storage, tabs, idle, alarms, nativeMessaging)
│   ├── background.js          # Zero-waterfall lock worker, zero-refresh shield & idle timer
│   ├── auth-store.js          # Salted PBKDF2-SHA256, brute-force lockout & TOTP verifier
│   ├── totp.js                # Offline RFC 6238 TOTP & ISO/IEC 18004 QR SVG encoder
│   ├── lock.html / lock.js    # Borderless gate, Manage Account, Settings & TOTP recovery UI
│   ├── guard.html / guard.js  # Blank shield tab preserving open tabs across lock/unlock
│   ├── popup.html / css / js  # Toolbar quick-lock & live auto-lock countdown notification
│   ├── styles.css             # Borderless Liquid Glass gate styling
│   └── icons/                 # Extension icons (16, 48, 128 px)
├── native-host/               # Optional per-user Windows Native Messaging Guard
│   ├── lumen_guard_host.py    # Win32 Chrome window monitor & taskbar-close re-launch guard
│   ├── lumen_guard_host.bat   # Stdio launcher wrapper
│   ├── install-guard.ps1      # Per-user HKCU registry installer (no admin needed)
│   └── uninstall-guard.ps1    # Clean HKCU uninstaller
├── server.py                  # Zero-dependency Python HTTP + Auth API + CSV audit exporter
├── start.sh                   # Quick start helper script
└── .gitignore                 # Excludes runtime users.json, reports, local manifest & keys
```

# my-first-login-web (Lumen Liquid Glass Login)

A zero-dependency Liquid Glass login & sign-up web application with a Python authentication server, multilingual support, light/dark themes, kinetic typing animations, and automatic CSV audit sheet export on server shutdown.

## Features

- **Liquid Glass UI (Light & Dark Modes)**: Translucent frosted glass login card, pill inputs, pill buttons, top specular rim highlights, diagonal glass sheen, and drifting aurora background.
- **Liquid Wave Panel Switch**: Convex curved brand panel that expands across the card like a liquid wave (row-by-row clamped normalized sine offset with randomized phase) and retreats to the opposite side when toggling between **Sign In** and **Sign Up**.
- **Liquid Name Pill Switchers**:
  - **Language Switcher**: English, 繁體中文 (Traditional Chinese), and 日本語 (Japanese).
  - **Light / Dark Theme Switcher**: Stretching Name Pill indicator paired with a circular View Transition theme wipe.
- **Kinetic Text & Typing Animations**:
  - Masked-rise per-character heading transitions and staggered field reveals.
  - Radial click ripple on pill selection, floating glass micro-labels, continuous physics-damped (`requestAnimationFrame`) typing shimmer and cursor spotlight, and pixel-aligned per-character blurred-rise texting animation (with automatic native fallback during CJK IME composition and text selection).
  - Text `Show`/`Hide` password toggle with staggered wave reveal and live password strength bar.
- **Zero-Dependency Python Auth Server (`server.py`)**:
  - Salted `PBKDF2-HMAC-SHA256` password hashing (`users.json`) and `HttpOnly` session cookies.
  - Endpoints: `POST /api/signup`, `POST /api/login`, `GET /api/me`, `POST /api/logout`, `POST /api/delete-account` (`DELETE /api/account`), `POST /api/forgot-password`.
  - Pre-seeded demo account: `demo@lumen.io` / `demo1234`.
- **Clean Shutdown & CSV Audit Export**:
  - Type `shutdown` + Enter (or `Ctrl+C` / `SIGTERM`) to cleanly stop the server.
  - Automatically creates a UTF-8 BOM CSV spreadsheet logging every `ADDED` and `DELETED` account for that run (`account_changes_YYYYMMDD_HHMMSS.csv`, `account_changes_latest.csv`, and `account_changes_history.csv`), saved to `~/storage/shared/Documents` on Termux/Android or `./reports/` elsewhere.

## Quick Start

```bash
python3 server.py 8080
```

Or use the launcher script:

```bash
./start.sh 8080
```

Then open the printed local URL (for example `http://127.0.0.1:8080`) in your browser. Type `shutdown` in the server terminal to stop and generate the CSV report.

## Chrome Extension — Lumen Chrome Gate (`chrome-extension/`)

A **100% offline Manifest V3 Chrome Extension** built with the same Liquid Glass UI that locks Google Chrome behind your saved username/Gmail & password on every browser startup (no Python server required).

### Extension Features
- **Borderless Fullscreen Lock**: Launches a dedicated chromeless borderless fullscreen window (`type: "popup", state: "fullscreen"`) with zero tabs, address bar, borders, or scrollbars. Automatically re-locks on every Chrome restart (`chrome.storage.session`).
- **Strict Lockdown Behavior**:
  - Pressing **`Esc`**, **`F11`**, or **any function key (`F1`–`F12`)**, or attempting to exit fullscreen while locked, immediately closes Google Chrome.
  - Blocks right-click menus, DevTools/browser shortcuts, and extra tabs/windows (`Ctrl+T`, `Ctrl+N`) while locked.
  - Clicking **Lock Chrome Now** saves open `http(s)` tab URLs and closes normal web windows (preventing `Alt+Tab` leaks), restoring them automatically on unlock (or opening a New Tab if no site was requested).
- **Salted PBKDF2 Auth + Brute-Force Protection**:
  - Unlock with either your saved **username** or **Gmail** + password (120,000-iteration PBKDF2-HMAC-SHA256 in `chrome.storage.local`).
  - First-time use opens directly on **New Register**; once an account is saved, registration is disabled while locked and new users can only be added while unlocked via **Add New User**.
  - **5 wrong password attempts** trigger a persistent **30-second lockout** and auto-close Chrome.
- **100% Offline Google Authenticator (RFC 6238 TOTP)**:
  - Generates an offline QR Code SVG inside **Manage Account → Authenticator Setup** (no third-party APIs or Google Cloud needed).
  - **Forgot password?** on the right Liquid Wave panel verifies the live 6-digit Authenticator code + final confirmation before logging out & resetting accounts.
- **Full Light/Dark & i18n Parity**: English, 繁體中文, and 日本語 synced across both the Liquid Glass gate and the toolbar popup.

### Install in Google Chrome
1. Open `chrome://extensions` and turn **Developer mode** ON.
2. Click **Load unpacked** and select `my-first-login-web/chrome-extension`.
3. Save your first username, Gmail, and password on the initial setup screen.
4. *(Recommended)* Unlock Chrome → toolbar icon → **Manage Account** → **Authenticator Setup** → scan the offline QR code in **Google Authenticator** and verify a 6-digit code.
5. *(Optional)* Enable **Allow in Incognito** under the extension's **Details** page.

## Project Structure

```text
my-first-login-web/
├── index.html          # Standalone web app split liquid-glass auth UI
├── styles.css          # Light & dark liquid glass tokens, animations, responsive layout
├── app.js              # i18n (EN/繁體中文/日本語), liquid wave, Name Pill, kinetic typing & API client
├── server.py           # Threaded Python HTTP + Auth API server + shutdown CSV report generator
├── start.sh            # Quick start helper script
├── chrome-extension/   # Lumen Chrome Gate (Manifest V3 offline Chrome lock extension)
│   ├── manifest.json   # MV3 config (storage, tabs, webNavigation; zero external hosts)
│   ├── background.js   # Borderless fullscreen gatekeeper, tab save/restore & lockdown worker
│   ├── totp.js         # Offline RFC 6238 TOTP & ISO/IEC 18004 QR Code SVG generator
│   ├── auth-store.js   # Local PBKDF2 auth, 5-attempt brute-force lockout & TOTP verifier
│   ├── lock.html       # Liquid Glass fullscreen lock, Manage Account & Authenticator QR UI
│   ├── lock.js         # Animations, i18n, TOTP Forgot Password & lock keyboard guards
│   ├── styles.css      # Borderless Liquid Glass styling & Light/Dark themes
│   ├── popup.html/css/js # Synced Light/Dark & i18n Chrome toolbar popup
│   └── icons/          # 16px, 48px, 128px PNG icons
├── .gitignore          # Excludes users.json, reports, Python caches, and *.pem/*.crx keys
└── README.md
```

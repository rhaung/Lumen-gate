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

## Project Structure

```text
my-first-login-web/
├── index.html     # Split liquid-glass auth UI, Name Pill switchers, modal & session view
├── styles.css     # Light & dark liquid glass tokens, animations, responsive layout
├── app.js         # i18n (EN/繁體中文/日本語), liquid wave, Name Pill, kinetic typing & API client
├── server.py      # Threaded Python HTTP + Auth API server + shutdown CSV report generator
├── start.sh       # Quick start helper script
├── .gitignore     # Excludes local users.json, reports, and Python caches
└── README.md
```

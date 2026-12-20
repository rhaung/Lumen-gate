#!/usr/bin/env python3
"""
Lumen Gate — Zero-dependency Python HTTP + Auth API server.
Automatically exports a CSV account-changes sheet (ADDED / DELETED) on every shutdown.
Usage: python3 server.py [port] [--open]
"""

import atexit
import csv
import datetime
import hashlib
import hmac
import http.cookies
import http.server
import json
import os
import secrets
import shutil
import signal
import socket
import subprocess
import sys
import threading
import time

APP_DIR = os.path.dirname(os.path.abspath(__file__))
USERS_FILE = os.path.join(APP_DIR, "users.json")


def resolve_reports_dir() -> str:
    candidates = [
        os.path.expanduser("~/storage/shared/Documents"),
        "/storage/emulated/0/Documents",
    ]
    for path in candidates:
        if os.path.isdir(path) and os.access(path, os.W_OK):
            return path
    return os.path.join(APP_DIR, "reports")


REPORTS_DIR = resolve_reports_dir()
ALLOWED_STATIC = {
    "/",
    "/index.html",
    "/styles.css",
    "/app.js",
    "/robots.txt",
    "/sitemap.xml",
    "/demo",
    "/demo/",
    "/demo/index.html",
    "/demo/styles.css",
    "/demo/app.js",
}

DATA_LOCK = threading.Lock()
SESSIONS = {}  # token -> {"email": str, "created": float}

# Shutdown audit tracking
SERVER_STARTED_AT = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
STARTUP_USERS = {}
ACCOUNT_EVENTS = []  # list of dicts: {timestamp, action, name, email, total_after}
SHEET_WRITTEN = False


def now_str() -> str:
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def hash_password(password: str, salt: bytes | None = None) -> str:
    salt = salt or secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 120_000)
    return f"{salt.hex()}${dk.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        salt_hex, dk_hex = stored.split("$", 1)
        salt = bytes.fromhex(salt_hex)
        expected = bytes.fromhex(dk_hex)
    except ValueError:
        return False
    actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 120_000)
    return hmac.compare_digest(actual, expected)


def load_users() -> dict:
    if os.path.exists(USERS_FILE):
        try:
            with open(USERS_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, dict):
                    return data
        except (OSError, json.JSONDecodeError):
            pass

    seeded = {
        "demo@lumen.io": {
            "name": "Demo User",
            "email": "demo@lumen.io",
            "password_hash": hash_password("demo1234"),
            "created_at": int(time.time()),
        }
    }
    save_users(seeded)
    return seeded


def save_users(users: dict) -> None:
    tmp = USERS_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(users, f, indent=2, ensure_ascii=False)
    os.replace(tmp, USERS_FILE)


def record_account_event(action: str, name: str, email: str, total_after: int) -> None:
    ACCOUNT_EVENTS.append(
        {
            "timestamp": now_str(),
            "action": action,
            "name": name,
            "email": email,
            "total_after": total_after,
        }
    )


def generate_shutdown_sheet() -> str | None:
    """
    Create a timestamped CSV sheet + update latest & cumulative history sheets
    recording every account ADDED or DELETED during this server run.
    Uses UTF-8 BOM (utf-8-sig) so Traditional Chinese / Japanese open cleanly in Excel & Sheets.
    """
    global SHEET_WRITTEN
    with DATA_LOCK:
        if SHEET_WRITTEN:
            return None
        SHEET_WRITTEN = True

        shutdown_time = now_str()
        stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        os.makedirs(REPORTS_DIR, exist_ok=True)

        final_users = load_users()
        events = list(ACCOUNT_EVENTS)

        # Reconcile any external edits to users.json that bypassed API calls
        logged_added = {e["email"] for e in events if e["action"] == "ADDED"}
        logged_deleted = {e["email"] for e in events if e["action"] == "DELETED"}

        for email, rec in final_users.items():
            if email not in STARTUP_USERS and email not in logged_added:
                events.append(
                    {
                        "timestamp": shutdown_time,
                        "action": "ADDED",
                        "name": rec.get("name", ""),
                        "email": email,
                        "total_after": len(final_users),
                    }
                )
        for email, rec in STARTUP_USERS.items():
            if email not in final_users and email not in logged_deleted:
                events.append(
                    {
                        "timestamp": shutdown_time,
                        "action": "DELETED",
                        "name": rec.get("name", ""),
                        "email": email,
                        "total_after": len(final_users),
                    }
                )

        added_count = sum(1 for e in events if e["action"] == "ADDED")
        deleted_count = sum(1 for e in events if e["action"] == "DELETED")

        headers = [
            "Timestamp",
            "Action",
            "Name",
            "Email",
            "Total_Accounts_After",
            "Session_Started_At",
            "Session_Shutdown_At",
        ]

        rows = []
        if events:
            for e in events:
                rows.append(
                    [
                        e["timestamp"],
                        e["action"],
                        e["name"],
                        e["email"],
                        e["total_after"],
                        SERVER_STARTED_AT,
                        shutdown_time,
                    ]
                )
        else:
            rows.append(
                [
                    shutdown_time,
                    "NO_CHANGES",
                    "-",
                    "-",
                    len(final_users),
                    SERVER_STARTED_AT,
                    shutdown_time,
                ]
            )

        summary_row = [
            shutdown_time,
            "SUMMARY",
            f"Added: {added_count} | Deleted: {deleted_count}",
            f"Start: {len(STARTUP_USERS)} -> End: {len(final_users)}",
            len(final_users),
            SERVER_STARTED_AT,
            shutdown_time,
        ]

        sheet_path = os.path.join(REPORTS_DIR, f"account_changes_{stamp}.csv")
        latest_path = os.path.join(REPORTS_DIR, "account_changes_latest.csv")
        history_path = os.path.join(REPORTS_DIR, "account_changes_history.csv")

        for target_path in (sheet_path, latest_path):
            with open(target_path, "w", encoding="utf-8-sig", newline="") as f:
                writer = csv.writer(f)
                writer.writerow(headers)
                writer.writerows(rows)
                writer.writerow(summary_row)

        history_exists = os.path.exists(history_path) and os.path.getsize(history_path) > 0
        with open(
            history_path,
            "a",
            encoding="utf-8-sig" if not history_exists else "utf-8",
            newline="",
        ) as f:
            writer = csv.writer(f)
            if not history_exists:
                writer.writerow(headers)
            writer.writerows(rows)

        print(f"\n[Shutdown Sheet] Created: {sheet_path}")
        print(f"[Shutdown Sheet] Updated: {latest_path}")
        print(f"[Shutdown Sheet] History: {history_path}")
        print(
            f"[Shutdown Sheet] Summary: +{added_count} added, -{deleted_count} deleted "
            f"(Total accounts: {len(final_users)})"
        )
        sys.stdout.flush()
        return sheet_path


def find_free_port(preferred: int = 8080) -> int:
    for port in [preferred, preferred + 1, preferred + 2, 8000, 3000, 0]:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    return 0


class AuthHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=APP_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > 65_536:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else {}
        except (UnicodeDecodeError, json.JSONDecodeError):
            return {}

    def _send_json(self, status: int, payload: dict, set_cookie: str | None = None) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if set_cookie:
            self.send_header("Set-Cookie", set_cookie)
        self.end_headers()
        self.wfile.write(body)

    def _get_session_token(self) -> str | None:
        cookie_hdr = self.headers.get("Cookie")
        if not cookie_hdr:
            return None
        jar = http.cookies.SimpleCookie()
        try:
            jar.load(cookie_hdr)
        except http.cookies.CookieError:
            return None
        morsel = jar.get("lumen_session")
        return morsel.value if morsel else None

    def _public_user(self, record: dict) -> dict:
        return {"name": record["name"], "email": record["email"]}

    def do_GET(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/me":
            token = self._get_session_token()
            with DATA_LOCK:
                session = SESSIONS.get(token) if token else None
                users = load_users()
                user = users.get(session["email"]) if session else None
            if not user:
                self._send_json(401, {"error": "Not authenticated"})
                return
            self._send_json(200, {"user": self._public_user(user)})
            return

        if path not in ALLOWED_STATIC:
            self._send_json(404, {"error": "Not found"})
            return

        super().do_GET()

    def do_DELETE(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/account":
            self._handle_delete_account()
            return
        self._send_json(404, {"error": "Not found"})

    def _handle_delete_account(self):
        token = self._get_session_token()
        if not token:
            self._send_json(401, {"error": "Not authenticated"})
            return

        with DATA_LOCK:
            session = SESSIONS.get(token)
            if not session:
                self._send_json(401, {"error": "Not authenticated"})
                return
            email = session["email"]
            users = load_users()
            removed = users.pop(email, None)
            if not removed:
                SESSIONS.pop(token, None)
                self._send_json(404, {"error": "Account not found"})
                return
            save_users(users)
            # Clear all sessions for the deleted user
            for tok in [k for k, v in SESSIONS.items() if v["email"] == email]:
                SESSIONS.pop(tok, None)
            record_account_event("DELETED", removed.get("name", ""), email, len(users))

        cookie = "lumen_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
        self._send_json(200, {"ok": True, "deleted": email}, set_cookie=cookie)

    def do_POST(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/signup":
            body = self._read_json()
            name = str(body.get("name", "")).strip()
            email = str(body.get("email", "")).strip().lower()
            password = str(body.get("password", ""))

            if not name or not email or "@" not in email:
                self._send_json(400, {"error": "Valid name and email are required."})
                return
            if len(password) < 6:
                self._send_json(400, {"error": "Password must be at least 6 characters."})
                return

            with DATA_LOCK:
                users = load_users()
                if email in users:
                    self._send_json(409, {"error": "An account with this email already exists."})
                    return
                record = {
                    "name": name,
                    "email": email,
                    "password_hash": hash_password(password),
                    "created_at": int(time.time()),
                }
                users[email] = record
                save_users(users)
                token = secrets.token_hex(32)
                SESSIONS[token] = {"email": email, "created": time.time()}
                record_account_event("ADDED", name, email, len(users))

            cookie = f"lumen_session={token}; HttpOnly; SameSite=Lax; Path=/"
            self._send_json(201, {"user": self._public_user(record)}, set_cookie=cookie)
            return

        if path == "/api/login":
            body = self._read_json()
            email = str(body.get("email", "")).strip().lower()
            password = str(body.get("password", ""))

            with DATA_LOCK:
                users = load_users()
                record = users.get(email)
                if not record or not verify_password(password, record["password_hash"]):
                    self._send_json(401, {"error": "Invalid email or password."})
                    return
                token = secrets.token_hex(32)
                SESSIONS[token] = {"email": email, "created": time.time()}

            cookie = f"lumen_session={token}; HttpOnly; SameSite=Lax; Path=/"
            self._send_json(200, {"user": self._public_user(record)}, set_cookie=cookie)
            return

        if path == "/api/logout":
            token = self._get_session_token()
            if token:
                with DATA_LOCK:
                    SESSIONS.pop(token, None)
            cookie = "lumen_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
            self._send_json(200, {"ok": True}, set_cookie=cookie)
            return

        if path == "/api/delete-account":
            self._handle_delete_account()
            return

        if path == "/api/forgot-password":
            body = self._read_json()
            email = str(body.get("email", "")).strip().lower()
            if not email or "@" not in email:
                self._send_json(400, {"error": "Valid email is required."})
                return
            self._send_json(
                200,
                {"ok": True, "message": f"If {email} exists, a reset link has been sent."},
            )
            return

        self._send_json(404, {"error": "Not found"})


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True


def main():
    global STARTUP_USERS, SERVER_STARTED_AT
    preferred = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8080
    open_browser = "--open" in sys.argv
    port = find_free_port(preferred)
    url = f"http://127.0.0.1:{port}"

    with DATA_LOCK:
        SERVER_STARTED_AT = now_str()
        STARTUP_USERS = dict(load_users())

    atexit.register(generate_shutdown_sheet)

    httpd = ReusableThreadingHTTPServer(("127.0.0.1", port), AuthHandler)

    def handle_signal(signum, _frame):
        # Shutdown server cleanly from a helper thread so serve_forever() unblocks cleanly
        threading.Thread(target=httpd.shutdown, daemon=True).start()

    signal.signal(signal.SIGTERM, handle_signal)
    signal.signal(signal.SIGINT, handle_signal)

    def watch_stdin_commands():
        """Listen on stdin so typing 'shutdown' cleanly stops the server and exports the CSV sheet."""
        try:
            for line in sys.stdin:
                if line.strip().lower() == "shutdown":
                    print("\n[Command] 'shutdown' received — stopping server...")
                    sys.stdout.flush()
                    httpd.shutdown()
                    break
        except (OSError, ValueError):
            pass

    threading.Thread(target=watch_stdin_commands, daemon=True).start()

    print(f"Lumen Gate Server is running at: {url}")
    print("Demo account: demo@lumen.io / demo1234")
    print(f"Shutdown CSV reports directory: {REPORTS_DIR}")
    print("Type 'shutdown' and press Enter (or Ctrl+C) to stop and generate the account-changes sheet.")
    sys.stdout.flush()

    if open_browser:
        opener = shutil.which("termux-open-url") or shutil.which("xdg-open")
        if opener:
            try:
                subprocess.Popen(
                    [opener, url],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            except OSError:
                pass

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
        generate_shutdown_sheet()


if __name__ == "__main__":
    main()

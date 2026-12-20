#!/usr/bin/env python3
"""
Lumen Gate — Local Windows Guard Native Messaging Host (com.lumengate.guard)

Runs silently only while connected to the Lumen Gate Chrome extension.
- While locked: disables the Win32 SC_CLOSE system-menu command on all Chrome
  top-level windows (Chrome_WidgetWin_1), preventing Windows taskbar "Close window"
  and Alt+F4 even on the Home Page (chrome://newtab) with zero prior clicks.
- On unlock, extension reload, or intentional startup Esc/F1-F12 exit: immediately
  restores SC_CLOSE on all Chrome windows and exits silently.
- Fallback: if Chrome is still closed/terminated unexpectedly while locked,
  immediately relaunches Chrome back into Lumen Gate and displays a topmost
  Windows Warning dialog: "You are being naughty".
"""

import ctypes
from ctypes import wintypes
import json
import os
import struct
import subprocess
import sys
import threading
import time

CREATE_NO_WINDOW = 0x08000000
DETACHED_PROCESS = 0x00000008
CREATE_NEW_PROCESS_GROUP = 0x00000200

MB_OK = 0x00000000
MB_ICONWARNING = 0x00000030
MB_SETFOREGROUND = 0x00010000
MB_TOPMOST = 0x00040000

SC_CLOSE = 0xF060
MF_BYCOMMAND = 0x00000000
MF_ENABLED = 0x00000000
MF_GRAYED = 0x00000001
MF_DISABLED = 0x00000002

user32 = ctypes.windll.user32
WNDENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

user32.EnumWindows.argtypes = [WNDENUMPROC, wintypes.LPARAM]
user32.EnumWindows.restype = wintypes.BOOL
user32.GetClassNameW.argtypes = [wintypes.HWND, wintypes.LPWSTR, ctypes.c_int]
user32.GetClassNameW.restype = ctypes.c_int
user32.GetWindowTextLengthW.argtypes = [wintypes.HWND]
user32.GetWindowTextLengthW.restype = ctypes.c_int
user32.IsWindowVisible.argtypes = [wintypes.HWND]
user32.IsWindowVisible.restype = wintypes.BOOL
user32.IsIconic.argtypes = [wintypes.HWND]
user32.IsIconic.restype = wintypes.BOOL
user32.GetSystemMenu.argtypes = [wintypes.HWND, wintypes.BOOL]
user32.GetSystemMenu.restype = wintypes.HMENU
user32.EnableMenuItem.argtypes = [wintypes.HMENU, wintypes.UINT, wintypes.UINT]
user32.EnableMenuItem.restype = wintypes.BOOL


def enum_chrome_hwnds() -> list[int]:
    """Return all real Chrome browser top-level windows (visible or minimized, non-empty title)."""
    hwnds: list[int] = []
    buf = ctypes.create_unicode_buffer(128)

    @WNDENUMPROC
    def callback(hwnd, _lparam):
        if (user32.IsWindowVisible(hwnd) or user32.IsIconic(hwnd)) and user32.GetWindowTextLengthW(hwnd) > 0:
            n = user32.GetClassNameW(hwnd, buf, 128)
            if n > 0 and buf.value == "Chrome_WidgetWin_1":
                hwnds.append(int(hwnd))
        return True

    try:
        user32.EnumWindows(callback, 0)
    except Exception:
        pass
    return hwnds


def set_chrome_close_blocked(blocked: bool) -> None:
    """Disable or restore Win32 SC_CLOSE on all Chrome top-level windows."""
    for hwnd in enum_chrome_hwnds():
        try:
            if blocked:
                hmenu = user32.GetSystemMenu(hwnd, False)
                if hmenu:
                    user32.EnableMenuItem(hmenu, SC_CLOSE, MF_BYCOMMAND | MF_GRAYED | MF_DISABLED)
            else:
                # Reset system menu back to Windows default (re-enables Close cleanly)
                user32.GetSystemMenu(hwnd, True)
        except Exception:
            pass


def find_chrome_exe() -> str | None:
    candidates = [
        os.path.expandvars(r"%ProgramFiles%\Google\Chrome\Application\chrome.exe"),
        os.path.expandvars(r"%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"),
        os.path.expandvars(r"%LocalAppData%\Google\Chrome\Application\chrome.exe"),
    ]
    for path in candidates:
        if path and os.path.isfile(path):
            return path
    return None


def is_chrome_running() -> bool:
    try:
        out = subprocess.check_output(
            ["tasklist", "/FI", "IMAGENAME eq chrome.exe", "/NH"],
            creationflags=CREATE_NO_WINDOW,
            stderr=subprocess.DEVNULL,
            timeout=3,
        ).decode("utf-8", errors="ignore")
        return "chrome.exe" in out.lower()
    except Exception:
        return False


def wait_for_chrome_windows_closed(timeout_sec: float = 2.0, poll_sec: float = 0.1) -> bool:
    """Return True if all Chrome browser windows closed (even if background tray processes linger)."""
    deadline = time.monotonic() + timeout_sec
    while time.monotonic() < deadline:
        if len(enum_chrome_hwnds()) == 0:
            return True
        time.sleep(poll_sec)
    return len(enum_chrome_hwnds()) == 0


def relaunch_chrome() -> None:
    chrome_exe = find_chrome_exe()
    if not chrome_exe:
        return
    try:
        subprocess.Popen(
            [chrome_exe],
            creationflags=DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP,
            close_fds=True,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    except Exception:
        pass


def show_naughty_messagebox() -> None:
    try:
        user32.MessageBoxW(
            0,
            "You are being naughty",
            "Lumen Gate — Warning",
            MB_OK | MB_ICONWARNING | MB_TOPMOST | MB_SETFOREGROUND,
        )
    except Exception:
        pass


def read_native_message():
    raw_len = sys.stdin.buffer.read(4)
    if not raw_len or len(raw_len) < 4:
        return None
    msg_len = struct.unpack("<I", raw_len)[0]
    if msg_len == 0 or msg_len > 1024 * 1024:
        return None
    raw_body = sys.stdin.buffer.read(msg_len)
    if not raw_body or len(raw_body) < msg_len:
        return None
    return json.loads(raw_body.decode("utf-8"))


def send_native_message(payload: dict) -> None:
    try:
        encoded = json.dumps(payload, separators=(",", ":")).encode("utf-8")
        sys.stdout.buffer.write(struct.pack("<I", len(encoded)))
        sys.stdout.buffer.write(encoded)
        sys.stdout.buffer.flush()
    except Exception:
        pass


def main() -> int:
    state_lock = threading.Lock()
    state = {"locked": False, "allow_exit": False, "stop": False}

    def close_guard_loop():
        while True:
            with state_lock:
                if state["stop"]:
                    return
                should_block = state["locked"] and not state["allow_exit"]
            if should_block:
                set_chrome_close_blocked(True)
            time.sleep(0.5)

    guard_thread = threading.Thread(target=close_guard_loop, daemon=True)
    guard_thread.start()

    try:
        while True:
            try:
                msg = read_native_message()
            except Exception:
                break

            if msg is None:
                break

            msg_type = msg.get("type")
            if msg_type == "PING":
                send_native_message({"ok": True, "pong": True})
            elif msg_type == "LOCK_STATE":
                next_locked = bool(msg.get("locked", False))
                with state_lock:
                    state["locked"] = next_locked
                    if "allowExit" in msg:
                        state["allow_exit"] = bool(msg.get("allowExit"))
                    elif next_locked:
                        state["allow_exit"] = False
                    should_block = state["locked"] and not state["allow_exit"]
                    cur_allow = state["allow_exit"]
                set_chrome_close_blocked(should_block)
                send_native_message({"ok": True, "locked": next_locked, "allowExit": cur_allow})
            elif msg_type == "ALLOW_EXIT":
                with state_lock:
                    state["allow_exit"] = True
                    state["locked"] = False
                set_chrome_close_blocked(False)
                send_native_message({"ok": True, "allowExit": True})
            else:
                send_native_message({"ok": True})
    finally:
        with state_lock:
            state["stop"] = True
            was_locked = state["locked"]
            allowed_exit = state["allow_exit"]
        # Always restore Chrome's Close menu item before exiting (unlock, reload, or Esc exit)
        set_chrome_close_blocked(False)

    # Pipe closed (EOF): if all Chrome browser windows closed while locked without allow_exit, relaunch & warn!
    if was_locked and not allowed_exit:
        time.sleep(0.2)
        if wait_for_chrome_windows_closed(timeout_sec=2.0, poll_sec=0.1):
            relaunch_chrome()
            show_naughty_messagebox()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())

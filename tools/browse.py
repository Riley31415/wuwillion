"""Read a web page as a person would: the installed Chrome, in a real window, loads it and its text prints.

python tools/browse.py URL [CSS selector]   (the selector narrows the text, e.g. "#mw-content-text" on a wiki)

A headless browser is stopped by Cloudflare's check (wiki.gg has one); a real window with a kept profile passes it
and keeps its clearance for later runs. The window opens on a hidden desktop of its own, so it never takes focus,
and Playwright attaches to it. Runs at once each lock a profile of their own, so they never share a Chrome.
"""
import ctypes
import msvcrt
import os
import subprocess
import sys
import time
import winreg
from ctypes import wintypes

from playwright.sync_api import sync_playwright

BASE = os.path.join(os.environ.get("LOCALAPPDATA", os.path.expanduser("~")), "wuwa_krillion_browser")
SLOTS = 8
DESKTOP = "wuwa_krillion_browser"
GENERIC_ALL = 0x10000000

kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
user32 = ctypes.WinDLL("user32", use_last_error=True)


class STARTUPINFOW(ctypes.Structure):
    _fields_ = [
        ("cb", wintypes.DWORD), ("lpReserved", wintypes.LPWSTR), ("lpDesktop", wintypes.LPWSTR),
        ("lpTitle", wintypes.LPWSTR), ("dwX", wintypes.DWORD), ("dwY", wintypes.DWORD),
        ("dwXSize", wintypes.DWORD), ("dwYSize", wintypes.DWORD), ("dwXCountChars", wintypes.DWORD),
        ("dwYCountChars", wintypes.DWORD), ("dwFillAttribute", wintypes.DWORD), ("dwFlags", wintypes.DWORD),
        ("wShowWindow", wintypes.WORD), ("cbReserved2", wintypes.WORD), ("lpReserved2", ctypes.c_void_p),
        ("hStdInput", wintypes.HANDLE), ("hStdOutput", wintypes.HANDLE), ("hStdError", wintypes.HANDLE),
    ]


class PROCESS_INFORMATION(ctypes.Structure):
    _fields_ = [
        ("hProcess", wintypes.HANDLE), ("hThread", wintypes.HANDLE), ("dwProcessId", wintypes.DWORD),
        ("dwThreadId", wintypes.DWORD),
    ]


user32.CreateDesktopW.restype = wintypes.HANDLE
user32.CreateDesktopW.argtypes = [wintypes.LPCWSTR, wintypes.LPCWSTR, ctypes.c_void_p, wintypes.DWORD,
                                  wintypes.DWORD, ctypes.c_void_p]


def chrome_path() -> str:
    key = r"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe"
    for root in (winreg.HKEY_LOCAL_MACHINE, winreg.HKEY_CURRENT_USER):
        try:
            with winreg.OpenKey(root, key) as k:
                return winreg.QueryValue(k, None)
        except OSError:
            pass
    return r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def claim_profile():
    """Lock the first free profile (the first is the original one); the lock goes when this process ends."""
    for i in range(SLOTS):
        profile = BASE if i == 0 else f"{BASE}_{i}"
        os.makedirs(profile, exist_ok=True)
        lock = open(os.path.join(profile, "browse.lock"), "a+")
        try:
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
            return profile, lock
        except OSError:
            lock.close()
    raise RuntimeError(f"all {SLOTS} browser profiles are in use")


def launch(profile: str) -> tuple[int, str]:
    """Start Chrome on the hidden desktop; returns its process id and DevTools endpoint."""
    port_file = os.path.join(profile, "DevToolsActivePort")
    if os.path.exists(port_file):
        os.remove(port_file)
    if not user32.CreateDesktopW(DESKTOP, None, None, 0, GENERIC_ALL, None):
        raise ctypes.WinError(ctypes.get_last_error())
    # a window no one looks at is throttled unless told not to be, which can stall Cloudflare's check
    command = subprocess.list2cmdline([
        chrome_path(), f"--user-data-dir={profile}", "--remote-debugging-port=0", "--no-first-run",
        "--no-default-browser-check", "--disable-blink-features=AutomationControlled",
        "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
        "--disable-backgrounding-occluded-windows", "--window-size=1280,900", "about:blank",
    ])
    info = STARTUPINFOW(cb=ctypes.sizeof(STARTUPINFOW), lpDesktop=DESKTOP)
    proc = PROCESS_INFORMATION()
    if not kernel32.CreateProcessW(None, ctypes.create_unicode_buffer(command), None, None, False, 0, None, None,
                                   ctypes.byref(info), ctypes.byref(proc)):
        raise ctypes.WinError(ctypes.get_last_error())
    kernel32.CloseHandle(proc.hThread)
    kernel32.CloseHandle(proc.hProcess)
    for _ in range(300):
        if os.path.exists(port_file):
            lines = open(port_file).read().split()
            if lines:
                return proc.dwProcessId, f"http://127.0.0.1:{lines[0]}"
        time.sleep(0.1)
    kill(proc.dwProcessId)
    raise RuntimeError("Chrome did not open its DevTools port")


def kill(pid: int) -> None:
    subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"], capture_output=True)


def running(pid: int) -> bool:
    out = subprocess.run(["tasklist", "/FI", f"PID eq {pid}", "/NH"], capture_output=True, text=True).stdout
    return str(pid) in out


CHALLENGE_TITLES = ("just a moment", "attention required", "checking your browser", "please wait")


def settle(page, selector: str) -> None:
    """Wait out a bot check, then scroll until the selected text stops growing (pages that load as they go)."""
    deadline = time.time() + 90
    while any(t in page.title().lower() for t in CHALLENGE_TITLES) and time.time() < deadline:
        time.sleep(0.5)
    page.wait_for_selector(selector, state="attached", timeout=max(1000, (deadline - time.time()) * 1000))
    last, still, end = -1, 0, time.time() + 25
    while still < 4 and time.time() < end:
        try:
            size = len(page.inner_text(selector))
            page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
        except Exception:  # a client-side redirect swapped the document out
            size = -1
        still = still + 1 if size == last and size > 0 else 0
        last = size
        time.sleep(0.5)


def visit(page, url: str) -> None:
    # "load" never fires on pages that keep fetching; an aborted start (a redirect) is tried again
    for attempt in range(3):
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=60000)
            return
        except Exception as e:
            if "ERR_ABORTED" not in str(e) or attempt == 2:
                raise
            time.sleep(1)


def main() -> None:
    url = sys.argv[1]
    selector = sys.argv[2] if len(sys.argv) > 2 else "body"
    sys.stdout.reconfigure(encoding="utf-8")
    profile, lock = claim_profile()
    pid, endpoint = launch(profile)
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect_over_cdp(endpoint)
            context = browser.contexts[0]
            page = context.new_page()
            visit(page, url)
            settle(page, selector)
            print(page.title())
            print(page.inner_text(selector))
            # a clean shutdown keeps the profile (and its clearance) intact
            browser.new_browser_cdp_session().send("Browser.close")
        for _ in range(150):
            if not running(pid):
                break
            time.sleep(0.1)
    finally:
        if running(pid):
            kill(pid)
        lock.close()


if __name__ == "__main__":
    main()

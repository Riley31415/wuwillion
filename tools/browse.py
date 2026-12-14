"""Read a web page as a person would: the installed Chrome, in a real window, loads it and its text prints.

python tools/browse.py URL [CSS selector]   (the selector narrows the text, e.g. "#mw-content-text" on a wiki)

A headless browser is stopped by Cloudflare's check (wiki.gg has one); a real window with a kept profile passes it
and keeps its clearance for later runs. The window opens on a hidden desktop of its own, so it never takes focus,
and Playwright attaches to it.
"""
import ctypes
import os
import subprocess
import sys
import time
import winreg
from ctypes import wintypes

from playwright.sync_api import sync_playwright

PROFILE = os.path.join(os.environ.get("LOCALAPPDATA", os.path.expanduser("~")), "wuwa_krillion_browser")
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


def launch() -> tuple[int, str]:
    """Start Chrome on the hidden desktop; returns its process id and DevTools endpoint."""
    port_file = os.path.join(PROFILE, "DevToolsActivePort")
    if os.path.exists(port_file):
        os.remove(port_file)
    if not user32.CreateDesktopW(DESKTOP, None, None, 0, GENERIC_ALL, None):
        raise ctypes.WinError(ctypes.get_last_error())
    # a window no one looks at is throttled unless told not to be, which can stall Cloudflare's check
    command = subprocess.list2cmdline([
        chrome_path(), f"--user-data-dir={PROFILE}", "--remote-debugging-port=0", "--no-first-run",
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


def main() -> None:
    url = sys.argv[1]
    selector = sys.argv[2] if len(sys.argv) > 2 else "body"
    sys.stdout.reconfigure(encoding="utf-8")
    pid, endpoint = launch()
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect_over_cdp(endpoint)
            context = browser.contexts[0]
            page = context.pages[0] if context.pages else context.new_page()
            # ads keep the network busy, so the load event is as settled as a page gets
            page.goto(url, wait_until="load", timeout=60000)
            # Cloudflare's check page reloads into the real one once it passes
            page.wait_for_selector(selector, timeout=90000)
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


if __name__ == "__main__":
    main()

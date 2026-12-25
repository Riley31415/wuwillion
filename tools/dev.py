"""Dev loop in one process: a no-cache static server with hot reload, plus `esbuild --watch`.

    python tools/dev.py               ->  http://127.0.0.2:8732/
    python tools/dev.py 9000          ->  ...on another port
    python tools/dev.py --serve-only  ->  the server alone, no esbuild

web/ is the site, and assets/ its /assets/. Everything is served no-store so a reload never shows a stale bundle or sheet; index.html polls
/__livereload and reloads once any watched file's mtime changes. The watch is a thread asleep in
ReadDirectoryChangesW, woken by a change to a watched file, not a scan on a timer (that walked
node_modules every 0.4 s, a steady slice of a core); off Windows it scans, pruned, every 2 s.
The server is a child of this script (--child, same terminal), started again when dev.py is saved or its
process ends: to restart it, end the process on the port. 127.0.0.2, not localhost: Windows
tries the IPv6 loopback first and stalls ~200ms per connection before falling back. .2, as browsers keep zoom per
host (not port): phrololab is 127.0.0.1, wuwa_extract 127.0.0.3.
"""
import ctypes
import os
import socket
import subprocess
import sys
import threading
import time
import zlib
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"  # the site
ESBUILD = WEB / "node_modules" / "esbuild" / "bin" / "esbuild"
DEFAULT_PORT = 8732  # phrololab's dev.py takes 8731
# the game (dist/main.js) and the embed image's editor (dist/embed.js)
ESBUILD_ARGS = ["src/main.ts", "src/embed.ts", "--bundle", "--format=esm", "--minify", "--sourcemap",
                "--outdir=dist", "--log-level=warning"]
WATCH_EXTS = {".html", ".css", ".js"}
SKIP_DIRS = {"node_modules"}
POLL_SECONDS = 2.0  # the fallback scan, where no change watcher could be set up
SETTLE_SECONDS = 0.15  # after a change, the rest of the same save or rebuild before the scan
RESCAN_SECONDS = 30  # a scan anyway, should an event be lost
FAILED_SECONDS = 3  # a server that ends sooner failed: not started again until dev.py changes

_stamp = "0"
_lock = threading.Lock()
_changed = threading.Event()


def _wanted(rel: str) -> bool:
    parts = rel.replace("\\", "/").split("/")
    return Path(parts[-1]).suffix in WATCH_EXTS and not SKIP_DIRS.intersection(parts)


def _snapshot() -> dict:
    state = {}
    for folder, dirs, files in os.walk(WEB):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            p = os.path.join(folder, f)
            if _wanted(f):
                try:
                    state[p] = os.stat(p).st_mtime
                except OSError:
                    pass  # deleted between the walk and the stat
    return state


def _watch_folder(folder: Path) -> bool:
    """A thread asleep in ReadDirectoryChangesW on folder (subtree), _changed.set() when a wanted
    file changed. False where that is not available (not Windows): the caller scans on a timer."""
    if os.name != "nt":
        return False
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.CreateFileW.restype = ctypes.c_void_p
    k32.CreateFileW.argtypes = [ctypes.c_wchar_p, ctypes.c_uint32, ctypes.c_uint32, ctypes.c_void_p,
                                ctypes.c_uint32, ctypes.c_uint32, ctypes.c_void_p]
    k32.ReadDirectoryChangesW.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_uint32, ctypes.c_int,
                                          ctypes.c_uint32, ctypes.POINTER(ctypes.c_uint32), ctypes.c_void_p,
                                          ctypes.c_void_p]
    # FILE_LIST_DIRECTORY, share all, OPEN_EXISTING, FILE_FLAG_BACKUP_SEMANTICS (needed to open a folder)
    handle = k32.CreateFileW(str(folder), 1, 7, None, 3, 0x02000000, None)
    if not handle or handle == ctypes.c_void_p(-1).value:
        return False
    notify = 0x1 | 0x2 | 0x8 | 0x10 | 0x100  # file name, dir name, size, last write, creation

    def run():
        buf = ctypes.create_string_buffer(256 * 1024)
        got = ctypes.c_uint32()
        while True:
            if not k32.ReadDirectoryChangesW(handle, buf, len(buf), True, notify, ctypes.byref(got), None, None):
                time.sleep(POLL_SECONDS)  # the handle broke: the timed rescan carries on
                _changed.set()
                continue
            if got.value == 0:  # buffer overflow: something changed, no names
                _changed.set()
                continue
            off = 0
            while True:  # FILE_NOTIFY_INFORMATION: next offset, action, name bytes, name (UTF-16)
                nxt, _, size = ctypes.cast(ctypes.byref(buf, off), ctypes.POINTER(ctypes.c_uint32 * 3)).contents
                if _wanted(ctypes.wstring_at(ctypes.byref(buf, off + 12), size // 2)):
                    _changed.set()
                    break
                if not nxt:
                    break
                off += nxt

    threading.Thread(target=run, daemon=True).start()
    return True


def _watch_loop() -> None:
    global _stamp
    last = None
    polling = not _watch_folder(WEB)
    if polling:
        print(f"hot reload by scanning every {POLL_SECONDS:g} s (no change watcher)")
    while True:
        cur = _snapshot()
        if cur != last:
            with _lock:
                _stamp = str(zlib.crc32(repr(sorted(cur.items())).encode()))
            last = cur
        if polling:
            time.sleep(POLL_SECONDS)
        else:
            _changed.wait(RESCAN_SECONDS)
            time.sleep(SETTLE_SECONDS)
            _changed.clear()


class NoCacheHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def translate_path(self, path):
        """a file of web/, but for /assets/: the root's"""
        rel = Path(super().translate_path(path)).relative_to(WEB)
        return str((ROOT if rel.parts[:1] == ("assets",) else WEB) / rel)

    def do_GET(self):
        if self.path == "/__livereload":
            with _lock:
                body = _stamp.encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if self.path.startswith("/__embed.png?"):
            self._embed_png()
            return
        super().do_GET()

    def _embed_png(self) -> None:
        """the embed editor's Save PNG: its scene drawn by Chrome (embed_shot.py), at the state in the query"""
        from urllib.parse import parse_qs, urlsplit

        from embed_shot import shot  # Playwright, loaded only when asked for

        state = parse_qs(urlsplit(self.path).query).get("state", ["{}"])[0]
        host, port = self.server.server_address[:2]
        try:
            body, status, kind = shot(f"http://{host}:{port}/", state), 200, "image/png"
        except Exception as e:  # the editor shows the message in its error box
            body, status, kind = f"embed_shot failed: {e}".encode(), 500, "text/plain"
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        pass  # the livereload poll would flood the console


def compiles() -> bool:
    try:
        compile(Path(__file__).read_text(encoding="utf-8"), __file__, "exec")
        return True
    except (OSError, SyntaxError, ValueError) as e:
        print(f"dev.py changed but does not compile, the running server stays: {e}", flush=True)
        return False


def supervise() -> int:
    """run the server as a child, and again when dev.py is saved or the server's process is ended (not by ctrl-c)"""
    me = Path(__file__).resolve()
    seen = me.stat().st_mtime_ns
    while True:
        began, child = time.monotonic(), subprocess.Popen([sys.executable, str(me), *sys.argv[1:], "--child"])
        try:
            while child.poll() is None:
                time.sleep(0.5)
                if me.stat().st_mtime_ns != seen:
                    seen = me.stat().st_mtime_ns
                    if compiles():
                        print("dev.py changed: restarting", flush=True)
                        child.terminate()
                        child.wait()
                        began = 0.0
            if child.returncode == 0:
                return 0
            if time.monotonic() - began < FAILED_SECONDS:
                print(f"the server ended at once (code {child.returncode}): waiting for dev.py to change", flush=True)
                while me.stat().st_mtime_ns == seen:
                    time.sleep(0.5)
                seen = me.stat().st_mtime_ns
            elif began:
                print(f"the server ended (code {child.returncode}): starting it again", flush=True)
        except KeyboardInterrupt:
            child.wait()
            return 0


def _end_children_with_me() -> None:
    """a job Windows ends with this process: a stopped server never leaves its esbuild running"""
    if os.name != "nt":
        return
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.CreateJobObjectW.restype = k32.GetCurrentProcess.restype = ctypes.c_void_p
    k32.CreateJobObjectW.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p]
    k32.SetInformationJobObject.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_void_p, ctypes.c_uint32]
    k32.AssignProcessToJobObject.argtypes = [ctypes.c_void_p, ctypes.c_void_p]
    job = k32.CreateJobObjectW(None, None)  # its handle stays open, never closed, until this process ends
    # JOBOBJECT_EXTENDED_LIMIT_INFORMATION (9), 144 bytes: LimitFlags at 16, KILL_ON_JOB_CLOSE
    limits = ctypes.create_string_buffer(144)
    ctypes.c_uint32.from_buffer(limits, 16).value = 0x2000
    if job and k32.SetInformationJobObject(job, 9, limits, len(limits)):
        k32.AssignProcessToJobObject(job, k32.GetCurrentProcess())


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    port = int(args[0]) if args else DEFAULT_PORT
    with socket.socket() as s:
        if s.connect_ex(("127.0.0.2", port)) == 0:
            print(f"port {port} is already in use: http://127.0.0.2:{port}/")
            return
    _end_children_with_me()
    watcher = None
    if "--serve-only" not in sys.argv:
        if not ESBUILD.exists():
            sys.exit("esbuild is missing: run `npm install` in web/ first")
        watcher = subprocess.Popen(["node", str(ESBUILD), *ESBUILD_ARGS, "--watch=forever"], cwd=WEB)
    threading.Thread(target=_watch_loop, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.2", port), partial(NoCacheHandler, directory=str(WEB)))
    print(f"serving http://127.0.0.2:{port}/  (ctrl-c stops)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
        if watcher:
            watcher.terminate()


if __name__ == "__main__":
    if "--child" not in sys.argv:
        sys.exit(supervise())
    main()

"""Dev loop: a static server with hot reload, and esbuild run at each change.

    python tools/dev.py               ->  http://127.0.0.2:8732/
    python tools/dev.py 9000          ->  ...on another port
    python tools/dev.py --serve-only  ->  the server alone, no esbuild

web/ is the site, and assets/ its /assets/. The browser asks for each file at every load and is sent only what changed
(ETag). While its tab is seen, index.html listens to /__reload (server-sent events) and reloads once a watched file's
mtime changed. Nothing runs on a timer: a thread sleeps in ReadDirectoryChangesW until a watched file changes, and
esbuild is run once for a change, as its own --watch scans all day; off Windows web/ is scanned every 2 s.
The server is a child of this script (--child, same terminal), started again when dev.py is saved or its
process ends: to restart it, end the process on the port. 127.0.0.2, not localhost: Windows
tries the IPv6 loopback first and stalls ~200ms per connection before falling back. .2, as browsers keep zoom per
host (not port): phrololab is 127.0.0.1, the data export's pages 127.0.0.3.
"""
import os
import subprocess
import sys
import time

FAILED_SECONDS = 3  # a server that ends sooner failed: not started again until dev.py changes
RESTART = 75  # the server's exit code when dev.py was saved


def supervise() -> int:
    me = os.path.abspath(__file__)
    while True:
        seen, began = os.stat(me).st_mtime_ns, time.monotonic()
        child = subprocess.Popen([sys.executable, me, *sys.argv[1:], "--child"])
        try:
            code = child.wait()
            if code == 0:
                return 0
            if code == RESTART:
                print("dev.py changed: restarting", flush=True)
            elif time.monotonic() - began < FAILED_SECONDS:
                print(f"the server ended at once (code {code}): waiting for dev.py to change", flush=True)
                while os.stat(me).st_mtime_ns == seen:
                    time.sleep(1)
            else:
                print(f"the server ended (code {code}): starting it again", flush=True)
        except KeyboardInterrupt:
            child.wait()
            return 0


# before the other imports, so that the process that only waits loads none of them
if __name__ == "__main__" and "--child" not in sys.argv:
    sys.exit(supervise())

import ctypes
import socket
import threading
import zlib
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from stat import S_ISREG

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"  # the site
ESBUILD = WEB / "node_modules" / "esbuild" / "bin" / "esbuild"
DEFAULT_PORT = 8732  # phrololab's dev.py takes 8731
# the game (dist/main.js) and the link embeds' scene (dist/embed.js)
ESBUILD_ARGS = ["src/main.ts", "src/embed.ts", "--bundle", "--format=esm", "--minify", "--sourcemap",
                "--outdir=dist", "--log-level=warning"]
WATCH_EXTS = {".html", ".css", ".js"}
SCRIPT_EXTS = {".ts", ".json"}  # what esbuild bundles, under src/
SKIP_DIRS = {"node_modules"}
POLL_SECONDS = 2.0  # the fallback scan, where no change watcher could be set up
SETTLE_SECONDS = 0.15  # after a change, the rest of the same save or rebuild before the scan
HEARTBEAT_SECONDS = 30  # finds the event streams whose tab is gone

_stamp = "0"
_moved = threading.Condition()
_changed, _scripts, _saved = (threading.Event() for _ in range(3))


def _wanted(rel: str) -> bool:
    parts = rel.replace("\\", "/").split("/")
    return Path(parts[-1]).suffix in WATCH_EXTS and not SKIP_DIRS.intersection(parts)


def _files(exts: set) -> dict:
    state = {}
    for folder, dirs, files in os.walk(WEB):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if Path(f).suffix in exts:
                p = os.path.join(folder, f)
                try:
                    state[p] = os.stat(p).st_mtime_ns
                except OSError:
                    pass  # deleted between the walk and the stat
    return state


def _heard(rel: str) -> None:
    if _wanted(rel):
        _changed.set()
    elif rel.replace("\\", "/").startswith("src/") and Path(rel).suffix in SCRIPT_EXTS:
        _scripts.set()


def _heard_any() -> None:
    _changed.set()
    _scripts.set()


def _scan() -> None:
    last = _files(WATCH_EXTS | SCRIPT_EXTS)
    while True:
        time.sleep(POLL_SECONDS)
        now = _files(WATCH_EXTS | SCRIPT_EXTS)
        for path, _ in now.items() ^ last.items():
            _heard(os.path.relpath(path, WEB))
        last = now
        _saved.set()


def _watch_folder(folder: Path, heard, heard_any) -> bool:
    """A thread asleep in ReadDirectoryChangesW on folder (subtree): heard(path in it) for each change, heard_any()
    when the names were lost. False where that is not available (not Windows): the caller scans on a timer."""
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
                time.sleep(POLL_SECONDS)  # the handle broke: try again, as if all changed
                heard_any()
                continue
            if got.value == 0:  # buffer overflow: something changed, no names
                heard_any()
                continue
            off = 0
            while True:  # FILE_NOTIFY_INFORMATION: next offset, action, name bytes, name (UTF-16)
                nxt, _, size = ctypes.cast(ctypes.byref(buf, off), ctypes.POINTER(ctypes.c_uint32 * 3)).contents
                heard(ctypes.wstring_at(ctypes.byref(buf, off + 12), size // 2))
                if not nxt:
                    break
                off += nxt

    threading.Thread(target=run, daemon=True).start()
    return True


def _still(event: threading.Event) -> None:
    event.wait()
    event.clear()
    while event.wait(SETTLE_SECONDS):
        event.clear()


def _pages_loop() -> None:
    global _stamp
    while True:
        now = str(zlib.crc32(repr(sorted(_files(WATCH_EXTS).items())).encode()))
        with _moved:
            _stamp = now
            _moved.notify_all()
        _still(_changed)


def _scripts_loop() -> None:
    while True:
        if subprocess.run(["node", str(ESBUILD), *ESBUILD_ARGS], cwd=WEB).returncode:
            print("web/src/ does not bundle, the page keeps the last", flush=True)
        _still(_scripts)


def _restart_when_saved() -> None:
    me = Path(__file__).resolve()
    seen = me.stat().st_mtime_ns
    while True:
        _saved.wait()
        time.sleep(SETTLE_SECONDS)
        _saved.clear()
        try:
            now = me.stat().st_mtime_ns
            if now == seen:
                continue
            seen = now
            compile(me.read_text(encoding="utf-8"), str(me), "exec")
        except (OSError, SyntaxError, ValueError) as e:
            print(f"dev.py changed but does not compile, the running server stays: {e}", flush=True)
            continue
        os._exit(RESTART)


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 30  # an idle connection, and its thread, ends after this
    disable_nagle_algorithm = True  # headers and body are two writes
    tag = None

    def send_head(self):
        self.tag = None
        path = Path(self.translate_path(self.path))
        try:
            status = (path / "index.html" if self.path.split("?")[0].endswith("/") else path).stat()
            if S_ISREG(status.st_mode):
                self.tag = f'"{status.st_size:x}-{status.st_mtime_ns:x}"'
        except (OSError, ValueError):
            pass  # missing: super() answers
        if self.tag and self.headers.get("If-None-Match") == self.tag:
            self.send_response(304)
            self.end_headers()
            return None
        return super().send_head()

    # the browser asks at every load, and what it has already is not sent again
    def end_headers(self):
        if self.tag:
            self.send_header("ETag", self.tag)
        self.send_header("Cache-Control", "no-cache")
        self.tag = None
        super().end_headers()

    def translate_path(self, path):
        """a file of web/, but for /assets/: the root's"""
        rel = Path(super().translate_path(path)).relative_to(WEB)
        return str((ROOT if rel.parts[:1] == ("assets",) else WEB) / rel)

    def send_events(self):
        self.close_connection = True
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        sent = None
        try:
            while True:
                with _moved:
                    _moved.wait_for(lambda: _stamp != sent, HEARTBEAT_SECONDS)
                    now = _stamp
                self.wfile.write(b":\n\n" if now == sent else f"data: {now}\n\n".encode())
                sent = now
        except OSError:
            pass  # the tab closed, was hidden or reloaded

    def do_GET(self):
        if self.path == "/__reload":
            self.send_events()
            return
        super().do_GET()

    def log_message(self, fmt, *args):
        pass


class Server(ThreadingHTTPServer):
    allow_reuse_address = os.name != "nt"  # on Windows it lets a second server share the port
    request_queue_size = 128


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
    if "--serve-only" not in sys.argv:
        if not ESBUILD.exists():
            sys.exit("esbuild is missing: run `npm install` in web/ first")
        threading.Thread(target=_scripts_loop, daemon=True).start()
    tools = Path(__file__).resolve().parent
    if not (_watch_folder(WEB, _heard, _heard_any) and _watch_folder(tools, lambda rel: _saved.set(), _saved.set)):
        print(f"hot reload by scanning every {POLL_SECONDS:g} s (no change watcher)")
        threading.Thread(target=_scan, daemon=True).start()
    threading.Thread(target=_restart_when_saved, daemon=True).start()
    threading.Thread(target=_pages_loop, daemon=True).start()
    server = Server(("127.0.0.2", port), partial(Handler, directory=str(WEB)))
    print(f"serving http://127.0.0.2:{port}/  (ctrl-c stops)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

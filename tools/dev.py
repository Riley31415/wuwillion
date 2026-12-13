"""Dev loop in one process: a no-cache static server with hot reload, plus `esbuild --watch`.

    python tools/dev.py               ->  http://127.0.0.1:8732/
    python tools/dev.py 9000          ->  ...on another port
    python tools/dev.py --serve-only  ->  the server alone, no esbuild

Everything is served no-store so a reload never shows a stale bundle or sheet; index.html polls
/__livereload and reloads once any watched file's mtime changes. 127.0.0.1, not localhost: Windows
tries the IPv6 loopback first and stalls ~200ms per connection before falling back.
"""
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
ESBUILD = ROOT / "node_modules" / "esbuild" / "bin" / "esbuild"
DEFAULT_PORT = 8732  # phrololab's dev.py takes 8731
ESBUILD_ARGS = ["src/main.ts", "--bundle", "--format=esm", "--minify", "--sourcemap",
                "--outfile=dist/main.js", "--log-level=warning"]
WATCH_EXTS = {".html", ".css", ".js"}

_stamp = "0"
_lock = threading.Lock()


def _snapshot() -> dict:
    state = {}
    for p in ROOT.rglob("*"):
        if p.suffix in WATCH_EXTS and "node_modules" not in p.parts:
            try:
                state[str(p)] = p.stat().st_mtime
            except OSError:
                pass  # deleted between the glob and the stat
    return state


def _watch_loop() -> None:
    global _stamp
    last = None
    while True:
        cur = _snapshot()
        if cur != last:
            with _lock:
                _stamp = str(zlib.crc32(repr(sorted(cur.items())).encode()))
            last = cur
        time.sleep(0.4)


class NoCacheHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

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
        super().do_GET()

    def log_message(self, fmt, *args):
        pass  # the livereload poll would flood the console


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    port = int(args[0]) if args else DEFAULT_PORT
    with socket.socket() as s:
        if s.connect_ex(("127.0.0.1", port)) == 0:
            print(f"port {port} is already in use: http://127.0.0.1:{port}/")
            return
    watcher = None
    if "--serve-only" not in sys.argv:
        if not ESBUILD.exists():
            sys.exit("esbuild is missing: run `npm install` first")
        watcher = subprocess.Popen(["node", str(ESBUILD), *ESBUILD_ARGS, "--watch=forever"], cwd=ROOT)
    threading.Thread(target=_watch_loop, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.1", port), partial(NoCacheHandler, directory=str(ROOT)))
    print(f"serving http://127.0.0.1:{port}/  (ctrl-c stops)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
        if watcher:
            watcher.terminate()


if __name__ == "__main__":
    main()

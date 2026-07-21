#!/usr/bin/env python3
"""Serve only the Docsify site directory on loopback."""

from __future__ import annotations

import argparse
import http.server
import os
import threading
from pathlib import Path
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


class SiteHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE), **kwargs)

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()


def main() -> None:
    parser = argparse.ArgumentParser(description="Preview PolyMc Reborn Docs")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=3000)
    parser.add_argument("--check", action="store_true", help="request key pages and shut down cleanly")
    args = parser.parse_args()
    if not SITE.is_dir():
        raise SystemExit(f"Site directory is missing: {SITE}")
    os.chdir(SITE)
    server = http.server.ThreadingHTTPServer((args.host, args.port), SiteHandler)
    print(f"Serving {SITE} at http://{args.host}:{args.port}")
    if args.check:
        paths = (
            "/", "/index.html", "/zh-cn/README.md", "/en/README.md",
            "/zh-cn/getting-started/install-from-scratch.md",
            "/en/getting-started/install-from-scratch.md",
            "/zh-cn/getting-started/farmers-delight-tutorial.md",
            "/en/getting-started/farmers-delight-tutorial.md",
            "/zh-cn/troubleshooting/start-here.md",
            "/en/troubleshooting/start-here.md",
            "/zh-cn/development/setup.md",
            "/en/development/setup.md",
        )
        thread = threading.Thread(target=server.serve_forever, daemon=False)
        thread.start()
        try:
            for path in paths:
                with urlopen(f"http://{args.host}:{args.port}{path}", timeout=5) as response:
                    body = response.read()
                    if response.status != 200 or not body:
                        raise RuntimeError(f"{path}: HTTP {response.status}, {len(body)} bytes")
                    print(f"PASSED {path} HTTP {response.status} {response.headers.get_content_type()} {len(body)} bytes")
        finally:
            server.shutdown()
            thread.join(timeout=5)
            server.server_close()
        print("PASSED: local HTTP checks complete; server stopped cleanly")
        return
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Capture review screenshots of the landing pages into review/.

  python3 -m pip install --user playwright && python3 -m playwright install chromium
  python3 tools/screenshots.py

For en, de and es at 390x844 (phone, DPR 2) and 1440x900 (desktop): the first screen as a visitor sees it, and
the full page after scrolling through so lazy images load. Serves the repo over local HTTP so relative URLs
behave as on GitHub Pages, and lists any failed request or console error.
"""
from __future__ import annotations

import functools
import http.server
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "review"
PAGES = {"en": "", "de": "de/", "es": "es/"}
LOCALES = {"en": "en-US", "de": "de-DE", "es": "es-ES"}
VIEWPORTS = {
    "390x844": {"viewport": {"width": 390, "height": 844}, "device_scale_factor": 2, "is_mobile": True, "has_touch": True},
    "1440x900": {"viewport": {"width": 1440, "height": 900}, "device_scale_factor": 1},
}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args) -> None:  # keep the output readable
        pass


def main() -> int:
    OUT.mkdir(exist_ok=True)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/"
    problems: list[str] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for lang, path in PAGES.items():
            for size, opts in VIEWPORTS.items():
                ctx = browser.new_context(locale=LOCALES[lang], color_scheme="dark", **opts)
                page = ctx.new_page()
                page.on("requestfailed", lambda r, l=lang, s=size: problems.append(f"{l} {s}: failed {r.url} ({r.failure})"))
                page.on("response", lambda r, l=lang, s=size: r.status >= 400 and problems.append(f"{l} {s}: HTTP {r.status} {r.url}"))
                page.on("console", lambda m, l=lang, s=size: m.type == "error" and problems.append(f"{l} {s}: console {m.text}"))
                page.goto(base + path, wait_until="networkidle")
                page.screenshot(path=OUT / f"{lang}-{size}.png")
                height = page.evaluate("document.documentElement.scrollHeight")
                step = opts["viewport"]["height"] // 2
                for y in range(0, height, step):
                    page.evaluate(f"window.scrollTo(0, {y})")
                    page.wait_for_timeout(120)
                page.evaluate("window.scrollTo(0, 0)")
                page.wait_for_load_state("networkidle")
                page.screenshot(path=OUT / f"{lang}-{size}-full.png", full_page=True)
                print(f"wrote review/{lang}-{size}.png and review/{lang}-{size}-full.png")
                ctx.close()
        browser.close()
    server.shutdown()
    for p in problems:
        print("problem:", p)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())

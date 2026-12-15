#!/usr/bin/env python3
"""Static checks for the site. Standard library only.

  python3 tools/check_site.py

Checks every page for: well-formed nesting, one <title>/<h1>, heading order, alt on every <img>, unique ids,
aria-labelledby and #fragment targets, local href/src/srcset files that exist, no external runtime requests
except the App Store badge, App Store links carrying ct=site-<lang>-<slot> that match data-ct, valid JSON-LD,
reciprocal hreflang between the landing pages, and site URLs in canonical/og/hreflang that map to real files.
Then prints first-load bytes per page for a 390px phone (DPR 2) and a 1440px desktop (DPR 1) and fails if the
phone total is over the budget. Runs vnu or html5validator too when one is installed.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://alpozcan.github.io/middleearth-site/"
PAGES = ["index.html", "de/index.html", "es/index.html", "privacy.html", "support.html"]
LANDING = {"index.html": "en", "de/index.html": "de", "es/index.html": "es"}
BUDGET_BYTES = 400_000
# Hosts a page may load resources from at runtime. Links (<a href>) to other hosts are navigation, not requests.
RUNTIME_HOSTS = {"tools.applemarketingtools.com"}
BADGE_ESTIMATE = 12_000  # Apple's hosted badge SVG, not measurable offline; counted as an estimate
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
CT_RE = re.compile(r"^site-(en|de|es)-[a-z]+$")


class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, int]] = []
        self.errors: list[str] = []
        self.tags: list[tuple[str, dict[str, str], list[str]]] = []  # (tag, attrs, ancestor tags)
        self.ids: dict[str, int] = {}
        self.headings: list[int] = []
        self.title_count = 0
        self.doctype = False
        self.jsonld: list[str] = []
        self._in_jsonld = False

    def handle_decl(self, decl: str) -> None:
        if decl.lower() == "doctype html":
            self.doctype = True

    def handle_starttag(self, tag: str, attrs_list) -> None:
        attrs = {k: (v or "") for k, v in attrs_list}
        line = self.getpos()[0]
        self.tags.append((tag, attrs, [t for t, _ in self.stack]))
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.errors.append(f"line {line}: duplicate id '{attrs['id']}'")
            self.ids[attrs["id"]] = line
        if re.fullmatch(r"h[1-6]", tag):
            self.headings.append(int(tag[1]))
        if tag == "title":
            self.title_count += 1
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self._in_jsonld = True
            self.jsonld.append("")
        if tag not in VOID:
            self.stack.append((tag, line))

    def handle_startendtag(self, tag: str, attrs_list) -> None:
        self.handle_starttag(tag, attrs_list)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag: str) -> None:
        line = self.getpos()[0]
        if tag in VOID:
            return
        if tag == "script":
            self._in_jsonld = False
        if not self.stack:
            self.errors.append(f"line {line}: stray </{tag}>")
            return
        if self.stack[-1][0] == tag:
            self.stack.pop()
            return
        # </p> and </li> may be implied; anything else out of order is a nesting error
        names = [t for t, _ in self.stack]
        if tag in names:
            while self.stack and self.stack[-1][0] != tag:
                open_tag, open_line = self.stack.pop()
                if open_tag not in {"p", "li"}:
                    self.errors.append(f"line {line}: </{tag}> closes <{open_tag}> opened on line {open_line}")
            self.stack.pop()
        else:
            self.errors.append(f"line {line}: </{tag}> without a matching open tag")

    def handle_data(self, data: str) -> None:
        if self._in_jsonld:
            self.jsonld[-1] += data


def local_target(page: str, ref: str) -> Path | None:
    """Map a reference on `page` to a file in the repo, or None if it is not a local/site URL."""
    parts = urlsplit(ref)
    if parts.scheme in {"mailto", "tel"}:
        return None
    if parts.scheme in {"http", "https"}:
        if not ref.startswith(SITE):
            return None
        rel = ref[len(SITE):].split("#")[0].split("?")[0]
        path = ROOT / rel
    else:
        if not parts.path:
            return None  # pure #fragment
        path = (ROOT / page).parent / parts.path
    if ref.endswith("/") or parts.path.endswith("/") or path.is_dir():
        path = path / "index.html"
    return path.resolve()


def srcset_urls(value: str) -> list[tuple[str, int]]:
    out = []
    for item in value.split(","):
        bits = item.strip().split()
        if not bits:
            continue
        width = int(bits[1][:-1]) if len(bits) > 1 and bits[1].endswith("w") else 0
        out.append((bits[0], width))
    return out


def length_px(expr: str, vw: int) -> float:
    expr = expr.strip()
    m = re.fullmatch(r"calc\(\s*([\d.]+)vw\s*-\s*([\d.]+)(rem|px)\s*\)", expr)
    if m:
        sub = float(m.group(2)) * (16 if m.group(3) == "rem" else 1)
        return vw * float(m.group(1)) / 100 - sub
    if expr.endswith("vw"):
        return vw * float(expr[:-2]) / 100
    if expr.endswith("px"):
        return float(expr[:-2])
    raise ValueError(f"unsupported sizes length: {expr}")


def slot_width(sizes: str, vw: int) -> float:
    for entry in sizes.split(","):
        entry = entry.strip()
        m = re.fullmatch(r"\(min-width:\s*(\d+)px\)\s+(.+)", entry)
        if m:
            if vw >= int(m.group(1)):
                return length_px(m.group(2), vw)
            continue
        return length_px(entry, vw)
    return vw


def pick(candidates: list[tuple[str, int]], need: float) -> str:
    ordered = sorted(candidates, key=lambda c: c[1])
    for url, width in ordered:
        if width >= need:
            return url
    return ordered[-1][0]


def first_load(page: str, parsed: Page, vw: int, dpr: int) -> tuple[int, list[str]]:
    """Bytes a browser fetches before any scrolling: HTML, CSS, JS, favicon, eager images (AVIF if offered)."""
    files = [ROOT / page]
    external = 0
    notes = []
    pictures_avif: dict[int, tuple[list[tuple[str, int]], str]] = {}
    pic_index = -1
    for tag, attrs, ancestors in parsed.tags:
        if tag == "picture":
            pic_index += 1
        if tag == "link" and attrs.get("rel") in {"stylesheet", "icon"}:
            files.append(local_target(page, attrs["href"]))
        if tag == "script" and attrs.get("src"):
            files.append(local_target(page, attrs["src"]))
        if tag == "source" and attrs.get("type") == "image/avif" and "picture" in ancestors:
            pictures_avif[pic_index] = (srcset_urls(attrs["srcset"]), attrs.get("sizes", "100vw"))
        if tag == "img" and attrs.get("loading") != "lazy":
            src = attrs.get("src", "")
            if src.startswith("http"):
                external += BADGE_ESTIMATE
                notes.append(f"{urlsplit(src).netloc} badge ~{BADGE_ESTIMATE // 1000} KB (estimate)")
                continue
            if "picture" in ancestors and pic_index in pictures_avif:
                cands, sizes = pictures_avif[pic_index]
                url = pick(cands, slot_width(sizes, vw) * dpr)
            elif attrs.get("srcset"):
                url = pick(srcset_urls(attrs["srcset"]), slot_width(attrs.get("sizes", "100vw"), vw) * dpr)
            else:
                url = src
            files.append(local_target(page, url))
    total = external
    for f in files:
        if f is None or not f.exists():
            notes.append(f"missing {f.relative_to(ROOT) if f else f}")
            continue
        total += f.stat().st_size
    return total, notes


def check_page(page: str, parsed: Page) -> list[str]:
    errs = list(parsed.errors)
    if not parsed.doctype:
        errs.append("missing <!DOCTYPE html>")
    if parsed.stack:
        errs.append("unclosed: " + ", ".join(f"<{t}> line {l}" for t, l in parsed.stack))
    if parsed.title_count != 1:
        errs.append(f"{parsed.title_count} <title> elements")
    if parsed.headings.count(1) != 1:
        errs.append(f"{parsed.headings.count(1)} <h1> elements")
    for prev, cur in zip(parsed.headings, parsed.headings[1:]):
        if cur > prev + 1:
            errs.append(f"heading level jumps from h{prev} to h{cur}")
    html_tag = next((a for t, a, _ in parsed.tags if t == "html"), {})
    if not html_tag.get("lang"):
        errs.append("<html> has no lang")
    if not any(t == "meta" and a.get("name") == "description" for t, a, _ in parsed.tags):
        errs.append("no meta description")
    if not any(t == "link" and a.get("rel") == "canonical" for t, a, _ in parsed.tags):
        errs.append("no canonical link")
    for raw in parsed.jsonld:
        try:
            json.loads(raw)
        except json.JSONDecodeError as exc:
            errs.append(f"JSON-LD does not parse: {exc}")

    lang = LANDING.get(page)
    for tag, attrs, _ in parsed.tags:
        if tag == "img" and "alt" not in attrs:
            errs.append(f"<img src={attrs.get('src')}> has no alt")
        if attrs.get("aria-labelledby") and attrs["aria-labelledby"] not in parsed.ids:
            errs.append(f"aria-labelledby '{attrs['aria-labelledby']}' has no target")
        refs: list[str] = []
        for key in ("href", "src"):
            if key in attrs:
                refs.append(attrs[key])
        if "srcset" in attrs:
            refs += [u for u, _ in srcset_urls(attrs["srcset"])]
        if tag == "meta" and attrs.get("property", "").startswith(("og:image", "og:url")) and attrs.get("content", "").startswith("http"):
            refs.append(attrs["content"])
        if tag == "meta" and attrs.get("name") == "twitter:image":
            refs.append(attrs["content"])
        for ref in refs:
            parts = urlsplit(ref)
            if ref.startswith("#"):
                if ref[1:] not in parsed.ids:
                    errs.append(f"fragment {ref} has no target")
                continue
            if parts.scheme in {"http", "https"} and not ref.startswith(SITE):
                runtime = tag in {"img", "source", "script", "iframe"} or (tag == "link" and attrs.get("rel") in {"stylesheet", "icon", "preload", "modulepreload"})
                if runtime and parts.netloc not in RUNTIME_HOSTS:
                    errs.append(f"external runtime request to {parts.netloc} ({tag})")
                continue
            target = local_target(page, ref)
            if target is not None and not target.exists():
                errs.append(f"missing file for {tag} {ref}")
        href = attrs.get("href", "") if tag == "a" else ""
        if href.startswith("https://apps.apple.com/"):
            ct = dict(p.split("=", 1) for p in urlsplit(href).query.split("&") if "=" in p).get("ct")
            if not ct or ct != attrs.get("data-ct") or not CT_RE.match(ct):
                errs.append(f"App Store link {href} needs matching ct and data-ct (site-<lang>-<slot>)")
            elif lang and not ct.startswith(f"site-{lang}-"):
                errs.append(f"App Store link on a {lang} page uses ct={ct}")
            if "id6759880971" not in href:
                errs.append(f"App Store link {href} does not point at id6759880971")
    return errs


def hreflang_errors(parsed: dict[str, Page]) -> list[str]:
    errs = []
    expected = {"en": SITE, "de": SITE + "de/", "es": SITE + "es/", "x-default": SITE}
    for page in LANDING:
        alts = {a["hreflang"]: a["href"] for t, a, _ in parsed[page].tags
                if t == "link" and a.get("rel") == "alternate" and "hreflang" in a}
        if alts != expected:
            errs.append(f"{page}: hreflang set {alts} != {expected}")
        canon = next(a["href"] for t, a, _ in parsed[page].tags if t == "link" and a.get("rel") == "canonical")
        if canon != expected[LANDING[page]]:
            errs.append(f"{page}: canonical {canon} is not its own hreflang URL")
    return errs


def run_validator() -> str:
    for exe, args in (("vnu", ["--errors-only"]), ("html5validator", ["--root"])):
        path = shutil.which(exe)
        if not path:
            continue
        cmd = [path, *args, *(str(ROOT / p) for p in PAGES)] if exe == "vnu" else [path, "--root", str(ROOT)]
        result = subprocess.run(cmd, capture_output=True, text=True)
        out = (result.stdout + result.stderr).strip()
        return f"{exe}: {'OK' if result.returncode == 0 else 'FAILED'}\n{out}" if out else f"{exe}: OK"
    return "no vnu/html5validator installed: structural parser check only"


def main() -> int:
    failed = False
    parsed: dict[str, Page] = {}
    for page in PAGES:
        p = Page()
        p.feed((ROOT / page).read_text(encoding="utf-8"))
        p.close()
        parsed[page] = p
        errs = check_page(page, p)
        status = "ok" if not errs else f"{len(errs)} problem(s)"
        print(f"[{status}] {page}")
        for e in errs[:40]:
            print(f"    - {e}")
        if len(errs) > 40:
            print(f"    ... and {len(errs) - 40} more")
        failed |= bool(errs)

    for e in hreflang_errors(parsed):
        print(f"[hreflang] {e}")
        failed = True

    print("\nFirst load (no scrolling):")
    print(f"{'page':<16} {'390px @2x':>12} {'1440px @1x':>12}")
    for page in PAGES:
        mobile, notes_m = first_load(page, parsed[page], 390, 2)
        desktop, _ = first_load(page, parsed[page], 1440, 1)
        flag = "" if mobile < BUDGET_BYTES else "  OVER BUDGET"
        print(f"{page:<16} {mobile:>12,} {desktop:>12,}{flag}")
        for n in sorted(set(notes_m)):
            print(f"    {n}")
        failed |= mobile >= BUDGET_BYTES or any(n.startswith("missing") for n in notes_m)
    print(f"budget: < {BUDGET_BYTES:,} bytes on the phone")

    print("\n" + run_validator())
    print("\nRESULT:", "FAIL" if failed else "PASS")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

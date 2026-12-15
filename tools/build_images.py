#!/usr/bin/env python3
"""Build every derived image the site references into assets/img/.

Sources (committed): assets/art/*.jpg, assets/art/icon-1024.png, assets/screens/{us,de,es}-{1..9}.jpg
Output (committed too, so GitHub Pages serves static files with no build step):
  art06-{800,1400,2240}, art05-{800,1600}, tree-{800,1600}          .avif .webp .jpg
  {store}-hero-{300,600,900}   inner screen of store shot 1, for the CSS device frame
  {store}-{2..9}-{360,720}     store screenshots for the feature sections and the strip
  icon-{32,64,180}.png, og.jpg, og-de.jpg, og-es.jpg (1200x630)

Usage (from the repo root):  python3 tools/build_images.py
Needs Pillow >= 11.3 (built-in AVIF):  python3 -m pip install --user 'Pillow>=11.3'
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, features

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "assets" / "art"
SCREENS = ROOT / "assets" / "screens"
OUT = ROOT / "assets" / "img"

STORES = ("us", "de", "es")
BG = (26, 21, 16)        # #1a1510
GOLD = (201, 168, 76)    # #c9a84c
PARCHMENT = (245, 240, 225)

# Inner screen of the device drawn in store shot 1, measured on the 1287x2796 capture
# (bezel and drawn frame excluded). Stored as fractions so 1290-wide captures crop the same way.
HERO_CROP = (172 / 1287, 652 / 2796, 1114 / 1287, 2697 / 2796)

OG_TAGLINES = {
    "og.jpg": "Tolkien's world on iPhone and iPad",
    "og-de.jpg": "Tolkiens Welt auf iPhone und iPad",
    "og-es.jpg": "El mundo de Tolkien en iPhone y iPad",
}

SERIF_CANDIDATES = (
    "/System/Library/Fonts/Supplemental/Georgia Bold.ttf",
    "/Library/Fonts/Georgia Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    "/usr/share/fonts/dejavu/DejaVuSerif-Bold.ttf",
)
SERIF_ITALIC_CANDIDATES = (
    "/System/Library/Fonts/Supplemental/Georgia Italic.ttf",
    "/Library/Fonts/Georgia Italic.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf",
    "/usr/share/fonts/dejavu/DejaVuSerif-Italic.ttf",
)


def font(candidates: tuple[str, ...], size: int) -> ImageFont.FreeTypeFont:
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    print(f"warning: no serif font found, using Pillow's default for size {size}", file=sys.stderr)
    return ImageFont.load_default(size=size)


def resize_to_width(img: Image.Image, width: int) -> Image.Image:
    if img.width == width:
        return img.copy()
    height = round(img.height * width / img.width)
    return img.resize((width, height), Image.Resampling.LANCZOS, reducing_gap=3.0)


def save_set(img: Image.Image, stem: str, *, avif_q: int = 52, webp_q: int = 76, jpg_q: int = 78) -> None:
    img = img.convert("RGB")
    img.save(OUT / f"{stem}.avif", quality=avif_q, speed=4)
    img.save(OUT / f"{stem}.webp", quality=webp_q, method=6)
    img.save(OUT / f"{stem}.jpg", quality=jpg_q, optimize=True, progressive=True)


def build_art() -> None:
    jobs = (
        ("06-scroll-comes-alive.jpg", "art06", (800, 1400, 2240)),
        ("05-ink-becomes-world.jpg", "art05", (800, 1600)),
        ("family-tree-header.jpg", "tree", (800, 1600)),
    )
    for name, stem, widths in jobs:
        with Image.open(ART / name) as src:
            for width in widths:
                save_set(resize_to_width(src, width), f"{stem}-{width}")


def build_screens() -> None:
    for store in STORES:
        with Image.open(SCREENS / f"{store}-1.jpg") as shot:
            w, h = shot.size
            box = tuple(round(f * d) for f, d in zip(HERO_CROP, (w, h, w, h)))
            screen = shot.crop(box)
            for width in (300, 600, 900):
                save_set(resize_to_width(screen, width), f"{store}-hero-{width}")
        for slot in range(2, 10):
            with Image.open(SCREENS / f"{store}-{slot}.jpg") as shot:
                for width in (360, 720):
                    save_set(resize_to_width(shot, width), f"{store}-{slot}-{width}")


def build_icons() -> None:
    with Image.open(ART / "icon-1024.png") as icon:
        icon = icon.convert("RGB")
        for size in (32, 64, 180):
            icon.resize((size, size), Image.Resampling.LANCZOS).save(OUT / f"icon-{size}.png", optimize=True)


def rounded(img: Image.Image, radius: int) -> Image.Image:
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, img.width - 1, img.height - 1), radius=radius, fill=255)
    out = Image.new("RGBA", img.size)
    out.paste(img, (0, 0), mask)
    return out


def build_og() -> None:
    """1200x630 share card: the scroll art on the left fading into ink, icon and name on the right."""
    W, H = 1200, 630
    with Image.open(ART / "06-scroll-comes-alive.jpg") as art:
        art = art.convert("RGB")
        scaled = art.resize((round(art.width * H / art.height), H), Image.Resampling.LANCZOS)
    left = 230  # centres the scroll and its peak in a 700px window
    panel = scaled.crop((left, 0, left + 700, H))

    base = Image.new("RGB", (W, H), BG)
    base.paste(panel, (0, 0))
    fade = Image.new("L", (W, H), 0)
    draw = ImageDraw.Draw(fade)
    for x in range(480, 700):  # art fades into the ink background
        draw.line([(x, 0), (x, H)], fill=round(255 * (x - 480) / 220))
    draw.rectangle((700, 0, W, H), fill=255)
    base = Image.composite(Image.new("RGB", (W, H), BG), base, fade)

    with Image.open(ART / "icon-1024.png") as icon:
        icon = rounded(icon.convert("RGB").resize((132, 132), Image.Resampling.LANCZOS), 30)
    canvas = base.convert("RGBA")
    canvas.alpha_composite(icon, (676, 118))

    title = font(SERIF_CANDIDATES, 66)
    tagline = font(SERIF_ITALIC_CANDIDATES, 27)  # the Spanish line is the longest; keeps a margin at 1200px
    d = ImageDraw.Draw(canvas)
    d.text((676, 290), "Middle-earth", font=title, fill=PARCHMENT)
    d.text((676, 366), "Explorer", font=title, fill=PARCHMENT)
    d.line([(678, 466), (760, 466)], fill=GOLD, width=2)
    rgb = canvas.convert("RGB")
    for name, text in OG_TAGLINES.items():
        card = rgb.copy()
        ImageDraw.Draw(card).text((676, 490), text, font=tagline, fill=GOLD)
        card.save(OUT / name, quality=84, optimize=True, progressive=True)


def main() -> int:
    if not features.check("avif"):
        print("error: this Pillow cannot write AVIF. Install Pillow >= 11.3: python3 -m pip install --user 'Pillow>=11.3'",
              file=sys.stderr)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    build_art()
    build_screens()
    build_icons()
    build_og()
    total = sum(p.stat().st_size for p in OUT.iterdir() if p.is_file())
    print(f"wrote {sum(1 for _ in OUT.iterdir())} files to {OUT.relative_to(ROOT)} ({total / 1024:.0f} KiB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())

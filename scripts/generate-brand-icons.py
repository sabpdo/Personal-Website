#!/usr/bin/env python3
"""Regenerate the Sabrina Do brand icons.

One mark everywhere: a cream lowercase-style "s" with a small apricot
period dot on a deep-green squircle (see components/BrandMark.tsx for
the same geometry as inline SVG). PNGs are embedded as base64 text in
lib/brand-*.ts because GitHub snapshot pushes cannot carry binaries;
each icon route imports only its own asset.

Requires Pillow. Run from the repo root:
    python3 scripts/generate-brand-icons.py
"""
import base64
import io
import os

from PIL import Image, ImageDraw, ImageFont

GREEN = (29, 58, 38)
CREAM = (250, 246, 236)
APRICOT = (217, 160, 91)
INK_SOFT = (90, 100, 85)

# The "s" as cubic segments on a 64x64 grid (mirrors BrandMark.tsx).
SEGMENTS = [
    ((42, 21), (38.5, 14.5), (30, 12), (24.5, 15)),
    ((24.5, 15), (18.5, 18), (18, 25.5), (22, 29.5)),
    ((22, 29.5), (26, 33.5), (39, 34), (43, 38.5)),
    ((43, 38.5), (47, 43), (44, 50.5), (36.5, 52.5)),
    ((36.5, 52.5), (29.5, 54.5), (22, 51.5), (20, 45)),
]
STROKE = 6.9
DOT = (48, 51, 3.3)  # x, y, radius on the 64 grid


def _cubic(p0, p1, p2, p3, n=160):
    return [
        (
            (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0]
            + 3 * (1 - t) * t * t * p2[0] + t ** 3 * p3[0],
            (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1]
            + 3 * (1 - t) * t * t * p2[1] + t ** 3 * p3[1],
        )
        for t in (i / n for i in range(n + 1))
    ]


def draw_mark(size, rounded=True, scale=1.0):
    """The mark at `size` px. rounded=False is full-bleed (Apple/maskable,
    where the OS applies its own mask); scale < 1 keeps the glyph inside
    the maskable safe zone."""
    ss = 4
    s = size * ss
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=s * 0.23, fill=GREEN + (255,))
    else:
        d.rectangle([0, 0, s, s], fill=GREEN + (255,))

    def m(x, y):
        return ((32 + (x - 32) * scale) / 64 * s, (32 + (y - 32) * scale) / 64 * s)

    width = STROKE * scale / 64 * s
    for segment in SEGMENTS:
        for x, y in _cubic(*segment):
            px, py = m(x, y)
            r = width / 2
            d.ellipse([px - r, py - r, px + r, py + r], fill=CREAM + (255,))
    dx, dy = m(DOT[0], DOT[1])
    r = DOT[2] * scale / 64 * s
    d.ellipse([dx - r, dy - r, dx + r, dy + r], fill=APRICOT + (255,))
    return img.resize((size, size), Image.LANCZOS)


def draw_og():
    """1200x630 link preview: cream ground, the icon tile, name and intro."""
    img = Image.new("RGB", (1200, 630), CREAM)
    d = ImageDraw.Draw(img)
    tile = draw_mark(300)
    img.paste(tile, (110, 165), tile)
    serif = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 96)
    sans = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 35)
    d.text((480, 205), "Sabrina Do", font=serif, fill=GREEN)
    d.text((484, 340), "Software engineer at Instagram (Meta)", font=sans, fill=INK_SOFT)
    d.text((484, 392), "in New York. Grew up in SoCal, studied", font=sans, fill=INK_SOFT)
    d.text((484, 444), "computer science at MIT.", font=sans, fill=INK_SOFT)
    return img


ASSETS = [
    # (lib file, export name, image)
    ("brand-favicon.ts", "FAVICON_32_PNG_BASE64", lambda: draw_mark(32)),
    ("brand-apple-icon.ts", "APPLE_ICON_PNG_BASE64",
     lambda: draw_mark(180, rounded=False, scale=0.96)),
    ("brand-icon-192.ts", "ICON_192_PNG_BASE64", lambda: draw_mark(192)),
    ("brand-icon-512.ts", "ICON_512_PNG_BASE64", lambda: draw_mark(512)),
    ("brand-maskable-192.ts", "MASKABLE_192_PNG_BASE64",
     lambda: draw_mark(192, rounded=False, scale=0.78)),
    ("brand-maskable-512.ts", "MASKABLE_512_PNG_BASE64",
     lambda: draw_mark(512, rounded=False, scale=0.78)),
    ("brand-og.ts", "OG_IMAGE_PNG_BASE64", draw_og),
]


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for filename, export, make in ASSETS:
        buf = io.BytesIO()
        make().save(buf, "PNG", optimize=True)
        encoded = base64.b64encode(buf.getvalue()).decode()
        lines = [encoded[i:i + 100] for i in range(0, len(encoded), 100)]
        body = ",\n".join(f'  "{line}"' for line in lines)
        text = (
            "// Brand asset, embedded as text: GitHub snapshot pushes cannot\n"
            "// carry binary files. Regenerate with\n"
            "// scripts/generate-brand-icons.py; do not edit by hand.\n\n"
            f"export const {export} = [\n{body},\n].join(\"\");\n"
        )
        path = os.path.join(root, "lib", filename)
        with open(path, "w") as fh:
            fh.write(text)
        print(f"{filename}: {len(buf.getvalue())} png bytes")


if __name__ == "__main__":
    main()

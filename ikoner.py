#!/usr/bin/env python3
"""Skapar Cellkollens ikoner (favicon + manifest) utan tredjepartsbilder.
En cell: mörkblå ruta, ljus cell med en kärna och en grön kloroplast."""
import os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HERE, "public")
ACCENT = (31, 111, 178)
PAPPER = (251, 247, 239)
GULD = (242, 176, 30)
GRON = (62, 142, 90)
LILA = (110, 86, 160)


def rita(storlek, maskbar=False):
    S = storlek
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pad = int(S * 0.02)
    d.rounded_rectangle([pad, pad, S - pad, S - pad], radius=int(S * 0.22), fill=ACCENT)
    # cellen
    ins = int(S * (0.28 if maskbar else 0.24))
    lw = max(2, int(S * 0.05))
    d.ellipse([ins, ins, S - ins, S - ins], outline=PAPPER, width=lw)
    # cellkärna
    r = int(S * 0.14)
    d.ellipse([S // 2 - r, S // 2 - r, S // 2 + r, S // 2 + r], fill=LILA)
    # kloroplast
    kr = int(S * 0.075)
    for cx, cy in [(S // 2 - int(S * 0.22), S // 2 + int(S * 0.20)),
                   (S // 2 + int(S * 0.24), S // 2 - int(S * 0.18))]:
        d.ellipse([cx - kr, cy - kr // 2, cx + kr, cy + kr // 2], fill=GRON)
    return img


def main():
    for namn, s, mask in [("favicon-48.png", 48, False), ("apple-touch-icon.png", 180, False),
                          ("icon-192.png", 192, False), ("icon-512.png", 512, False),
                          ("icon-maskable-192.png", 192, True), ("icon-maskable-512.png", 512, True)]:
        rita(s, mask).convert("RGB").save(os.path.join(UT, namn))
        print("skrev", namn)
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#1F6FB2"/>
  <ellipse cx="32" cy="32" rx="20" ry="19" fill="none" stroke="#FBF7EF" stroke-width="3.4"/>
  <circle cx="32" cy="32" r="9" fill="#6E56A0"/>
  <ellipse cx="20" cy="41" rx="5" ry="3" fill="#3E8E5A"/>
  <ellipse cx="44" cy="23" rx="5" ry="3" fill="#3E8E5A"/>
</svg>
"""
    open(os.path.join(UT, "favicon.svg"), "w", encoding="utf-8").write(svg)
    print("skrev favicon.svg")


main()

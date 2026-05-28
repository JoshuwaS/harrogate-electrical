#!/usr/bin/env python3
"""
Remove neutral grey halo pixels from the logo PNG and remap dark grey
anti-aliasing to pure black so it composites cleanly on any solid section colour.

Requires: pip install Pillow

Example:
  python3 scripts/clean-logo-png.py public/logo-from-designer.png public/LogoWithBoxTransparent.png
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image


def clean_logo(path_in: Path, path_out: Path, chroma_threshold: int = 32) -> None:
    im = Image.open(path_in).convert("RGBA")
    px = im.load()
    w, h = im.size

    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue

            # Drop negligible-alpha garbage (e.g. white @ alpha 1)
            if a < 8:
                px[x, y] = (0, 0, 0, 0)
                continue

            mx = max(r, g, b)
            mn = min(r, g, b)
            chroma = mx - mn
            mean = (r + g + b) / 3

            # Near-white fringe with almost no opacity
            if mean > 248 and a < 45:
                px[x, y] = (0, 0, 0, 0)
                continue

            # Cyan bolt and any saturated colour: leave unchanged
            if chroma >= chroma_threshold:
                continue

            # Neutral tones only from here
            if mean > 92:
                px[x, y] = (0, 0, 0, 0)
            else:
                px[x, y] = (0, 0, 0, a)

    path_out.parent.mkdir(parents=True, exist_ok=True)
    im.save(path_out, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "input",
        type=Path,
        help="Source PNG (from designer export)",
    )
    parser.add_argument(
        "output",
        type=Path,
        help="Where to write the cleaned PNG",
    )
    args = parser.parse_args()
    clean_logo(args.input, args.output)


if __name__ == "__main__":
    main()

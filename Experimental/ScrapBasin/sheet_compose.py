"""====================================================================================================================================
                                                     SHEET_COMPOSE.PY
====================================================================================================================================
🧩 Contact-sheet composer for the Scrap Basin batches.

Reads the rendered plates through Blender's image pipeline (which handles the PNG filters) and lays
them out in a grid, then writes one sheet with the same writer the texel forge uses.

Usage
    python sheet_compose.py --rows 2 --columns 3 --out sheet.png a.png b.png c.png d.png e.png f.png
    python sheet_compose.py --labels render_manifest.json --out sheet.png
"""

from __future__ import annotations

import argparse
import json
import os
import sys

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import texel_synthesis


def load(path: str) -> np.ndarray:
    image = bpy.data.images.load(path)
    width, height = image.size
    pixels = np.array(image.pixels[:], dtype=np.float32).reshape(height, width, 4)
    bpy.data.images.remove(image)
    return pixels[::-1, :, :3]


def main() -> None:
    parser = argparse.ArgumentParser(description="Compose a contact sheet from rendered plates.")
    parser.add_argument("images", nargs="*")
    parser.add_argument("--rows", type=int, default=0)
    parser.add_argument("--columns", type=int, default=0)
    parser.add_argument("--out", required=True)
    parser.add_argument("--gap", type=int, default=8)
    parser.add_argument("--scale", type=float, default=1.0)
    parser.add_argument("--fit", type=int, default=0,
                        help="Resample every plate to this pixel height before laying out.")
    arguments = parser.parse_args()

    plates = [load(path) for path in arguments.images]
    if arguments.fit:
        # 📝 Mixed sources (an older batch full-frame beside a new 1152 plate) need a common height
        # before they can share a grid; nearest sampling is enough for an evidence sheet.
        fitted = []
        for plate in plates:
            rows = np.linspace(0, plate.shape[0] - 1, arguments.fit).astype(int)
            columns = max(1, int(round(plate.shape[1] * arguments.fit / plate.shape[0])))
            columns = np.linspace(0, plate.shape[1] - 1, columns).astype(int)
            fitted.append(plate[np.ix_(rows, columns)])
        plates = fitted
    if not plates:
        raise SystemExit("no images")
    height = max(plate.shape[0] for plate in plates)
    width = max(plate.shape[1] for plate in plates)
    columns = arguments.columns or len(plates)
    rows = arguments.rows or (len(plates) + columns - 1) // columns
    gap = arguments.gap
    sheet = np.full((rows * height + (rows + 1) * gap, columns * width + (columns + 1) * gap, 3),
                    0.02, dtype=np.float32)
    for index, plate in enumerate(plates):
        row, column = divmod(index, columns)
        top = gap + row * (height + gap)
        left = gap + column * (width + gap)
        sheet[top:top + plate.shape[0], left:left + plate.shape[1]] = plate
    if arguments.scale != 1.0:
        step = max(1, int(round(1.0 / arguments.scale)))
        sheet = sheet[::step, ::step]
    texel_synthesis.write_png(arguments.out, sheet)
    print(json.dumps({"sheet": arguments.out, "size": list(sheet.shape[:2]), "plates": len(plates)}))


if __name__ == "__main__":
    main()

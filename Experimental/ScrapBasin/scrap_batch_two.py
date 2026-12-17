"""====================================================================================================================================
                                                    SCRAP_BATCH_TWO.PY
====================================================================================================================================
🧩 Entry point for the second Scrap Basin batch: build, light, save and render the enclosures.

Usage
    python scrap_batch_two.py --mode gatehouse --preview
    python scrap_batch_two.py --mode all --samples 72 --width 1280 --height 720
    python scrap_batch_two.py --mode lineup --blend

Modes
    gatehouse  two-storey container gate with a passage and marquee
    tower      four stacked containers on braced legs with neon signage
    stilt      timber-stilt dwelling with a tarp roof and laundry
    yard       walled yard under stretched sheeting with a fire drum
    workshop   container workshop on a frame with an external stair
    market     three trading bays under a lapped canopy
    lineup     all six in one row, for the comparison sheet
"""

from __future__ import annotations

import argparse
import json
import math
import os
import sys
import time

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import scrap_enclosures
import scrap_kit as kit
import scrap_ledger
import scrap_render

# Camera framing per enclosure: target, distance, azimuth (degrees), elevation, focal length.
FRAMING = {
    "gatehouse": ((-0.4, -1.0, 4.2), 31.0, 104.0, 8.0, 42.0),
    "tower": ((0.0, 0.0, 7.4), 33.0, 118.0, 7.0, 38.0),
    "stilt": ((-0.2, 0.30, 2.30), 11.5, 116.0, 14.0, 30.0),
    "yard": ((-0.9, -0.6, 1.7), 14.0, 114.0, 16.0, 30.0),
    "workshop": ((0.0, 0.0, 3.5), 17.0, 112.0, 9.0, 32.0),
    "market": ((0.0, -0.3, 1.8), 13.0, 102.0, 9.0, 28.0),
}

# 📝 The key light is placed relative to each camera (see FRAMING); a fixed per-mode bearing kept
# drifting onto the wrong side whenever a framing changed.
SUN_OFFSET = 206.0

SUN = {
    # 📝 place_sun's azimuth is the bearing the light comes *from*, which sits about 180 degrees off
    # the camera bearing: sun = camera + 180 to light the faces the lens sees.
    "gatehouse": (SUN_OFFSET, 30.0),
    "tower": (146.0, 24.0),
    "stilt": (SUN_OFFSET, 22.0),
    "yard": (SUN_OFFSET, 30.0),
    "workshop": (SUN_OFFSET, 30.0),
    "market": (SUN_OFFSET, 29.0),
}

SKYLINE = [
    (-58.0, -74.0, 6.0, 14.0), (-20.0, -86.0, 7.5, 16.0), (24.0, -80.0, 5.5, 13.0),
    (62.0, -66.0, 6.5, 12.0),
]


def reset() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def backdrop(ledger) -> None:
    """Ground, a distant junk horizon, and the rubble that ties the buildings down."""
    ops = scrap_ledger.operators()
    kit.ground_plane(None, ledger["ground"], size=120.0, segments=90)
    rng = __import__("random").Random(9)
    # 📝 No skyline blocks: from a ground camera they read as grey slabs on the horizon, and the
    # buildings stand better against open desert haze.
    _ = (SKYLINE, ops)
    _ = rng


# 📝 Two modes are authored with their porch/yard opening on -Y; the camera rig works in +Y
# bearings, so the whole root is turned rather than rebuilding each plan.
FLIP_MODES = {"stilt": math.pi, "yard": math.pi}


def build_mode(mode: str):
    builder = scrap_enclosures.BUILDERS[mode]
    root = builder()
    if mode in FLIP_MODES:
        root.rotation_euler = (0.0, 0.0, FLIP_MODES[mode])
    return root


def compose_lineup() -> bpy.types.Object:
    """Place all six enclosures in a row so one frame shows the whole language."""
    spacing = {"gatehouse": 0.0, "tower": 20.0, "stilt": 36.0, "yard": 50.0, "workshop": 66.0,
               "market": 82.0}
    root = kit.empty("Lineup")
    for name, offset in spacing.items():
        building = scrap_enclosures.BUILDERS[name]()
        building.location.x = offset - 40.0
    return root


def main() -> None:
    parser = argparse.ArgumentParser(description="Build and render the Scrap Basin second batch.")
    parser.add_argument("--mode", default="gatehouse")
    parser.add_argument("--samples", type=int, default=64)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=720)
    parser.add_argument("--preview", action="store_true", help="Quarter-res, low sample, fast check.")
    parser.add_argument("--blend", action="store_true", help="Write the .blend beside the render.")
    parser.add_argument("--out", default=os.path.join(HERE, "renders"))
    parser.add_argument("--mist", type=float, default=0.45, help="Depth haze weight, 0 disables.")
    arguments = parser.parse_args()

    width, height, samples = arguments.width, arguments.height, arguments.samples
    if arguments.preview:
        # Quick shape/material check: keep the requested framing, drop the sampling cost.
        samples = min(samples, 28)
    os.makedirs(arguments.out, exist_ok=True)

    reset()
    ledger = scrap_ledger.build_ledger()
    backdrop(ledger)
    if arguments.mode == "lineup":
        compose_lineup()
        target, distance, azimuth, elevation, focal = ((2.0, 0.0, 6.5), 108.0, 100.0, 7.0, 46.0)
        azimuth_sun, elevation_sun = 126.0, 14.0
    elif arguments.mode == "all":
        results = {}
        for mode in scrap_enclosures.BUILDERS:
            arguments.mode = mode
            results[mode] = run_one(mode, ledger, arguments, width, height, samples)
        print(json.dumps(results, indent=2))
        return
    else:
        root = build_mode(arguments.mode)
        target, distance, azimuth, elevation, focal = FRAMING[arguments.mode]
        azimuth_sun, elevation_sun = SUN[arguments.mode]
        _ = root

    scene = bpy.context.scene
    scrap_render.configure(scene, samples=samples, width=width, height=height)
    scrap_render.place_sun(scene, azimuth=azimuth_sun, elevation=elevation_sun)
    scrap_render.place_camera(scene, Vector(target), distance, azimuth, elevation, focal=focal)
    scrap_render.compose(scene, bloom=0.42, vignette=0.30, mist=arguments.mist)

    stats = tally()
    path = os.path.join(arguments.out, f"shack_b2_{arguments.mode}.png")
    if arguments.mode == "lineup":
        path = os.path.join(arguments.out, "shack_b2_lineup.png")
    started = time.time()
    if not arguments.preview:
        scrap_render.render_to(path)
    else:
        bpy.context.scene.render.filepath = path.replace(".png", "_preview.png")
        scrap_render.render_to(bpy.context.scene.render.filepath)
        path = bpy.context.scene.render.filepath
    elapsed = time.time() - started
    stats.update({"mode": arguments.mode, "render": os.path.basename(path),
                  "width": width, "height": height, "samples": samples,
                  "seconds": round(elapsed, 1)})
    if arguments.blend:
        blend_path = os.path.join(HERE, f"shack_b2_{arguments.mode}.blend")
        bpy.ops.wm.save_as_mainfile(filepath=blend_path)
        stats["blend"] = os.path.basename(blend_path)
    print(json.dumps(stats, indent=2))
    write_stats(stats)


def run_one(mode: str, ledger, arguments, width: int, height: int, samples: int) -> dict:
    reset()
    ledger = scrap_ledger.build_ledger()
    backdrop(ledger)
    build_mode(mode)
    scene = bpy.context.scene
    target, distance, azimuth, elevation, focal = FRAMING[mode]
    _, elevation_sun = SUN[mode]
    azimuth_sun = azimuth + SUN_OFFSET
    scrap_render.configure(scene, samples=samples, width=width, height=height)
    scrap_render.place_sun(scene, azimuth=azimuth_sun, elevation=elevation_sun)
    scrap_render.place_camera(scene, Vector(target), distance, azimuth, elevation, focal=focal)
    scrap_render.compose(scene, bloom=0.42, vignette=0.30, mist=arguments.mist)
    path = os.path.join(arguments.out, f"shack_b2_{mode}.png")
    started = time.time()
    scrap_render.render_to(path)
    stats = tally()
    stats.update({"mode": mode, "render": os.path.basename(path), "width": width,
                  "height": height, "samples": samples,
                  "seconds": round(time.time() - started, 1)})
    if arguments.blend:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, f"shack_b2_{mode}.blend"))
    return stats


def tally() -> dict:
    objects = [obj for obj in bpy.data.objects if obj.type == "MESH"]
    vertices = sum(len(obj.data.vertices) for obj in objects)
    faces = sum(len(obj.data.polygons) for obj in objects)
    lights = len([obj for obj in bpy.data.objects if obj.type == "LIGHT"])
    return {"objects": len(objects), "verts": vertices, "faces": faces,
            "materials": len(bpy.data.materials), "lights": lights}


def write_stats(stats: dict) -> None:
    path = os.path.join(HERE, "stats_b2.json")
    existing = {}
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as handle:
            existing = json.load(handle)
    existing[stats["mode"]] = stats
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(existing, handle, indent=2, sort_keys=True)


if __name__ == "__main__":
    main()

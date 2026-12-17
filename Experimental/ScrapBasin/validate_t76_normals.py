"""Scrap Basin T76 geometry audit — sheet normals + cantilever supports.

Builds FullCorrugated_T76, LShapeCleanValley_T76 and CantileverTwoStorey_T76
in Blender (no render) and verifies:

1. Every closed mesh has POSITIVE signed volume.  For a consistently wound
   solid that is exactly the test for outward-facing normals: an inside-out
   sheet shell (front skin winding towards the building interior) has
   negative signed volume.  This catches the regression the previous T76
   fix introduced on horizontal sheets (they already wound +Y and the
   unconditional reverse flipped them inward again).

2. The four cantilever front supports are plumb: bottom-face and top-face
   vertex centroids share the same (x, y), the bottom sits at grade (z=0)
   and the top reaches the upper-floor sill (z0 + h1 = 2.82).  A diagonal
   knee brace fails the centroid test by ~1 m.

Usage (headless bpy, X11 stub libs on Linux):
  LD_LIBRARY_PATH=/tmp/xlibs python3 validate_t76_normals.py
Writes VALIDATION_t76.json beside this file; exit code 1 on any failure.
"""

from __future__ import annotations

import json
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import shack_t74 as t74  # noqa: E402
import shack_variants_t76 as t76  # noqa: E402

CANTILEVER_POST_XS = (-2.25, -0.75, 0.75, 2.25)
CANTILEVER_POST_Y = 2.56
CANTILEVER_SILL_Z = 0.14 + 2.68  # z0 + h1 in build_cantilever_two_storey


def signed_volume(obj: bpy.types.Object) -> float:
    """Signed volume of a closed mesh in local space (outward winding => > 0)."""
    mesh = obj.data
    mesh.calc_loop_triangles()
    verts = [v.co.copy() for v in mesh.vertices]
    vol = 0.0
    for tri in mesh.loop_triangles:
        a, b, c = (verts[i] for i in tri.vertices)
        vol += a.dot(b.cross(c)) / 6.0
    return vol


def audit_variant(label: str, build_fn) -> dict:
    t76._reset_t76_scene_caches()
    t74._setup_scene(samples=1, res_x=64, res_y=64)
    build_fn()
    audited, negative = [], []
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        vol = signed_volume(obj)
        entry = {"object": obj.name, "signed_volume_m3": round(vol, 6)}
        audited.append(entry)
        if vol <= 0.0:
            negative.append(entry)
    mem = bpy.context.view_layer
    mem.update()
    print(f"[audit] {label}: {len(audited)} meshes, {len(negative)} inverted")
    for entry in negative:
        print(f"[audit]   INVERTED {entry['object']} vol={entry['signed_volume_m3']}")
    return {
        "variant": label,
        "meshes_audited": len(audited),
        "inverted_meshes": negative,
        "min_signed_volume_m3": min((e["signed_volume_m3"] for e in audited), default=0.0),
    }


def audit_cantilever_posts() -> dict:
    """Plumb check on the four front supports of CantileverTwoStorey_T76."""
    t76._reset_t76_scene_caches()
    t74._setup_scene(samples=1, res_x=64, res_y=64)
    t76.build_cantilever_two_storey()
    bpy.context.view_layer.update()
    frame = next(o for o in bpy.data.objects if o.name.endswith("_FrameSupports"))
    root = frame.parent
    to_root = root.matrix_world.inverted() @ frame.matrix_world
    pts = [to_root @ v.co for v in frame.data.vertices]
    posts = []
    failures = []
    for kx in CANTILEVER_POST_XS:
        near = [p for p in pts if abs(p.x - kx) < 0.12 and abs(p.y - CANTILEVER_POST_Y) < 0.13]
        bottom = [p for p in near if p.z < 0.05]
        top = [p for p in near if p.z > CANTILEVER_SILL_Z - 0.03]
        if not bottom or not top:
            failures.append(f"post x={kx}: missing bottom/top verts ({len(bottom)}/{len(top)})")
            continue
        bc = sum(bottom, Vector()) / len(bottom)
        tc = sum(top, Vector()) / len(top)
        drift = math.hypot(tc.x - bc.x, tc.y - bc.y)
        rec = {
            "x": kx,
            "y": CANTILEVER_POST_Y,
            "bottom_centroid_xy": [round(bc.x, 4), round(bc.y, 4)],
            "top_centroid_xy": [round(tc.x, 4), round(tc.y, 4)],
            "plumb_drift_m": round(drift, 4),
            "min_z": round(min(p.z for p in near), 4),
            "max_z": round(max(p.z for p in near), 4),
        }
        posts.append(rec)
        if drift > 0.02:
            failures.append(f"post x={kx}: not plumb, drift {drift:.3f} m")
        if rec["min_z"] > 0.02:
            failures.append(f"post x={kx}: does not reach grade (min_z={rec['min_z']})")
        if rec["max_z"] < CANTILEVER_SILL_Z - 0.02:
            failures.append(f"post x={kx}: does not reach upper sill (max_z={rec['max_z']})")
    print(f"[audit] cantilever posts: {len(posts)} checked, {len(failures)} failures")
    for f in failures:
        print(f"[audit]   FAIL {f}")
    return {"posts": posts, "failures": failures, "sill_z": CANTILEVER_SILL_Z}


def main() -> int:
    results = {
        "blender": bpy.app.version_string,
        "variants": [
            audit_variant("FullCorrugated_T76", t76.build_full_corrugated_shack),
            audit_variant("LShapeCleanValley_T76", t76.build_lshape_clean_valley),
            audit_variant("CantileverTwoStorey_T76 (meshes)", t76.build_cantilever_two_storey),
        ],
        "cantilever_posts": audit_cantilever_posts(),
    }
    inverted = [v for v in results["variants"] if v["inverted_meshes"]]
    ok = not inverted and not results["cantilever_posts"]["failures"]
    results["ok"] = ok
    out = os.path.join(HERE, "VALIDATION_t76.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)
    print(f"[audit] wrote {out} ok={ok}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())

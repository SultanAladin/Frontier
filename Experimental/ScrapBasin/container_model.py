"""Convert a scanned shipping-container model into a Scrap Basin shack house.

The proper container scans (Megascans `industrial_construction_container_shipping_*`
GLB files) live on Drive, not in the repository, so this module takes a local path.
Doors and windows are real boolean cuts: a cutter solid is subtracted from the joined
hull, then steel jambs plus a leaf or a barred window are fitted into each opening so
the cut reads as converted hardware rather than a hole.

Usage (Blender, or the bpy module used by the checks):

    T76_CONTAINER_GLB=/path/container_red.glb SHACK_T76_MODE=containerasset \
        python Experimental/ScrapBasin/shack_variants_t76.py

The hull keeps the scan's own baked material when the model ships with textures; when
it has none, the T76 vibrant palette material is substituted so the shack still matches
the rest of the set.
"""

from __future__ import annotations

import math
import random

import bmesh
import bpy
from mathutils import Vector

import shack_t74 as t74
import shack_variants_t75 as t75

# ------------------------------------------------------------------------------
# IMPORT
# ------------------------------------------------------------------------------

FACE_YAW = {"+y": 0.0, "-y": math.pi, "+x": -math.pi * 0.5, "-x": math.pi * 0.5}
FACE_NORMAL = {"+y": (0.0, 1.0), "-y": (0.0, -1.0), "+x": (1.0, 0.0), "-x": (-1.0, 0.0)}


def _world_bounds(obj) -> tuple[Vector, Vector]:
    corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    lo = Vector((min(c.x for c in corners), min(c.y for c in corners), min(c.z for c in corners)))
    hi = Vector((max(c.x for c in corners), max(c.y for c in corners), max(c.z for c in corners)))
    return lo, hi


def import_container_hull(path: str, target: tuple[float, float, float] = (6.06, 2.44, 2.59)):
    """Import a GLB/FBX container, join it, and fit it to a real 20 ft ISO envelope.

    The returned hull is centred on X/Y with its underside on Z = 0, so the shack
    helpers can treat it exactly like the procedural container body.
    """
    before = set(bpy.data.objects)
    suffix = path.lower().rsplit(".", 1)[-1]
    if suffix in ("glb", "gltf"):
        bpy.ops.import_scene.gltf(filepath=path)
    elif suffix == "fbx":
        bpy.ops.import_scene.fbx(filepath=path)
    else:
        raise ValueError(f"Unsupported container model: {path}")

    imported = [ob for ob in bpy.data.objects if ob not in before and ob.type == "MESH"]
    if not imported:
        raise RuntimeError(f"No mesh geometry found in {path}")
    for ob in bpy.data.objects:
        ob.select_set(False)
    for ob in imported:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = imported[0]
    if len(imported) > 1:
        bpy.ops.object.join()
    hull = bpy.context.view_layer.objects.active
    hull.select_set(True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    lo, hi = _world_bounds(hull)
    size = hi - lo
    hull.scale = Vector((target[0] / max(size.x, 1e-6),
                         target[1] / max(size.y, 1e-6),
                         target[2] / max(size.z, 1e-6)))
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    lo, hi = _world_bounds(hull)
    centre = (lo + hi) * 0.5
    hull.location = Vector((-centre.x, -centre.y, -lo.z))
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    return hull


# ------------------------------------------------------------------------------
# BOOLEAN OPENINGS
# ------------------------------------------------------------------------------


def _cutter_mesh(name: str, size: Vector):
    """Axis-aligned box mesh used as the boolean cutter."""
    hx, hy, hz = size.x * 0.5, size.y * 0.5, size.z * 0.5
    verts = [(-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
             (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz)]
    faces = [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    return mesh


def opening_centre(hull, opening: dict) -> Vector:
    """World-space centre of the cutter for one opening."""
    face = opening.get("face", "+y")
    lo, hi = _world_bounds(hull)
    if face in ("+y", "-y"):
        wall = hi.y if face == "+y" else lo.y
        sign = 1.0 if face == "+y" else -1.0
        return Vector((opening["u"], wall + sign * 0.30, opening["z"] + opening["h"] * 0.5))
    wall = hi.x if face == "+x" else lo.x
    sign = 1.0 if face == "+x" else -1.0
    return Vector((wall + sign * 0.30, opening["u"], opening["z"] + opening["h"] * 0.5))


def cut_openings(hull, openings: list[dict], cutter_depth: float = 0.60) -> int:
    """Subtract every door/window solid from the hull and apply the modifier.

    Each opening is a dict: {"u", "z", "w", "h", "face", "style"} where `u` runs along
    the wall, `z` is the sill height, `face` is one of "+y", "-y", "+x", "-x".
    """
    for index, opening in enumerate(openings):
        face = opening.get("face", "+y")
        centre = opening_centre(hull, opening)
        size = Vector((opening["w"], cutter_depth, opening["h"])) if face in ("+y", "-y") \
            else Vector((cutter_depth, opening["w"], opening["h"]))
        mesh = _cutter_mesh(f"T76_Cutter_{index}", size)
        cutter = bpy.data.objects.new(f"T76_Cutter_{index}", mesh)
        cutter.location = centre
        bpy.context.scene.collection.objects.link(cutter)

        modifier = hull.modifiers.new(name=f"T76_Boolean_{index}", type="BOOLEAN")
        modifier.operation = "DIFFERENCE"
        modifier.solver = "EXACT"
        modifier.object = cutter
        for ob in bpy.data.objects:
            ob.select_set(False)
        hull.select_set(True)
        bpy.context.view_layer.objects.active = hull
        bpy.ops.object.modifier_apply(modifier=modifier.name)
        bpy.data.objects.remove(cutter, do_unlink=True)
        bpy.data.meshes.remove(mesh, do_unlink=True)
    return len(openings)


def _opening_origin(hull, opening: dict) -> tuple[Vector, float]:
    """Wall-plane origin (door sill level) plus yaw for an opening."""
    face = opening.get("face", "+y")
    lo, hi = _world_bounds(hull)
    yaw = FACE_YAW[face]
    if face in ("+y", "-y"):
        wall = hi.y if face == "+y" else lo.y
        return Vector((opening["u"], wall, opening["z"])), yaw
    wall = hi.x if face == "+x" else lo.x
    return Vector((wall, opening["u"], opening["z"])), yaw


def fit_opening_hardware(name: str, coll, root, hull, openings: list[dict],
                         frame_mat, leaf_mat, rng: random.Random | None = None) -> None:
    """Steel jambs plus a ribbed leaf or barred window in every opening."""
    rng = rng or random.Random(5)
    for index, opening in enumerate(openings):
        origin, yaw = _opening_origin(hull, opening)
        width, height = opening["w"], opening["h"]
        if opening.get("style") == "door":
            _steel_door(f"{name}_Door_{index}", coll, root, origin, yaw, width, height,
                        frame_mat, leaf_mat)
        else:
            t74._build_shack_window(f"{name}_Win_{index}", coll, root,
                                    origin + Vector((0.0, 0.0, height * 0.5)), yaw,
                                    width, height, "barred_glass", rng)


def _steel_door(name, coll, root, origin: Vector, yaw: float, width: float, height: float,
                frame_mat, leaf_mat) -> None:
    """Channel jambs, ribbed steel leaf and a lever handle for a cut opening."""
    bm_frame = bmesh.new()
    bm_leaf = bmesh.new()
    t74._box(bm_frame, (0.07, 0.13, height + 0.07), (-width * 0.5, 0.0, height * 0.5))
    t74._box(bm_frame, (0.07, 0.13, height + 0.07), (width * 0.5, 0.0, height * 0.5))
    t74._box(bm_frame, (width + 0.14, 0.14, 0.07), (0.0, 0.0, height + 0.02))
    t74._box(bm_leaf, (width - 0.03, 0.05, height - 0.02), (0.0, 0.01, height * 0.5), bevel=0.006)
    t74._box(bm_leaf, (0.14, 0.06, 0.035), (width * 0.32, 0.045, height * 0.52))
    t75._finish_local(f"{name}_Frame", bm_frame, frame_mat, root, loc=origin, rot=(0, 0, yaw))
    t75._finish_local(f"{name}_Leaf", bm_leaf, leaf_mat, root, loc=origin, rot=(0, 0, yaw))


# ------------------------------------------------------------------------------
# SHACK AROUND THE SCAN
# ------------------------------------------------------------------------------


def build_container_asset_shack(name: str = "ContainerAsset_T76", glb_path: str = "",
                                loc=(0, 0, 0), rot_z: float = 0.0,
                                color_key: str = "T76_TangerineRust", seed: int = 902):
    """Shack house built around an imported container scan.

    The hull is fitted to 20 ft, cut for a side door and two windows, then gets the same
    treatment as the procedural container shack: steel steps, rooftop deck and tarp,
    plus a timber lean-to annex on the +X end.
    """
    import shack_variants_t76 as t76  # imported late: t76 imports this module for its mode

    if not glb_path:
        raise ValueError("build_container_asset_shack needs a container model path")
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)

    hull = import_container_hull(glb_path)
    hull.name = f"{name}_Hull"
    hull.parent = root
    if len(hull.data.materials) == 0:
        hull.data.materials.append(t76.get_mat(color_key))

    openings = [
        {"u": 1.62, "z": 0.10, "w": 0.95, "h": 2.02, "face": "+y", "style": "door"},
        {"u": -1.25, "z": 0.98, "w": 1.28, "h": 0.88, "face": "+y", "style": "window"},
        {"u": -1.05, "z": 1.05, "w": 1.08, "h": 0.80, "face": "-y", "style": "window"},
    ]
    cut_openings(hull, openings)
    fit_opening_hardware(f"{name}_Hw", coll, root, hull, openings,
                         t76.get_mat("T74_CorTen_Char"), t76.get_mat("T74_GalvBleach"), rng)

    # Steel steps below the cut side door
    bm_steps = bmesh.new()
    t74._box(bm_steps, (1.05, 0.40, 0.16), (1.62, 1.42, 0.16), bevel=0.005)
    t74._box(bm_steps, (0.98, 0.36, 0.14), (1.62, 1.44, 0.05), bevel=0.004)
    t75._finish_local(f"{name}_Steps", bm_steps, t75.get_axis_timber_mat("weathered", "h"), root)

    # Rooftop deck, lashed tarp and guardrail
    z_roof = 2.59
    bm_deck = bmesh.new()
    t74._box(bm_deck, (3.30, 2.30, 0.06), (-1.30, 0.0, z_roof + 0.03), bevel=0.004)
    t75._finish_local(f"{name}_RoofDeck", bm_deck, t75.get_axis_timber_mat("silvered", "h"), root)
    t76._warped_sheet_v(f"{name}_RoofTarp", coll, root, 2.10, 3.10, "T76_TarpBlue",
                        loc=(0.70, 0.0, z_roof + 0.10), rot=(math.pi * 0.5, 0, 0), profile="drape",
                        rib_depth=0.006, rib_pitch=0.5, bow=0.03, corner_curl=0.04, rng=rng,
                        thickness=0.004)

    # Timber lean-to annex on the +X end
    ax0, ax1, ay, ah = 3.05, 5.45, 1.40, 2.04
    bm_annex = bmesh.new()
    for px in (ax0 + 0.10, ax1 - 0.10):
        for py in (-ay + 0.08, ay - 0.08):
            t74._box(bm_annex, (0.12, 0.12, ah), (px, py, ah * 0.5), bevel=0.005)
    for py in (-ay + 0.08, ay - 0.08):
        t74._beam_between(bm_annex, Vector((ax0 + 0.10, py, ah - 0.06)),
                          Vector((ax1 - 0.10, py, ah - 0.46)), 0.09, 0.12)
    t75._finish_local(f"{name}_AnnexFrame", bm_annex, t75.get_axis_timber_mat("weathered", "v"), root)
    t74._wall_patchwork(f"{name}_AnnexFront", coll, root, ax1 - ax0 - 0.16, ah,
                        Vector(((ax0 + ax1) * 0.5, ay - 0.05, 0.0)), 0.0,
                        openings=[(-0.62, 0.34, 0.0, 1.98)], rng=rng, split_x=2, split_z=2)
    t74._wall_patchwork(f"{name}_AnnexBack", coll, root, ax1 - ax0 - 0.16, ah,
                        Vector(((ax0 + ax1) * 0.5, -ay + 0.05, 0.0)), math.pi,
                        rng=rng, split_x=2, split_z=2)

    drop = 0.46
    tilt = math.atan2(drop, ax1 - ax0)
    run = math.hypot(ax1 - ax0, drop) + 0.16
    for index in range(4):
        per = (2 * ay - 0.26) / 4.0
        t76._warped_sheet_v(f"{name}_AnnexRoof_{index}", coll, root, run, per + 0.10, "T76_BurntOrange",
                            loc=((ax0 + ax1) * 0.5, -ay + 0.13 + per * (index + 0.5), ah - drop * 0.5 + 0.06),
                            rot=(math.pi * 0.5, tilt, 0.0), profile="sinusoid",
                            rib_depth=0.032, rib_pitch=0.14, bow=0.010, corner_curl=0.012, rng=rng)

    t76._orient_sheet_normals(root)
    return root, coll

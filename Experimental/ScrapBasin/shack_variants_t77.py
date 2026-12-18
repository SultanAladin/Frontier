"""Scrap Basin T77 — Dome Compound, Lean-To and Elevated Lookout variants.

T77 extends the restored T76 architecture gallery with three new, prop-free
shelter studies. Geometry reuses the T74–T76 construction helpers, while a
small procedural weathered-metal palette keeps this rebuild self-contained when
the external Quixel texture archive is not mounted.

Usage:
  SHACK_T77_MODE=lineup|dome|lean-to|lookout|all \
    LD_LIBRARY_PATH=/tmp/bpy-stubs:/tmp/blender-venv/lib/python3.11/site-packages/bpy/lib:/tmp/blender-venv/lib/python3.11/site-packages/bpy/5.0/python/lib \
    /tmp/blender-venv/bin/python -u Experimental/ScrapBasin/shack_variants_t77.py
"""
from __future__ import annotations

import json
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import shack_t74 as t74  # noqa: E402
import shack_variants_t75 as t75  # noqa: E402
import shack_variants_t76 as t76  # noqa: E402
import quixel_materials as quixel  # noqa: E402

# T77 deliberately uses a compact procedural stand-in rather than requiring
# /tmp/quixel_4k. The restored T76 images and blend remain untouched.
_T74_FALLBACK_COLORS: dict[str, tuple[float, float, float]] = {
    "T74_GalvRust": (0.42, 0.30, 0.20),
    "T74_GalvBleach": (0.60, 0.56, 0.47),
    "T74_GalvOxide": (0.45, 0.23, 0.13),
    "T74_CorTen_Dark": (0.27, 0.14, 0.08),
    "T74_CorTen_Sienna": (0.63, 0.28, 0.14),
    "T74_CorTen_Char": (0.16, 0.10, 0.08),
    "T74_TealFaded": (0.23, 0.40, 0.39),
    "T74_SlateDust": (0.36, 0.44, 0.49),
    "T74_OliveDead": (0.38, 0.39, 0.23),
    "T74_RedOxidised": (0.52, 0.22, 0.14),
    "T74_ClayChalk": (0.68, 0.60, 0.47),
    "T74_OchreFaded": (0.63, 0.46, 0.20),
    "T74_MossBlister": (0.28, 0.40, 0.18),
    "T74_KhakiRust": (0.52, 0.43, 0.30),
    "T74_PeelOxblood": (0.48, 0.12, 0.13),
    "T74_PeelSlateBlue": (0.28, 0.38, 0.50),
    "T74_SeamGunmetal": (0.24, 0.28, 0.32),
    "T74_SeamZinc": (0.67, 0.67, 0.62),
}

_WALL_COLORS = (
    "T76_IsoTeal", "T76_CobaltPatch", "T76_MustardOchre", "T76_MintPatina",
    "T76_BurntOrange", "T76_SlateBlue", "T76_ForestGreen", "T74_GalvBleach",
    "T76_IsoCrimson", "T76_IsoCyan",
)
_ROOF_COLORS = (
    "T76_TangerineRust", "T76_BrickRedRoof", "T76_SlateBlue", "T76_IsoTeal",
    "T74_CorTen_Dark", "T76_MustardOchre", "T76_BurntOrange", "T74_GalvBleach",
)
_TRIM = "T74_CorTen_Char"


def _procedural_material(name: str, rgb: tuple[float, float, float],
                         roughness: float = 0.76, metallic: float = 0.18) -> bpy.types.Material:
    """Create a weathered painted-metal shader using Blender nodes only."""
    mat_name = f"T77_Offline_{name}"
    existing = bpy.data.materials.get(mat_name)
    if existing is not None:
        return existing

    color = tuple(max(0.0, min(1.0, float(channel))) for channel in rgb)
    rust = (0.17, 0.075, 0.035)
    dark = tuple(color[i] * 0.38 + rust[i] * 0.62 for i in range(3))
    mid = tuple(color[i] * 0.72 + rust[i] * 0.28 for i in range(3))
    highlight = tuple(color[i] * 0.92 + rust[i] * 0.08 for i in range(3))

    mat = bpy.data.materials.new(name=mat_name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (640, 60)
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (380, 60)
    links.new(bsdf.outputs["BSDF"], output.inputs["Surface"])
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.28

    tex_coord = nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-820, 40)
    stain = nodes.new("ShaderNodeTexNoise")
    stain.location = (-600, 200)
    stain.inputs["Scale"].default_value = 5.4
    stain.inputs["Detail"].default_value = 8.0
    stain.inputs["Roughness"].default_value = 0.72
    stain.inputs["Distortion"].default_value = 0.8
    links.new(tex_coord.outputs["Object"], stain.inputs["Vector"])

    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.location = (-300, 210)
    ramp.color_ramp.elements[0].position = 0.22
    ramp.color_ramp.elements[0].color = (*dark, 1.0)
    ramp.color_ramp.elements[1].position = 0.80
    ramp.color_ramp.elements[1].color = (*highlight, 1.0)
    middle = ramp.color_ramp.elements.new(0.48)
    middle.color = (*mid, 1.0)
    ramp.color_ramp.interpolation = "EASE"
    links.new(stain.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    fine = nodes.new("ShaderNodeTexNoise")
    fine.location = (-590, -160)
    fine.inputs["Scale"].default_value = 34.0
    fine.inputs["Detail"].default_value = 5.0
    fine.inputs["Roughness"].default_value = 0.76
    links.new(tex_coord.outputs["Object"], fine.inputs["Vector"])

    bump = nodes.new("ShaderNodeBump")
    bump.location = (120, -120)
    bump.inputs["Strength"].default_value = 0.17
    bump.inputs["Distance"].default_value = 0.009
    links.new(fine.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    rough_map = nodes.new("ShaderNodeMapRange")
    rough_map.location = (-80, -10)
    rough_map.inputs["From Min"].default_value = 0.18
    rough_map.inputs["From Max"].default_value = 0.82
    rough_map.inputs["To Min"].default_value = max(0.48, roughness - 0.12)
    rough_map.inputs["To Max"].default_value = min(0.96, roughness + 0.14)
    links.new(stain.outputs["Fac"], rough_map.inputs["Value"])
    links.new(rough_map.outputs["Result"], bsdf.inputs["Roughness"])
    return mat


def _offline_t74_mat(key: str) -> bpy.types.Material:
    cached = t74._T74_MATS.get(key)
    if cached is not None and cached.name in bpy.data.materials:
        return cached
    color = _T74_FALLBACK_COLORS[key]
    mat = _procedural_material(key, color, roughness=0.76, metallic=0.20)
    t74._T74_MATS[key] = mat
    return mat


def _offline_t76_mat(key: str) -> bpy.types.Material:
    if key in t76.T74_KEYS:
        return _offline_t74_mat(key)
    cached = t76._T76_MATS.get(key)
    if cached is not None and cached.name in bpy.data.materials:
        return cached
    palette = t76.T76_VIBRANT[key]
    color = palette[4]
    mat = _procedural_material(key, color, roughness=0.75, metallic=0.18)
    t76._T76_MATS[key] = mat
    return mat


# Replace only the material entry points used by the T76 geometry helpers.
t74.get_t74_mat = _offline_t74_mat
t76.get_mat = _offline_t76_mat


def _new_root(name: str, loc=(0.0, 0.0, 0.0), rot_z: float = 0.0):
    return t75._new_collection_root(name, loc=loc, rot_z=rot_z)


def _finish(name: str, bm: bmesh.types.BMesh, mat: bpy.types.Material,
            parent: bpy.types.Object, smooth: bool = False) -> bpy.types.Object | None:
    if not bm.verts:
        bm.free()
        return None
    return t75._finish_local(name, bm, mat, parent, smooth=smooth)


def _panel_wall(name: str, coll: bpy.types.Collection, parent: bpy.types.Object,
                origin: Vector, width: float, height: float, yaw: float,
                mat_keys: tuple[str, ...], openings: tuple[tuple[float, float, float, float], ...] = (),
                panel_width: float = 0.92, seed: int = 1) -> None:
    """Build an opening-aware corrugated wall in local wall coordinates."""
    rng = random.Random(seed)
    wm = Euler((0.0, 0.0, yaw), "XYZ").to_matrix()
    count = max(1, int(math.ceil(width / panel_width)))
    step = width / count
    for index in range(count):
        u0 = -width * 0.5 + index * step
        u1 = u0 + step
        spans = [(0.0, height)]
        for op0, op1, oz0, oz1 in openings:
            if min(u1, op1) - max(u0, op0) <= 0.035:
                continue
            remaining = []
            for z0, z1 in spans:
                if z1 <= oz0 or z0 >= oz1:
                    remaining.append((z0, z1))
                else:
                    if z0 < oz0:
                        remaining.append((z0, oz0))
                    if z1 > oz1:
                        remaining.append((oz1, z1))
            spans = remaining
        for segment, (z0, z1) in enumerate(spans):
            if z1 - z0 < 0.13:
                continue
            center = origin + wm @ Vector(((u0 + u1) * 0.5, 0.025, (z0 + z1) * 0.5))
            t76._warped_sheet_v(
                f"{name}_P{index}_{segment}", coll, parent,
                width=(u1 - u0) + 0.055, height=(z1 - z0) + 0.035,
                mat_key=rng.choice(mat_keys), loc=center,
                rot=((rng.random() - 0.5) * 0.008,
                     (rng.random() - 0.5) * 0.008, yaw),
                profile="box_rib" if index % 2 else "sinusoid",
                rib_depth=0.030, rib_pitch=0.145,
                bow=0.008, corner_curl=0.010, rng=rng,
            )


def _stepped_side_wall(name: str, coll: bpy.types.Collection, parent: bpy.types.Object,
                       center: Vector, depth: float, yaw: float,
                       rear_height: float, front_height: float, base_z: float,
                       mat_keys: tuple[str, ...], seed: int = 1,
                       open_front: bool = False) -> None:
    """Follow the lean-to roof pitch with a stepped, opening-free side skin."""
    rng = random.Random(seed)
    wm = Euler((0.0, 0.0, yaw), "XYZ").to_matrix()
    count = max(4, int(math.ceil(depth / 0.62)))
    step = depth / count
    for index in range(count):
        u0 = -depth * 0.5 + index * step
        u1 = u0 + step
        u_mid = (u0 + u1) * 0.5
        world_mid = center + wm @ Vector((u_mid, 0.0, 0.0))
        front_fraction = max(0.0, min(1.0, (world_mid.y - (center.y - depth * 0.5)) / depth))
        panel_height = rear_height + (front_height - rear_height) * front_fraction
        if open_front and world_mid.y > center.y + 0.30:
            continue
        t76._warped_sheet_v(
            f"{name}_P{index}", coll, parent,
            width=(u1 - u0) + 0.045, height=max(0.24, panel_height - base_z),
            mat_key=rng.choice(mat_keys),
            loc=center + wm @ Vector((u_mid, 0.025, base_z + max(0.24, panel_height - base_z) * 0.5)),
            rot=((rng.random() - 0.5) * 0.006,
                 (rng.random() - 0.5) * 0.006, yaw),
            profile="box_rib", rib_depth=0.028, rib_pitch=0.15,
            bow=0.006, corner_curl=0.008, rng=rng,
        )


def _build_dome_panel(name: str, parent: bpy.types.Object, center: Vector,
                      radius: float, eave_z: float, theta0: float, theta1: float,
                      mat_key: str, seed: int) -> None:
    """Curved, thin-sheet dome segment with subtle vertical corrugation."""
    rng = random.Random(seed)
    bm = bmesh.new()
    n_phi = 12
    n_theta = 7
    phi_max = math.pi * 0.5 - 0.075
    rib_count = max(3, int(round(radius * (theta1 - theta0) / 0.15)))
    outer: list[list[bmesh.types.BMVert]] = []
    inner: list[list[bmesh.types.BMVert]] = []
    for row in range(n_phi + 1):
        phi = phi_max * row / n_phi
        base_radius = radius * math.cos(phi)
        z = eave_z + radius * math.sin(phi)
        outer_row = []
        inner_row = []
        for column in range(n_theta + 1):
            fraction = column / n_theta
            theta = theta0 + (theta1 - theta0) * fraction
            wave = math.sin(fraction * rib_count * math.tau) * 0.014
            wave += (rng.random() - 0.5) * 0.002
            shell_radius = base_radius + wave
            radial = Vector((math.cos(theta), math.sin(theta), 0.0))
            outer_row.append(bm.verts.new(center + radial * (shell_radius + 0.016) + Vector((0.0, 0.0, z))))
            inner_row.append(bm.verts.new(center + radial * (shell_radius - 0.010) + Vector((0.0, 0.0, z))))
        outer.append(outer_row)
        inner.append(inner_row)

    for row in range(n_phi):
        for column in range(n_theta):
            bm.faces.new((outer[row][column], outer[row][column + 1],
                          outer[row + 1][column + 1], outer[row + 1][column]))
            bm.faces.new((inner[row][column + 1], inner[row][column],
                          inner[row + 1][column], inner[row + 1][column + 1]))
    for row in range(n_phi):
        bm.faces.new((outer[row][0], outer[row + 1][0], inner[row + 1][0], inner[row][0]))
        bm.faces.new((outer[row][n_theta], outer[row + 1][n_theta],
                      inner[row + 1][n_theta], inner[row][n_theta]))
    for column in range(n_theta):
        bm.faces.new((outer[0][column + 1], outer[0][column], inner[0][column], inner[0][column + 1]))
        bm.faces.new((outer[n_phi][column], outer[n_phi][column + 1],
                      inner[n_phi][column + 1], inner[n_phi][column]))
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    t75._finish_local(name, bm, _offline_t76_mat(mat_key), parent)


def _build_dome_module(name: str, coll: bpy.types.Collection, parent: bpy.types.Object,
                       center: tuple[float, float], radius: float, eave_z: float,
                       wall_panels: int, roof_panels: int, seed: int,
                       has_entry: bool = True) -> None:
    rng = random.Random(seed)
    cx, cy = center
    c = Vector((cx, cy, 0.0))
    wall_base = 0.18
    door_width = 0.98
    door_height = 2.02

    # Raised circular footing and deck.
    bm_base = bmesh.new()
    bmesh.ops.create_cone(
        bm_base, cap_ends=True, cap_tris=False, segments=40,
        radius1=radius + 0.24, radius2=radius + 0.24, depth=0.18,
        matrix=Matrix.Translation((cx, cy, 0.09)),
    )
    _finish(f"{name}_CircularBase", bm_base,
            quixel.get_simple_pbr(f"T77_{name}_Base", (0.22, 0.17, 0.12), rough=0.94,
                                  bump_strength=0.28, bump_scale=18.0), parent)

    # Faceted corrugated lower walls. Two front sheets are omitted for each entry.
    step = math.tau / wall_panels
    for index in range(wall_panels):
        theta0 = index * step
        theta1 = (index + 1) * step
        theta = (theta0 + theta1) * 0.5
        delta_front = abs((theta - math.pi * 0.5 + math.pi) % math.tau - math.pi)
        if has_entry and delta_front < 0.27:
            continue
        chord = 2.0 * radius * math.sin(step * 0.5)
        yaw = theta - math.pi * 0.5
        panel_center = Vector((cx + radius * math.cos(theta),
                               cy + radius * math.sin(theta),
                               wall_base + (eave_z - wall_base) * 0.5))
        t76._warped_sheet_v(
            f"{name}_Wall{index:02d}", coll, parent,
            width=chord + 0.045, height=eave_z - wall_base + 0.03,
            mat_key=rng.choice(_WALL_COLORS), loc=panel_center,
            rot=((rng.random() - 0.5) * 0.006, 0.0, yaw),
            profile="box_rib", rib_depth=0.036, rib_pitch=0.14,
            bow=0.005, corner_curl=0.010, rng=rng,
        )

    if has_entry:
        # Header skin closes the narrow band above the flush steel door.
        header_h = max(0.12, eave_z - (wall_base + door_height) - 0.02)
        t76._warped_sheet_v(
            f"{name}_EntryHeader", coll, parent,
            width=door_width + 0.22, height=header_h,
            mat_key="T76_MustardOchre",
            loc=(cx, cy + radius + 0.02, wall_base + door_height + header_h * 0.5),
            rot=(0.0, 0.0, 0.0), profile="box_rib", rib_depth=0.028,
            rib_pitch=0.14, bow=0.0, corner_curl=0.0, rng=rng,
        )
        t76._flush_steel_door(
            f"{name}_Airlock", coll, parent,
            Vector((cx, cy + radius + 0.045, wall_base)), 0.0,
            w=door_width, h=door_height, mat_key="T76_IsoCyan",
        )

    # Individually painted curved shell strips.
    roof_step = math.tau / roof_panels
    for index in range(roof_panels):
        theta0 = index * roof_step
        theta1 = (index + 1) * roof_step
        _build_dome_panel(
            f"{name}_DomeSkin{index:02d}", parent, c, radius, eave_z,
            theta0, theta1, rng.choice(_ROOF_COLORS), seed + index * 19,
        )

    # Structural meridians, eave ring and intermediate compression hoops.
    bm_frame = bmesh.new()
    for index in range(wall_panels):
        theta = (index + 0.5) * step
        points = []
        for ring in range(11):
            phi = (math.pi * 0.5 - 0.075) * ring / 10.0
            r = radius * math.cos(phi) + 0.045
            points.append(Vector((cx + r * math.cos(theta),
                                  cy + r * math.sin(theta),
                                  eave_z + radius * math.sin(phi))))
        for p0, p1 in zip(points, points[1:]):
            t74._beam_between(bm_frame, p0, p1, 0.045, 0.060, bevel=0.003)
    for phi in (0.0, 0.48, 0.96):
        r = radius * math.cos(phi) + 0.05
        z = eave_z + radius * math.sin(phi)
        for index in range(wall_panels):
            a0 = math.tau * index / wall_panels
            a1 = math.tau * (index + 1) / wall_panels
            p0 = Vector((cx + r * math.cos(a0), cy + r * math.sin(a0), z))
            p1 = Vector((cx + r * math.cos(a1), cy + r * math.sin(a1), z))
            t74._beam_between(bm_frame, p0, p1, 0.038, 0.045, bevel=0.002)
    _finish(f"{name}_RibCage", bm_frame, _offline_t76_mat(_TRIM), parent)

    # Small raised vent cap at the crown.
    bm_cap = bmesh.new()
    bmesh.ops.create_cone(
        bm_cap, cap_ends=True, cap_tris=False, segments=20,
        radius1=0.25, radius2=0.20, depth=0.22,
        matrix=Matrix.Translation((cx, cy, eave_z + radius - 0.06)),
    )
    _finish(f"{name}_CrownVent", bm_cap, _offline_t76_mat("T74_SeamGunmetal"), parent)

    # A compact front landing and three broad tread plates for each pod.
    bm_access = bmesh.new()
    deck_y = cy + radius + 0.42
    t74._box(bm_access, (1.48, 0.92, 0.10), (cx, deck_y, 0.22), bevel=0.006)
    for index in range(3):
        y = cy + radius + 0.76 + index * 0.26
        z = 0.045 + index * 0.055
        t74._box(bm_access, (1.10 - index * 0.06, 0.25, 0.05), (cx, y, z), bevel=0.003)
    _finish(f"{name}_EntryLandingSteps", bm_access,
            t75.get_axis_timber_mat("silvered", "h"), parent)


def build_dome_compound(name: str = "DomeCompound_T77", loc=(0.0, 0.0, 0.0),
                        rot_z: float = 0.0):
    """Three connected corrugated half-dome pods with rib cages and separate entries."""
    root, coll = _new_root(name, loc=loc, rot_z=rot_z)
    _build_dome_module(f"{name}_WestPod", coll, root,
                       center=(-3.52, -0.05), radius=1.54, eave_z=1.92,
                       wall_panels=20, roof_panels=20, seed=7701)
    _build_dome_module(f"{name}_MainPod", coll, root,
                       center=(0.0, 0.0), radius=2.18, eave_z=2.40,
                       wall_panels=28, roof_panels=28, seed=7702)
    _build_dome_module(f"{name}_EastPod", coll, root,
                       center=(3.52, -0.08), radius=1.56, eave_z=1.94,
                       wall_panels=20, roof_panels=20, seed=7703)
    # A shared low transfer gallery ties the pod entrances together.
    bm = bmesh.new()
    t74._box(bm, (8.85, 0.82, 0.09), (0.0, 2.18, 0.22), bevel=0.006)
    for index in range(24):
        x = -4.25 + index * (8.50 / 23.0)
        t74._box(bm, (0.33, 0.72, 0.035), (x, 2.18, 0.285), bevel=0.002)
    t75._finish_local(f"{name}_TransferWalkway", bm,
                      t75.get_axis_timber_mat("silvered", "h"), root)
    return root, coll


def _build_lean_to_bay(name: str, coll: bpy.types.Collection, parent: bpy.types.Object,
                       center_x: float, width: float, depth: float,
                       rear_z: float, front_z: float, seed: int,
                       back_wall: bool = True, left_wall: bool = True,
                       right_wall: bool = True, main_bay: bool = False) -> None:
    rng = random.Random(seed)
    deck_z = 0.34
    y_back = -depth * 0.5
    y_front = depth * 0.5
    pitch = math.atan2(rear_z - front_z, depth)
    slope_len = math.hypot(depth, rear_z - front_z)

    # Stone footings, skids, deck joists and weathered floor boards.
    bm_footings = bmesh.new()
    bm_deck = bmesh.new()
    bm_frame = bmesh.new()
    xs = [center_x - width * 0.5, center_x, center_x + width * 0.5]
    for x in xs:
        for y in (y_back + 0.10, y_front - 0.10):
            t74._box(bm_footings, (0.38, 0.38, 0.24), (x, y, 0.12), bevel=0.012)
        t74._box(bm_frame, (0.16, depth + 0.16, 0.18), (x, 0.0, deck_z - 0.15), bevel=0.006)
    for index in range(max(8, int(width / 0.25))):
        board_w = width / max(8, int(width / 0.25))
        x = center_x - width * 0.5 + (index + 0.5) * board_w
        t74._box(bm_deck, (board_w - 0.018, depth - 0.10, 0.045),
                 (x, 0.0, deck_z - 0.015), bevel=0.003)
    _finish(f"{name}_Footings", bm_footings,
            quixel.get_simple_pbr(f"T77_{name}_Concrete", (0.24, 0.19, 0.14),
                                  rough=0.94, bump_strength=0.28, bump_scale=20.0), parent)
    t75._finish_local(f"{name}_FloorDeck", bm_deck,
                      t75.get_axis_timber_mat("silvered", "h"), parent)

    # Leaning outer posts and a closed rafter frame.
    post_xs = [center_x - width * 0.5 + 0.10,
               center_x - width * 0.25,
               center_x,
               center_x + width * 0.25,
               center_x + width * 0.5 - 0.10]
    for x in post_xs:
        for y, top_z in ((y_back, rear_z), (y_front, front_z)):
            t74._box(bm_frame, (0.12, 0.12, top_z - deck_z),
                     (x, y, (top_z + deck_z) * 0.5), bevel=0.006)
    for y, z in ((y_back, rear_z), (y_front, front_z)):
        t74._beam_between(bm_frame, Vector((center_x - width * 0.5, y, z)),
                          Vector((center_x + width * 0.5, y, z)), 0.11, 0.12, bevel=0.004)
    for x in post_xs:
        t74._beam_between(bm_frame, Vector((x, y_back, rear_z - 0.10)),
                          Vector((x, y_front, front_z - 0.10)), 0.075, 0.10, bevel=0.003)
    for fraction in (0.20, 0.48, 0.76):
        y = y_back + depth * fraction
        z = rear_z + (front_z - rear_z) * fraction
        t74._beam_between(bm_frame, Vector((center_x - width * 0.5 - 0.12, y, z)),
                          Vector((center_x + width * 0.5 + 0.12, y, z)), 0.06, 0.075, bevel=0.003)
    t75._finish_local(f"{name}_SalvagedFrame", bm_frame,
                      t75.get_axis_timber_mat("weathered", "v"), parent)

    # A single asymmetrical corrugated roof over the main bay and its open front.
    roof_x_count = max(6, int(math.ceil(width / 0.78)))
    roof_width = width / roof_x_count
    roof_mid_z = (rear_z + front_z) * 0.5
    for index in range(roof_x_count):
        x = center_x - width * 0.5 + (index + 0.5) * roof_width
        t76._warped_sheet_v(
            f"{name}_MonoRoof{index:02d}", coll, parent,
            width=roof_width + 0.075, height=slope_len + 0.08,
            mat_key=rng.choice(_ROOF_COLORS),
            loc=(x, 0.0, roof_mid_z),
            rot=(math.pi * 0.5 - pitch, 0.0, 0.0),
            profile="box_rib", rib_depth=0.034, rib_pitch=0.15,
            bow=0.011, corner_curl=0.014, rng=rng,
        )

    # Full rear wall and selectively screened sides; the front remains a usable open bay.
    if back_wall:
        wall_h = rear_z - deck_z - 0.10
        openings = ()
        if main_bay:
            openings = ((-2.25, -1.20, 0.0, 2.02), (0.75, 2.05, 1.10, 1.90))
        _panel_wall(f"{name}_Rear", coll, parent,
                    Vector((center_x, y_back, deck_z)), width, wall_h, math.pi,
                    _WALL_COLORS, openings=openings, panel_width=0.80, seed=seed + 1)
        if main_bay:
            t76._flush_steel_door(f"{name}_ServiceDoor", coll, parent,
                                  Vector((center_x - 1.73, y_back - 0.03, deck_z)), math.pi,
                                  w=0.96, h=2.02, mat_key="T76_BrickRedRoof")
            t74._build_shack_window(f"{name}_RearWindow", coll, parent,
                                    Vector((center_x + 1.42, y_back - 0.035, deck_z + 1.49)), math.pi,
                                    1.22, 0.78, "barred_glass", rng)
    side_base = Vector((center_x - width * 0.5, 0.0, 0.0))
    if left_wall:
        _stepped_side_wall(f"{name}_Left", coll, parent, side_base,
                           depth, math.pi * 0.5, rear_z, front_z, deck_z,
                           _WALL_COLORS, seed + 2, open_front=True)
    if right_wall:
        side_base = Vector((center_x + width * 0.5, 0.0, 0.0))
        _stepped_side_wall(f"{name}_Right", coll, parent, side_base,
                           depth, -math.pi * 0.5, rear_z, front_z, deck_z,
                           _WALL_COLORS, seed + 3, open_front=True)

    # Corrugated wind baffles, corner gussets and an integrated rain gutter.
    bm_detail = bmesh.new()
    for x in (center_x - width * 0.5 + 0.48, center_x + width * 0.5 - 0.48):
        t74._beam_between(bm_detail, Vector((x, y_front - 0.06, deck_z + 0.12)),
                          Vector((x, y_front - 0.06, front_z - 0.06)), 0.075, 0.085)
        t74._box(bm_detail, (0.94, 0.06, 0.86),
                 (x, y_front - 0.04, deck_z + 0.47), bevel=0.006)
    # Open-face diagonal braces stabilize the roof edge.
    for x in (center_x - width * 0.44, center_x + width * 0.44):
        t74._beam_between(bm_detail,
                          Vector((x, y_front - 0.18, deck_z + 0.18)),
                          Vector((x, y_back + 0.30, rear_z - 0.16)),
                          0.07, 0.08, bevel=0.004)
    t74._beam_between(bm_detail, Vector((center_x - width * 0.5 - 0.12, y_front + 0.10, front_z - 0.04)),
                      Vector((center_x + width * 0.5 + 0.12, y_front + 0.10, front_z - 0.04)),
                      0.055, 0.065, bevel=0.003)
    t75._finish_local(f"{name}_WindBafflesGutter", bm_detail,
                      _offline_t76_mat("T74_CorTen_Char"), parent)


def build_lean_to(name: str = "LeanTo_T77", loc=(0.0, 0.0, 0.0), rot_z: float = 0.0):
    """Open-front monopitch shelter with an attached lower canopy bay."""
    root, coll = _new_root(name, loc=loc, rot_z=rot_z)
    _build_lean_to_bay(f"{name}_MainBay", coll, root,
                       center_x=0.0, width=5.80, depth=4.50,
                       rear_z=3.78, front_z=2.52, seed=7711,
                       back_wall=True, left_wall=True, right_wall=False,
                       main_bay=True)
    _build_lean_to_bay(f"{name}_SideCanopy", coll, root,
                       center_x=4.28, width=3.00, depth=3.75,
                       rear_z=2.88, front_z=1.90, seed=7712,
                       back_wall=True, left_wall=False, right_wall=True,
                       main_bay=False)
    # Shared landing ties the two raised floor decks together.
    bm = bmesh.new()
    t74._box(bm, (1.08, 1.02, 0.09), (3.08, 0.35, 0.34), bevel=0.004)
    t75._finish_local(f"{name}_InterbayLanding", bm,
                      t75.get_axis_timber_mat("silvered", "h"), root)
    return root, coll


def build_lookout_tower(name: str = "LookoutTower_T77", loc=(0.0, 0.0, 0.0),
                        rot_z: float = 0.0):
    """Raised observation cabin with cross-braced steel legs, switchback landing and roof deck."""
    root, coll = _new_root(name, loc=loc, rot_z=rot_z)
    rng = random.Random(7721)
    z_platform = 3.72
    cabin_base = 3.78
    cabin_width = 3.48
    cabin_depth = 3.08
    cabin_height = 2.18
    x_leg = 1.30
    y_leg = 1.26

    # Footings and the exposed four-post tower frame.
    bm_legs = bmesh.new()
    bm_steel = bmesh.new()
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            x, y = sx * x_leg, sy * y_leg
            t74._box(bm_legs, (0.48, 0.48, 0.30), (x, y, 0.15), bevel=0.012)
            t74._box(bm_steel, (0.14, 0.14, z_platform - 0.24),
                     (x, y, (z_platform + 0.24) * 0.5), bevel=0.005)
    for z in (0.40, 1.38, 2.42, z_platform - 0.10):
        for sy in (-1.0, 1.0):
            y = sy * y_leg
            t74._beam_between(bm_steel, Vector((-x_leg, y, z)), Vector((x_leg, y, z)),
                              0.095, 0.11, bevel=0.004)
        for sx in (-1.0, 1.0):
            x = sx * x_leg
            t74._beam_between(bm_steel, Vector((x, -y_leg, z)), Vector((x, y_leg, z)),
                              0.095, 0.11, bevel=0.004)
    for y in (-y_leg, y_leg):
        t74._beam_between(bm_steel, Vector((-x_leg, y, 0.42)),
                          Vector((x_leg, y, z_platform - 0.12)), 0.065, 0.085, bevel=0.003)
        t74._beam_between(bm_steel, Vector((x_leg, y, 0.42)),
                          Vector((-x_leg, y, z_platform - 0.12)), 0.065, 0.085, bevel=0.003)
    for x in (-x_leg, x_leg):
        t74._beam_between(bm_steel, Vector((x, -y_leg, 0.42)),
                          Vector((x, y_leg, z_platform - 0.12)), 0.065, 0.085, bevel=0.003)
        t74._beam_between(bm_steel, Vector((x, y_leg, 0.42)),
                          Vector((x, -y_leg, z_platform - 0.12)), 0.065, 0.085, bevel=0.003)
    _finish(f"{name}_Footings", bm_legs,
            quixel.get_simple_pbr(f"T77_{name}_Footing", (0.25, 0.20, 0.15),
                                  rough=0.96, bump_strength=0.36, bump_scale=24.0), root)
    _finish(f"{name}_SteelTower", bm_steel, _offline_t76_mat("T74_SeamGunmetal"), root)

    # Main elevated platform and the lower switchback landing.
    bm_deck = bmesh.new()
    t74._box(bm_deck, (4.18, 3.86, 0.14), (0.0, 0.0, z_platform - 0.02), bevel=0.005)
    for index in range(13):
        x = -2.03 + index * (4.06 / 12.0)
        t74._box(bm_deck, (0.28, 3.72, 0.045), (x, 0.0, z_platform + 0.07), bevel=0.002)
    t74._box(bm_deck, (2.15, 1.28, 0.12), (-0.55, 2.14, z_platform - 0.02), bevel=0.005)
    t75._finish_local(f"{name}_CabinDeckAndEntryLanding", bm_deck,
                      t75.get_axis_timber_mat("silvered", "h"), root)

    # Cabin wall kit with deliberately placed openings for the door and lookout windows.
    front_y = cabin_depth * 0.5
    back_y = -front_y
    half_w = cabin_width * 0.5
    wall_h = cabin_height
    _panel_wall(f"{name}_Front", coll, root,
                Vector((0.0, front_y, cabin_base)), cabin_width, wall_h, 0.0,
                _WALL_COLORS,
                openings=((-1.42, -0.42, 0.0, 2.02), (0.50, 1.48, 0.95, 1.84)),
                panel_width=0.72, seed=7722)
    _panel_wall(f"{name}_Rear", coll, root,
                Vector((0.0, back_y, cabin_base)), cabin_width, wall_h, math.pi,
                _WALL_COLORS,
                openings=((-0.65, 0.65, 0.92, 1.82),),
                panel_width=0.72, seed=7723)
    _panel_wall(f"{name}_Left", coll, root,
                Vector((-half_w, 0.0, cabin_base)), cabin_depth, wall_h, math.pi * 0.5,
                _WALL_COLORS,
                openings=((-0.66, 0.66, 0.88, 1.78),),
                panel_width=0.72, seed=7724)
    _panel_wall(f"{name}_Right", coll, root,
                Vector((half_w, 0.0, cabin_base)), cabin_depth, wall_h, -math.pi * 0.5,
                _WALL_COLORS,
                openings=((-0.66, 0.66, 0.88, 1.78),),
                panel_width=0.72, seed=7725)
    t76._flush_steel_door(f"{name}_CabinDoor", coll, root,
                          Vector((-0.92, front_y + 0.03, cabin_base)), 0.0,
                          w=0.94, h=2.02, mat_key="T76_MustardOchre")
    t74._build_shack_window(f"{name}_FrontWindow", coll, root,
                            Vector((1.0, front_y + 0.03, cabin_base + 1.40)), 0.0,
                            0.98, 0.82, "barred_glass", rng)
    t74._build_shack_window(f"{name}_RearWindow", coll, root,
                            Vector((0.0, back_y - 0.03, cabin_base + 1.38)), math.pi,
                            1.20, 0.82, "mesh", rng)
    t74._build_shack_window(f"{name}_SideWindowL", coll, root,
                            Vector((-half_w - 0.03, 0.0, cabin_base + 1.34)), math.pi * 0.5,
                            1.16, 0.82, "barred_glass", rng)
    t74._build_shack_window(f"{name}_SideWindowR", coll, root,
                            Vector((half_w + 0.03, 0.0, cabin_base + 1.34)), -math.pi * 0.5,
                            1.16, 0.82, "barred_glass", rng)

    # Thick flat roof deck, corrugated underside and yellow roof-walk rail system.
    cabin_top = cabin_base + cabin_height
    roof_deck_z = cabin_top + 0.12
    bm_roof = bmesh.new()
    t74._box(bm_roof, (4.42, 4.02, 0.13), (0.0, 0.0, roof_deck_z - 0.055), bevel=0.005)
    for index in range(12):
        x = -2.10 + index * (4.20 / 11.0)
        t74._box(bm_roof, (0.32, 3.86, 0.038), (x, 0.0, roof_deck_z + 0.03), bevel=0.002)
    t75._finish_local(f"{name}_ObservationRoofDeck", bm_roof,
                      t75.get_axis_timber_mat("silvered", "h"), root)
    t76._tubular_rail(f"{name}_RoofRailFront", coll, root,
                      Vector((-2.05, 2.02, 0.0)), Vector((2.05, 2.02, 0.0)),
                      roof_deck_z + 0.04, 0.92, "T76_SafetyYellow")
    t76._tubular_rail(f"{name}_RoofRailBack", coll, root,
                      Vector((-2.05, -2.02, 0.0)), Vector((2.05, -2.02, 0.0)),
                      roof_deck_z + 0.04, 0.92, "T76_SafetyYellow")
    t76._tubular_rail(f"{name}_RoofRailLeft", coll, root,
                      Vector((-2.20, -1.84, 0.0)), Vector((-2.20, 1.84, 0.0)),
                      roof_deck_z + 0.04, 0.92, "T76_SafetyYellow")
    t76._tubular_rail(f"{name}_RoofRailRight", coll, root,
                      Vector((2.20, -1.84, 0.0)), Vector((2.20, 1.84, 0.0)),
                      roof_deck_z + 0.04, 0.92, "T76_SafetyYellow")

    # Long external steel stair rises to the cabin entry deck; a hatch reaches the roof walk.
    t76._steel_stair_run(f"{name}_AccessStair", coll, root,
                         Vector((-0.55, 6.60, 0.0)),
                         Vector((-0.55, 2.35, z_platform)),
                         width=0.96, rail_mat="T76_SafetyYellow")
    return root, coll


def _render(filename: str) -> None:
    path = os.path.join(HERE, filename)
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {path}")


def _setup_render(res_x: int, res_y: int, seed: int,
                  sun_elev: float = 21.0, sun_rot: float = 128.0,
                  exposure: float = -1.18) -> None:
    samples = int(os.environ.get("SHACK_T77_SAMPLES", "24"))
    t76._reset_t76_scene_caches()
    t74._setup_scene(samples=samples, res_x=res_x, res_y=res_y,
                     sun_elev_deg=sun_elev, sun_rot_deg=sun_rot, exposure=exposure)
    scene = bpy.context.scene
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_percentage = 100
    t74._add_hardpan_ground(seed=seed)


def _save_stats() -> None:
    objects = list(bpy.data.objects)
    meshes = [obj for obj in objects if obj.type == "MESH"]
    data = {
        "revision": "T77",
        "variants": 3,
        "objects": len(objects),
        "verts": sum(len(obj.data.vertices) for obj in meshes),
        "faces": sum(len(obj.data.polygons) for obj in meshes),
        "material_source": "Procedural offline weathered-metal fallback; T76 source assets are preserved.",
        "renders": {
            "shack_t77_lineup.png": [1720, 900],
            "shack_t77_dome_compound.png": [1380, 900],
            "shack_t77_lean_to.png": [1360, 880],
            "shack_t77_lookout.png": [1360, 880],
        },
    }
    with open(os.path.join(HERE, "stats_t77.json"), "w", encoding="utf-8") as stream:
        json.dump(data, stream, indent=2)
        stream.write("\n")
    print(f"SAVED stats_t77.json objects={data['objects']} verts={data['verts']} faces={data['faces']}")


def _build_lineup() -> None:
    _setup_render(1720, 900, seed=2771, sun_elev=20.0, sun_rot=126.0, exposure=-1.20)
    build_dome_compound(loc=(11.4, 0.0, 0.0))
    build_lean_to(loc=(-0.5, 0.0, 0.0), rot_z=math.radians(-5.0))
    build_lookout_tower(loc=(-7.0, 0.0, 0.0), rot_z=math.radians(5.0))
    t74._aim_cam((3.6, 34.0, 12.8), (3.6, 0.1, 3.3), lens=30.0)
    _render("shack_t77_lineup.png")
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "shack_variants_t77.blend"))
    _save_stats()
    print("SAVED shack_variants_t77.blend")


def _build_dome_hero() -> None:
    _setup_render(1380, 900, seed=2772, sun_elev=23.0, sun_rot=128.0, exposure=-1.16)
    build_dome_compound()
    t74._aim_cam((8.8, 14.8, 7.8), (0.0, 0.0, 2.15), lens=36.0)
    _render("shack_t77_dome_compound.png")


def _build_lean_to_hero() -> None:
    _setup_render(1360, 880, seed=2773, sun_elev=21.5, sun_rot=128.0, exposure=-1.16)
    build_lean_to()
    t74._aim_cam((9.3, 12.2, 6.0), (1.0, 0.0, 1.55), lens=37.0)
    _render("shack_t77_lean_to.png")


def _build_lookout_hero() -> None:
    _setup_render(1360, 880, seed=2774, sun_elev=20.5, sun_rot=126.0, exposure=-1.18)
    build_lookout_tower()
    t74._aim_cam((9.4, 13.2, 9.1), (0.0, 0.05, 3.55), lens=38.0)
    _render("shack_t77_lookout.png")


def main() -> None:
    mode = os.environ.get("SHACK_T77_MODE", "all").lower()
    if mode in ("lineup", "all"):
        _build_lineup()
    if mode in ("dome", "all"):
        _build_dome_hero()
    if mode in ("lean-to", "all"):
        _build_lean_to_hero()
    if mode in ("lookout", "all"):
        _build_lookout_hero()


if __name__ == "__main__":
    main()

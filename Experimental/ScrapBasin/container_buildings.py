"""Scrap Basin container architecture: gateways, stacks, rows and camps.

The two earlier studies in ``shack_variants_t76`` treat a container as a single
dwelling.  These designs treat containers as *building blocks*: piers for a
gateway, three-high stacks with external stairs and balconies, a market row
under a shared canopy, and a camp built on an X-braced steel frame.  They share
the T76 palette, the ribbed ISO hull builder and the steel stair / rail helpers.

Every builder returns ``(root, coll)`` so the caller can move the whole study,
and every one of them is placed on the ground with z=0 at grade.

Openings are real: ``build_iso_container`` leaves the corrugated skin cut around
each door and window and the door hardware is fitted into that hole, so no
design here relies on a door pasted onto a solid wall.
"""
from __future__ import annotations

import math
import random

import bmesh
import bpy
from mathutils import Vector

import shack_t74 as t74
import shack_variants_t75 as t75
import shack_variants_t76 as t76

CONTAINER_L = 6.06
CONTAINER_W = 2.44
CONTAINER_H = 2.59
SKID_H = 0.14

#: Colour keys cycled through the stacks so no two boxes in a tower match.
HULL_POOL = ("T76_SlateBlue", "T76_TangerineRust", "T76_IsoTeal", "T76_BurntOrange",
             "T76_IsoCrimson", "T76_MustardOchre", "T76_ForestGreen", "T76_MintPatina")


def _hull(name, coll, root, loc, rot_z=0.0, z=0.0, color=None, door=False, skids=False):
    """One ISO box with its base at ``z`` (skids included when asked for)."""
    base = z + (SKID_H if skids else 0.0)
    body = t76.build_iso_container(
        name, coll, root, loc=(loc[0], loc[1], 0.0), color_key=color or "T76_SlateBlue",
        has_side_door=door, has_window=True, add_skids=skids)
    body.location.z = z
    body.rotation_euler = (0.0, 0.0, rot_z)
    return body


def _rail(name, coll, root, p0, p1, z, height=1.02, mat="T76_SafetyYellow"):
    t76._tubular_rail(name, coll, root, Vector(p0), Vector(p1), z, height, mat)


def _stair(name, coll, root, p_bot, p_top, width=0.86, mat="T74_GalvBleach"):
    t76._steel_stair_run(name, coll, root, Vector(p_bot), Vector(p_top), width=width, rail_mat=mat)


def _tarp(name, coll, root, w, h, loc, rot, mat="T76_TarpBlue", bow=0.03, rng=None):
    return t76._warped_sheet_v(name, coll, root, w, h, mat, loc=loc, rot=rot, profile="drape",
                               rib_depth=0.006, rib_pitch=0.5, bow=bow, corner_curl=0.05,
                               rng=rng or random.Random(3), thickness=0.004)


def _plank_deck(name, coll, root, width, depth, cz, count=8, mat="silvered", loc=(0, 0, 0)):
    """Loose salvage decking laid over a container roof or between two boxes."""
    bm = bmesh.new()
    step = depth / count
    for i in range(count):
        py = -depth * 0.5 + step * (i + 0.5)
        t74._box(bm, (width, step * 0.92, 0.05), (loc[0], loc[1] + py, cz), bevel=0.003)
    t75._finish_local(name, bm, t75.get_axis_timber_mat(mat, "h"), root)


def _lamp_post(name, coll, root, x, y, height=8.6, arm=1.30, mat="T74_GalvBleach"):
    """Tall yard lamp: lattice-free steel column, curved arm and a hooded head."""
    bm = bmesh.new()
    t74._box(bm, (0.20, 0.20, 0.30), (x, y, 0.15), bevel=0.01)
    t74._cyl(bm, 0.075, height, (x, y, height * 0.5), segs=10)
    t74._cyl(bm, 0.11, 0.9, (x, y, height * 0.30), segs=8)
    t74._beam_between(bm, Vector((x, y, height)), Vector((x + arm, y, height + 0.22)), 0.07, 0.07)
    t74._box(bm, (0.52, 0.34, 0.10), (x + arm + 0.20, y, height + 0.24), bevel=0.02)
    t74._box(bm, (0.42, 0.26, 0.16), (x + arm + 0.20, y, height + 0.14), bevel=0.02)
    t75._finish_local(f"{name}_Post", bm, t76.get_mat(mat), root)
    bm_l = bmesh.new()
    t74._box(bm_l, (0.34, 0.20, 0.03), (x + arm + 0.20, y, height + 0.055))
    t75._finish_local(f"{name}_Lens", bm_l,
                      t76.get_simple_pbr("T76_LampGlass", (0.92, 0.86, 0.62), rough=0.22,
                                         bump_strength=0.0, bump_scale=1.0), root)


def _dish(name, coll, root, x, y, z, size=0.62, yaw=0.5, mat="T74_GalvBleach"):
    """Satellite dish on a short mast — reads instantly as a lived-in roof."""
    bm = bmesh.new()
    t74._cyl(bm, 0.035, 0.55, (x, y, z + 0.27), segs=6)
    t74._box(bm, (0.07, 0.07, 0.30), (x, y, z + 0.62), rot=(0.55, 0, yaw))
    t75._finish_local(f"{name}_Mast", bm, t76.get_mat(mat), root)
    bm_d = bmesh.new()
    t74._box(bm_d, (size, 0.035, size), (x + math.cos(yaw) * 0.18, y + math.sin(yaw) * 0.18,
                                         z + 0.86), rot=(0.62, 0.0, yaw), bevel=0.01)
    t75._finish_local(f"{name}_Dish", bm_d, t76.get_mat("T74_GalvBleach"), root)


def _awning(name, coll, root, width, x, y, z, yaw=0.0, drop=0.30, mat="T76_TarpBlue", rng=None):
    """Corrugated or tarped shade sheet leaning off a wall face."""
    t76._warped_sheet_v(name, coll, root, width, 1.05, mat,
                        loc=(x, y, z), rot=(math.pi * 0.5 - drop, 0.0, yaw),
                        profile="sinusoid", rib_depth=0.022, rib_pitch=0.13,
                        bow=0.008, corner_curl=0.010, rng=rng or random.Random(9))


def _ember_material():
    """Small emissive material: the only self-lit surface in the basin."""
    mat = bpy.data.materials.new("T76_Embers")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (1.0, 0.40, 0.09, 1.0)
    em.inputs["Strength"].default_value = 7.5
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def _spec_blocks(name, coll, root, x, y, z, yaw, rows=3, width=0.42, mat="T76_BrickRedRoof"):
    """Painted stencil blocks on the hull — reads as container lettering at range."""
    bm = bmesh.new()
    for r in range(rows):
        for c in range(3):
            t74._box(bm, (width, 0.012, 0.11),
                     (x + c * (width + 0.07), y, z + r * 0.20), rot=(0, 0, yaw))
    t75._finish_local(name, bm, t76.get_mat(mat), root)


# ---------------------------------------------------------------------------
# 1. GATEWAY: two stacked piers carrying a scaffolded, tarped bridge
# ---------------------------------------------------------------------------
def build_container_gate_shack(name: str = "ContainerGate_T76", loc=(0, 0, 0), rot_z: float = 0.0,
                               seed: int = 1101):
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)

    pier_x = 4.30                      # piers stand 8.6 m apart, gate runs along Y
    for sx, key in ((-1.0, "T76_SlateBlue"), (1.0, "T76_TangerineRust")):
        px = sx * pier_x
        _hull(f"{name}_Pier{sx:+.0f}A", coll, root, (px, 0.0), rot_z=math.pi * 0.5,
              z=0.0, color=key, door=False, skids=True)
        # Upper box sits back 0.35 m and turns 3 deg so the pier reads as stacked salvage
        _hull(f"{name}_Pier{sx:+.0f}B", coll, root, (px + sx * 0.10, -0.20),
              rot_z=math.pi * 0.5 + sx * 0.05, z=CONTAINER_H + SKID_H,
              color=HULL_POOL[int(sx + 3)], door=False, skids=True)

    top_z = 2 * (CONTAINER_H + SKID_H)
    # --- scaffold bridge across the gate ------------------------------------
    bm = bmesh.new()
    for sx in (-1.0, 1.0):
        for py in (-1.55, 1.55):
            t74._box(bm, (0.10, 0.10, 1.55), (sx * (pier_x - 2.30), py, top_z + 0.78), bevel=0.004)
    for py in (-1.55, 1.55):
        t74._box(bm, (2 * (pier_x - 2.30) + 0.30, 0.10, 0.10),
                 (0.0, py, top_z + 1.52), bevel=0.004)
        for k in range(6):
            px = -(pier_x - 2.30) + k * (2 * (pier_x - 2.30) / 5)
            t74._beam_between(bm, Vector((px, py, top_z + 0.06)),
                              Vector((px + 1.30, py, top_z + 1.50)), 0.06, 0.06)
    t75._finish_local(f"{name}_BridgeFrame", bm, t76.get_mat("T74_GalvBleach"), root)

    # Tarped roof over the bridge, hung slack between the two piers
    _tarp(f"{name}_BridgeTarp", coll, root, 2 * (pier_x - 2.10), 3.60,
          (0.0, 0.0, top_z + 1.62), (math.pi * 0.5, 0.0, math.pi * 0.5),
          mat="T76_TarpBlue", bow=0.05, rng=rng)
    _tarp(f"{name}_BridgeTarpB", coll, root, 2 * (pier_x - 2.60), 3.20,
          (0.0, 0.0, top_z + 1.70), (math.pi * 0.5, 0.06, math.pi * 0.5),
          mat="T76_TarpOchre", bow=0.045, rng=rng)

    # --- pier caps, railings and roof clutter -------------------------------
    cap_z = 2 * (CONTAINER_H + SKID_H) + 0.02
    for sx in (-1.0, 1.0):
        px = sx * pier_x
        _rail(f"{name}_CapRail{sx:+.0f}A", coll, root, (px - 1.20, -3.03), (px + 1.20, -3.03), cap_z)
        _rail(f"{name}_CapRail{sx:+.0f}B", coll, root, (px - 1.20, 3.03), (px + 1.20, 3.03), cap_z)
        _rail(f"{name}_CapRail{sx:+.0f}C", coll, root, (px + 1.20, -3.03), (px + 1.20, 3.03), cap_z)
    _dish(f"{name}_DishL", coll, root, -pier_x + 0.6, 1.9, cap_z)
    _dish(f"{name}_DishR", coll, root, pier_x - 0.5, -2.1, cap_z, size=0.54, yaw=-0.8)
    _plank_deck(f"{name}_CapDeckL", coll, root, 2.30, 2.40, cap_z, count=7,
                loc=(-pier_x + 0.1, 0.4))
    _plank_deck(f"{name}_CapDeckR", coll, root, 2.30, 2.60, cap_z, count=8,
                loc=(pier_x - 0.2, -0.6))

    # --- tall lamps flanking the opening ------------------------------------
    _lamp_post(f"{name}_LampL", coll, root, -2.05, 3.55, height=8.2)
    _lamp_post(f"{name}_LampR", coll, root, 2.05, 3.55, height=8.2, arm=-1.30)

    # --- gate leaves: two salvaged sheet panels hung across the opening -----
    leaf_w, leaf_h = 3.28, 2.16
    for i, (sx, key) in enumerate(((-1.0, "T76_IsoCyan"), (1.0, "T76_BurntOrange"))):
        cx = sx * (leaf_w * 0.5 + 0.06)
        t76._warped_sheet_v(f"{name}_GateLeaf{i}", coll, root, leaf_w, leaf_h, key,
                            loc=(cx, sx * 0.05, 0.14 + leaf_h * 0.5), rot=(0.0, 0.0, 0.0),
                            profile="sinusoid", rib_depth=0.030, rib_pitch=0.13,
                            bow=0.010, corner_curl=0.014, rng=rng)
    bm_g = bmesh.new()
    for sx in (-1.0, 1.0):
        # leaf frame: hinge stile, leading stile, two rails and a diagonal brace
        t74._box(bm_g, (0.09, 0.09, leaf_h + 0.10), (sx * (leaf_w + 0.06), 0.0, 0.14 + leaf_h * 0.5))
        t74._box(bm_g, (0.09, 0.09, leaf_h + 0.10), (sx * 0.10, 0.0, 0.14 + leaf_h * 0.5))
        for gz in (0.14 + 0.06, 0.14 + leaf_h - 0.02):
            t74._box(bm_g, (leaf_w + 0.12, 0.09, 0.09), (sx * (leaf_w * 0.5 + 0.06), 0.0, gz))
        t74._beam_between(bm_g, Vector((sx * 0.14, 0.0, 0.20)),
                          Vector((sx * (leaf_w + 0.02), 0.0, 0.14 + leaf_h - 0.06)), 0.08, 0.07)
    t75._finish_local(f"{name}_GateLeaves", bm_g, t75.get_axis_timber_mat("weathered", "v"), root)

    # --- bridge deck between the piers, and a sign hung off it --------------
    _plank_deck(f"{name}_BridgeDeck", coll, root, 2 * (pier_x - 2.30) + 0.20, 3.10, top_z + 0.02,
                count=9, loc=(0.0, 0.0))
    t76._warped_sheet_v(f"{name}_Sign", coll, root, 4.20, 0.95, "T76_MustardOchre",
                        loc=(0.0, -1.60, top_z + 1.02), rot=(0.0, 0.0, 0.0),
                        profile="drape", rib_depth=0.008, rib_pitch=0.5,
                        bow=0.018, corner_curl=0.03, rng=rng, thickness=0.006)

    # --- wing fences running out from the piers -----------------------------
    for sx in (-1.0, 1.0):
        bm_f = bmesh.new()
        for k in range(6):
            py = 3.20 + k * 1.05
            t74._box(bm_f, (0.09, 0.09, 2.15), (sx * pier_x, py, 1.07))
        for zz in (0.30, 1.15, 2.05):
            t74._box(bm_f, (0.06, 5.30, 0.08), (sx * pier_x, 5.80, zz))
        t75._finish_local(f"{name}_Fence{sx:+.0f}", bm_f,
                          t75.get_axis_timber_mat("weathered", "v"), root)
        for k in range(3):
            _tarp(f"{name}_FenceTarpaulin{sx:+.0f}_{k}", coll, root, 1.70, 1.90,
                  (sx * (pier_x + 0.03), 3.85 + k * 1.85, 1.15), (0, 0, math.pi * 0.5),
                  mat="T76_TarpOchre" if k % 2 else "T76_PlasticDusty", bow=0.03, rng=rng)

    _spec_blocks(f"{name}_Stencil", coll, root, -pier_x - 0.9, 1.245, 1.75, 0.0)
    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
# 2. THREE-HIGH STACK with balconies, switchback stair and roof clutter
# ---------------------------------------------------------------------------
def build_container_stack_house(name: str = "ContainerStackHouse_T76", loc=(0, 0, 0),
                                rot_z: float = 0.0, seed: int = 1201):
    """Three levels, cross-stacked: two boxes side by side, one laid across them,
    a third set back on top, all served by an external switchback stair."""
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    level = CONTAINER_H + SKID_H          # 2.73 m per container level

    # --- ground: two boxes end to end form a 12.6 m long base --------------
    _hull(f"{name}_L1A", coll, root, (-3.30, 0.0), color="T76_SlateBlue", door=True, skids=True)
    _hull(f"{name}_L1B", coll, root, (3.30, 0.0), color="T76_IsoTeal", door=False, skids=True)

    # --- level 2: laid across the joint, cantilevering both ways -----------
    _hull(f"{name}_L2", coll, root, (0.0, 0.0), rot_z=math.pi * 0.5, z=level,
          color="T76_TangerineRust", door=True, skids=False)
    # Diagonal props from the ground boxes up to the cantilevered ends
    bm_p = bmesh.new()
    for sx in (-1.0, 1.0):
        t74._beam_between(bm_p, Vector((sx * 2.55, 0.0, 1.10)),
                          Vector((sx * 1.20, 0.0, level + 0.02)), 0.12, 0.14, bevel=0.004)
        t74._box(bm_p, (0.26, 0.24, 0.16), (sx * 1.16, 0.0, level - 0.06), bevel=0.006)
    t75._finish_local(f"{name}_Props", bm_p, t76.get_mat("T74_CorTen_Char"), root)

    # --- level 3: set back on the cross box, on four short posts -----------
    l3_z = 2 * level
    bm_l3 = bmesh.new()
    for px, py in ((-1.05, -1.05), (1.05, -1.05), (-1.05, 1.05), (1.05, 1.05)):
        t74._box(bm_l3, (0.20, 0.20, 0.22), (px + 0.90, py, l3_z - 0.11), bevel=0.006)
    t75._finish_local(f"{name}_L3Posts", bm_l3, t76.get_mat("T74_GalvBleach"), root)
    _hull(f"{name}_L3", coll, root, (0.90, 0.0), rot_z=0.015, z=l3_z,
          color="T76_BurntOrange", door=True, skids=False)
    roof3 = l3_z + CONTAINER_H

    # --- balcony along the +Y face of the cross box ------------------------
    bal_z = level + 0.02
    bm_b = bmesh.new()
    for px in (-2.55, 0.30, 3.15):
        t74._box(bm_b, (0.11, 0.11, bal_z), (px, 2.90, bal_z * 0.5), bevel=0.004)
    t74._box(bm_b, (6.70, 0.10, 0.10), (0.30, 2.90, bal_z - 0.10), bevel=0.004)
    t75._finish_local(f"{name}_BalconyPosts", bm_b, t75.get_axis_timber_mat("weathered", "v"), root)
    _plank_deck(f"{name}_Balcony", coll, root, 6.50, 1.05, bal_z + 0.02, count=5, loc=(0.30, 2.55))
    _rail(f"{name}_BalconyRail", coll, root, (-2.90, 3.02), (3.60, 3.02), bal_z + 0.05, 1.00)
    _rail(f"{name}_BalconyEndL", coll, root, (-2.90, 3.02), (-2.90, 2.02), bal_z + 0.05, 1.00)
    _rail(f"{name}_BalconyEndR", coll, root, (3.60, 3.02), (3.60, 2.02), bal_z + 0.05, 1.00)

    # --- circulation: ground -> balcony, balcony -> cross-box roof, ladder --
    _stair(f"{name}_Stair1", coll, root, (5.45, 3.05, 0.0), (3.75, 3.05, bal_z + 0.04), width=0.90)
    _stair(f"{name}_Stair2", coll, root, (3.30, 2.35, bal_z + 0.04),
           (-0.75, 2.35, 2 * level + 0.04), width=0.85)
    # landing on the cross-box roof where the stair arrives
    _plank_deck(f"{name}_Landing", coll, root, 1.30, 1.30, 2 * level + 0.04, count=4,
                loc=(-1.35, 2.10))
    _rail(f"{name}_LandingRail", coll, root, (-2.00, 2.10), (-2.00, 1.35), 2 * level + 0.06, 0.95)
    bm_lad = bmesh.new()
    for py in (0.55, 1.15):                     # hug the -X face of the top box
        t74._box(bm_lad, (0.06, 0.06, roof3 - 2 * level + 0.20),
                 (-2.22, py, (roof3 + 2 * level) * 0.5))
    for k in range(8):
        t74._box(bm_lad, (0.05, 0.62, 0.05), (-2.22, 0.85, 2 * level + 0.28 + k * 0.36))
    t75._finish_local(f"{name}_Ladder", bm_lad, t76.get_mat("T74_GalvBleach"), root)

    # --- roof deck on the top box, rails, dish, tarp -----------------------
    _plank_deck(f"{name}_RoofDeck", coll, root, 3.60, 2.10, roof3 + 0.04, count=8, loc=(0.60, 0.0))
    _rail(f"{name}_RoofRailA", coll, root, (-1.10, -1.10), (2.60, -1.10), roof3 + 0.06, 0.95)
    _rail(f"{name}_RoofRailB", coll, root, (-1.10, 1.10), (2.60, 1.10), roof3 + 0.06, 0.95)
    _rail(f"{name}_RoofRailC", coll, root, (2.60, -1.10), (2.60, 1.10), roof3 + 0.06, 0.95)
    _dish(f"{name}_Dish1", coll, root, 1.95, -0.62, roof3 + 0.04)
    _dish(f"{name}_Dish2", coll, root, -2.60, 0.90, 2 * level, size=0.50, yaw=1.4)
    _tarp(f"{name}_Tarp", coll, root, 2.40, 2.30, (-1.55, -0.20, roof3 + 0.30),
          (math.pi * 0.5, 0.04, 0.0), mat="T76_TarpBlue", bow=0.06, rng=rng)

    # --- awnings, laundry, steps ------------------------------------------
    _awning(f"{name}_AwningL1", coll, root, 2.10, -3.30, 1.24, 2.32, drop=0.34,
            mat="T76_BrickRedRoof", rng=rng)
    _awning(f"{name}_AwningL2", coll, root, 2.40, 1.20, 1.245, level + 2.32, drop=0.30,
            mat="T76_MustardOchre", rng=rng)
    bm_l = bmesh.new()
    t74._cyl(bm_l, 0.006, 4.60, (-0.90, 3.55, bal_z + 1.42), rot=(0, math.pi * 0.5, 0), segs=5)
    t75._finish_local(f"{name}_Line", bm_l, t75.get_axis_timber_mat("silvered", "h"), root)
    for i, (lx, mk) in enumerate(((-2.30, "T76_TarpOchre"), (-1.55, "T76_PlasticClear"),
                                  (-0.80, "T76_TarpBlue"), (0.05, "T76_PlasticDusty"))):
        _tarp(f"{name}_Cloth{i}", coll, root, 0.55, 0.62,
              (lx, 3.55, bal_z + 1.06), (0.02, 0.03, 0.0), mat=mk, bow=0.012, rng=rng)
    bm_s = bmesh.new()
    for sx in (-4.90, -1.70, 2.35):
        t74._box(bm_s, (1.00, 0.40, 0.16), (sx, 1.62, 0.16), bevel=0.005)
        t74._box(bm_s, (0.90, 0.34, 0.14), (sx, 1.64, 0.05), bevel=0.004)
    t75._finish_local(f"{name}_Steps", bm_s, t75.get_axis_timber_mat("weathered", "h"), root)
    _spec_blocks(f"{name}_Stencil", coll, root, -1.20, 1.245, 0.55, 0.0, rows=2)

    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
# 3. MARKET ROW: two boxes under a shared canopy with shopfronts
# ---------------------------------------------------------------------------
def build_container_market_row(name: str = "ContainerMarket_T76", loc=(0, 0, 0),
                               rot_z: float = 0.0, seed: int = 1301):
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)

    # Two boxes end to end with a 1.6 m alley, doors facing the street (+Y)
    for i, (px, key) in enumerate(((-3.85, "T76_ForestGreen"), (3.85, "T76_MustardOchre"))):
        _hull(f"{name}_Shop{i}", coll, root, (px, 0.0), color=key, door=True, skids=True)

    # Shared canopy on the street side, carried on fence-post columns
    bm = bmesh.new()
    for px in (-6.60, -1.10, 1.10, 6.60):
        t74._box(bm, (0.12, 0.12, 2.58), (px, 2.52, 1.29), bevel=0.004)
        t74._beam_between(bm, Vector((px, 2.52, 2.54)), Vector((px, 1.10, 2.80)), 0.09, 0.11)
    t74._box(bm, (13.40, 0.10, 0.10), (0.0, 2.52, 2.56), bevel=0.004)
    t75._finish_local(f"{name}_CanopyFrame", bm, t75.get_axis_timber_mat("weathered", "v"), root)
    # Four lapped sheets make one canopy running the length of the row, each
    # one pitching down off the container tops toward the street posts.
    for i, mk in enumerate(("T76_BrickRedRoof", "T76_SlateBlue",
                            "T76_TarpOchre", "T76_IsoCyan")):
        t76._warped_sheet_v(f"{name}_Canopy{i}", coll, root, 3.52, 2.10, mk,
                            loc=(-5.16 + i * 3.44, 1.62, 2.74),
                            rot=(math.pi * 0.5 - 0.17, 0.0, 0.0),
                            profile="sinusoid", rib_depth=0.026, rib_pitch=0.14,
                            bow=0.010, corner_curl=0.012, rng=rng)
    # A slack tarp over the alley end of the canopy
    _tarp(f"{name}_CanopyTarp", coll, root, 2.10, 2.20, (0.0, 1.62, 2.82),
          (math.pi * 0.5 - 0.17, 0.0, 0.0), mat="T76_TarpBlue", bow=0.04, rng=rng)

    # Shopfronts: counters, awnings and a serving hatch cut through each door panel
    _awning(f"{name}_AwnA", coll, root, 2.80, -3.85, 1.24, 2.20, drop=0.36,
            mat="T76_TarpBlue", rng=rng)
    _awning(f"{name}_AwnB", coll, root, 2.80, 3.85, 1.24, 2.20, drop=0.36,
            mat="T76_TarpOchre", rng=rng)
    bm_c = bmesh.new()
    for px in (-3.85, 3.85):
        t74._box(bm_c, (2.60, 0.62, 0.10), (px, 2.05, 1.05), bevel=0.004)
        for sx in (-1.10, 1.10):
            t74._box(bm_c, (0.10, 0.10, 1.02), (px + sx, 2.05, 0.51))
        t74._box(bm_c, (2.10, 0.50, 0.05), (px, 2.05, 1.44), rot=(-0.22, 0, 0))
    t75._finish_local(f"{name}_Counters", bm_c, t75.get_axis_timber_mat("silvered", "h"), root)

    # Signboards over each unit plus a chalked price board at the alley mouth
    for px, key in ((-3.85, "T76_TarpBlue"), (3.85, "T76_MustardOchre")):
        t76._warped_sheet_v(f"{name}_Sign{px:+.0f}", coll, root, 2.40, 0.72, key,
                            loc=(px, 1.30, 2.78), rot=(math.pi * 0.5, 0.0, 0.0),
                            profile="drape", rib_depth=0.006, rib_pitch=0.5,
                            bow=0.012, corner_curl=0.02, rng=rng, thickness=0.005)
    _spec_blocks(f"{name}_Stencil", coll, root, -1.35, 1.245, 0.60, 0.0, rows=2)

    # The alley: decked floor, tarp shade and a stack of crates at the back
    _plank_deck(f"{name}_AlleyDeck", coll, root, 1.55, 2.30, 0.16, count=7, loc=(0.0, 0.35))
    _tarp(f"{name}_AlleyTarp", coll, root, 1.70, 2.60, (0.0, 0.35, 3.05),
          (math.pi * 0.5, 0.0, math.pi * 0.5), mat="T76_TarpBlue", bow=0.04, rng=rng)
    bm_cr = bmesh.new()
    for i in range(5):
        t74._box(bm_cr, (0.52, 0.52, 0.40),
                 (-0.45 + (i % 3) * 0.56, -0.55 + (i // 3) * 0.56, 0.36 + (i // 3) * 0.40),
                 rot=(0, 0, 0.06 * i), bevel=0.01)
    t75._finish_local(f"{name}_Crates", bm_cr, t75.get_axis_timber_mat("dry_pine", "h"), root)

    # Roof: plank deck over one unit, blue tarp over the other, dish and rail
    cap = CONTAINER_H + SKID_H + 0.02
    _plank_deck(f"{name}_RoofDeck", coll, root, 2.20, 3.10, cap, count=8, loc=(-3.85, 0.30))
    _tarp(f"{name}_RoofTarp", coll, root, 2.30, 4.20, (3.85, 0.10, cap + 0.22),
          (math.pi * 0.5, 0.03, math.pi * 0.5), mat="T76_TarpOchre", bow=0.05, rng=rng)
    _rail(f"{name}_RoofRail", coll, root, (-5.00, 1.20), (-2.70, 1.20), cap, 0.90)
    _dish(f"{name}_Dish", coll, root, -4.60, -0.80, cap, size=0.55, yaw=0.9)
    _lamp_post(f"{name}_Lamp", coll, root, 6.90, 2.20, height=4.9, arm=-1.10)

    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
# 4. FRAME CAMP: X-braced steel portal carrying stacked boxes over a fire pit
# ---------------------------------------------------------------------------
def build_container_fire_camp(name: str = "ContainerCamp_T76", loc=(0, 0, 0), rot_z: float = 0.0,
                              seed: int = 1401):
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)

    # --- X-braced portal frame, 11 m wide and 5.4 m tall -------------------
    span_x, frame_y, frame_h = 5.10, 3.05, 4.35
    bm = bmesh.new()
    for sx in (-1.0, 1.0):
        for py in (-frame_y, frame_y):
            t74._box(bm, (0.24, 0.24, frame_h), (sx * span_x, py, frame_h * 0.5), bevel=0.01)
            t74._box(bm, (0.62, 0.62, 0.22), (sx * span_x, py, 0.11), bevel=0.012)
        # X bracing in each side bay
        for z0b, z1b in ((0.30, frame_h - 0.30),):
            t74._beam_between(bm, Vector((sx * span_x, -frame_y, z0b)),
                              Vector((sx * span_x, frame_y, z1b)), 0.10, 0.10)
            t74._beam_between(bm, Vector((sx * span_x, frame_y, z0b)),
                              Vector((sx * span_x, -frame_y, z1b)), 0.10, 0.10)
    for py in (-frame_y, frame_y):
        t74._box(bm, (2 * span_x + 0.30, 0.26, 0.30), (0.0, py, frame_h), bevel=0.01)
        if py < 0:                      # keep the +Y bay open so the fire reads
            t74._box(bm, (2 * span_x + 0.30, 0.20, 0.18), (0.0, py, frame_h * 0.52), bevel=0.008)
    for k in range(7):
        px = -span_x + k * (2 * span_x / 6)
        t74._box(bm, (0.18, 2 * frame_y, 0.18), (px, 0.0, frame_h + 0.16), bevel=0.008)
    t75._finish_local(f"{name}_Frame", bm, t76.get_mat("T74_CorTen_Char"), root)

    # --- boxes carried by the frame ---------------------------------------
    big_z = frame_h + 0.30
    _hull(f"{name}_Upper", coll, root, (-0.90, 0.0), rot_z=0.0, z=big_z,
          color="T76_TangerineRust", door=True, skids=True)
    # A second box laid across the first: the pile the camp is built around
    _hull(f"{name}_UpperB", coll, root, (0.40, 0.10), rot_z=math.pi * 0.5 + 0.03,
          z=big_z + CONTAINER_H + SKID_H, color="T76_SlateBlue", door=False, skids=True)
    # Ground boxes either side, one turned to make a windbreak
    _hull(f"{name}_GroundL", coll, root, (-6.10, 1.10), rot_z=math.pi * 0.5, z=0.0,
          color="T76_IsoTeal", door=False, skids=True)
    _hull(f"{name}_GroundR", coll, root, (6.20, -1.20), rot_z=math.pi * 0.5 + 0.05, z=0.0,
          color="T76_BurntOrange", door=True, skids=True)

    # --- deck between the boxes over the fire, with rails ------------------
    deck_z = big_z + 2 * (CONTAINER_H + SKID_H) + 0.04
    _plank_deck(f"{name}_UpperDeck", coll, root, 2.20, 3.20, deck_z, count=8, loc=(0.40, 0.10))
    _rail(f"{name}_DeckRail", coll, root, (-0.60, -1.45), (1.40, -1.45), deck_z, 0.92)
    _rail(f"{name}_DeckRailB", coll, root, (-0.60, 1.60), (1.40, 1.60), deck_z, 0.92)

    # --- campfire, seating and washing line under the frame ----------------
    fire = Vector((0.0, 1.95, 0.0))
    bm_f = bmesh.new()
    t74._cyl(bm_f, 0.88, 0.12, (fire.x, fire.y, 0.06), segs=16)
    for k in range(14):
        a = 2 * math.pi * k / 14
        t74._box(bm_f, (0.20, 0.15, 0.13), (fire.x + math.cos(a) * 0.92, fire.y + math.sin(a) * 0.92, 0.07),
                 rot=(0, 0, a), bevel=0.012)
    t75._finish_local(f"{name}_FireRing", bm_f, t76.get_mat("T74_CorTen_Char"), root)
    bm_w = bmesh.new()
    for k in range(7):
        a = 2 * math.pi * k / 7 + 0.25
        t74._cyl(bm_w, 0.070, 1.05, (fire.x, fire.y, 0.30),
                 rot=(math.radians(66), 0, a), segs=6)
    t75._finish_local(f"{name}_Firewood", bm_w, t76.get_mat("T74_CorTen_Sienna"), root)
    # ember glow: a warm point light inside the ring, the only practical light in the basin
    lamp = bpy.data.lights.new(f"{name}_FireLight", type="POINT")
    lamp.energy = 1300.0
    lamp.color = (1.0, 0.52, 0.20)
    lamp.shadow_soft_size = 0.70
    lamp_obj = bpy.data.objects.new(f"{name}_FireLight", lamp)
    lamp_obj.parent = root
    lamp_obj.location = (fire.x, fire.y, 0.62)
    # glowing embers under the logs
    bm_em = bmesh.new()
    for k in range(6):
        a = 2 * math.pi * k / 6 + 0.4
        t74._box(bm_em, (0.22, 0.16, 0.10),
                 (fire.x + math.cos(a) * 0.30, fire.y + math.sin(a) * 0.30, 0.13),
                 rot=(0, 0, a), bevel=0.01)
    t75._finish_local(f"{name}_Embers", bm_em, _ember_material(), root)
    coll.objects.link(lamp_obj)

    bm_s = bmesh.new()
    for a in (0.5, 2.4, 4.3):
        sx, sy = fire.x + math.cos(a) * 1.95, fire.y + math.sin(a) * 1.95
        t74._box(bm_s, (0.46, 1.10, 0.36), (sx, sy, 0.18), rot=(0, 0, a + math.pi * 0.5), bevel=0.01)
    t75._finish_local(f"{name}_Seating", bm_s, t75.get_axis_timber_mat("weathered", "h"), root)

    bm_p = bmesh.new()
    for px in (-2.40, 2.40):
        t74._box(bm_p, (0.10, 0.10, 2.60), (px, -2.30, 1.30), bevel=0.004)
    t74._cyl(bm_p, 0.006, 4.85, (0.0, -2.30, 2.52), rot=(0, math.pi * 0.5, 0), segs=5)
    t75._finish_local(f"{name}_WashPoles", bm_p, t75.get_axis_timber_mat("weathered", "v"), root)
    for i, mk in enumerate(("T76_TarpOchre", "T76_PlasticDusty", "T76_TarpBlue", "T76_PlasticClear")):
        _tarp(f"{name}_Cloth{i}", coll, root, 0.52, 0.60,
              (-1.80 + i * 1.20, -2.30, 2.18), (0.02, 0.02, 0.0), mat=mk, bow=0.012, rng=rng)

    # --- tarps over the frame and the boxes, plus a lamp for the yard ------
    _tarp(f"{name}_FrameTarp", coll, root, 3.80, 6.30, (-3.10, 0.0, frame_h + 0.24),
          (math.pi * 0.5, 0.06, 0.0), mat="T76_TarpBlue", bow=0.07, rng=rng)
    _tarp(f"{name}_PileTarp", coll, root, 4.60, 3.20, (0.40, 0.10, big_z + CONTAINER_H + SKID_H * 2 + 0.28),
          (math.pi * 0.5, -0.03, math.pi * 0.5), mat="T76_TarpOchre", bow=0.06, rng=rng)
    _lamp_post(f"{name}_Lamp", coll, root, 5.90, 2.60, height=7.4, arm=-1.20)
    _dish(f"{name}_Dish", coll, root, 0.60, -0.40, deck_z, size=0.52, yaw=-0.6)
    _spec_blocks(f"{name}_Stencil", coll, root, -3.60, 1.30, 0.75, 0.0, rows=2)

    t76._orient_sheet_normals(root)
    return root, coll


BUILDERS = {
    "gate": build_container_gate_shack,
    "stack": build_container_stack_house,
    "market": build_container_market_row,
    "camp": build_container_fire_camp,
}

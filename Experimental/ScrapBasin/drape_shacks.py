"""Draped-plastic shack set: sheeting solved outside Blender, baked in here.

The T76 plastic builds placed every sheet as a parametrically warped panel.  Even
tuned to the edge of what a panel can do, that reads as boards standing next to a
building: the material is stiff, it does not sag, it does not gather at a knot and
it does not hang free at the hem.  This module keeps the same scrap-basin shack
bones but hangs the skin the way the reference photographs show it:

    the drape is computed by ``cloth_sim.py`` (numpy position-based dynamics),
    and only the settled vertices are turned into meshes here.

So Blender never simulates anything: it receives baked grids.  Everything the
solver needs -- pins at the ridge and at the lashings, half-space colliders for
the wall faces, pitched slabs for the roof, boxes for battens, tyres and stones --
is declared in ``_colliders``/``_sheet`` alongside the geometry it protects.

Four wraps of the same shack:

    drape      one oversize tarp over the roof, weighted with a tyre; wall
               curtains knotted round the posts, hems floating off the dirt
    swag       a sheet strung eave to eave across the gable end and left slack,
               so it falls into deep catenaries with torn tails
    patchwork  lapped panels nailed flat, a banner, a curtain in the door, a
               stone-weighted skirt
    annex      the roof tarp laced down, plus a lean-to wrapped ridge to dirt

Modes: ``dwrap``, ``dswag``, ``dpatch``, ``dannex``, ``dtown`` (all four in one
basin).  Solutions are cached in /tmp/drape_cache so re-renders are cheap; a
cache entry is only reused if its grid layout still matches the design.

Headless, from the repo root::

    SHACK_T78_MODE=dwrap \
      LD_LIBRARY_PATH=/tmp/bpy-stubs:/usr/local/lib/python3.11/dist-packages/bpy/lib \
      python3 /tmp/run_t78.py

``SHACK_T78_FAST=1`` renders an 8-sample 900x560 check instead, and
``SHACK_T78_CAM="x,y,z;tx,ty,tz;lens"`` overrides the camera.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import sys

import numpy as np

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import cloth_sim as cs                                        # noqa: E402
import shack_t74 as t74                                       # noqa: E402
import shack_variants_t75 as t75                              # noqa: E402
import shack_variants_t76 as t76                              # noqa: E402

get_mat = t76.get_mat
_finish_local = t75._finish_local

# ---------------------------------------------------------------- dimensions
W, D, H, Z0 = 4.60, 3.60, 2.30, 0.20
PITCH = math.radians(34.0)
PT = math.tan(PITCH)
RIDGE = Z0 + H + (D * 0.5 + 0.30) * PT          # 3.916
EAVE_U = D * 0.5 + 0.34                          # eave overhang, horizontal run
GY = D * 0.5 + 0.035
GX = W * 0.5 + 0.035
ANNEX_RUN, ANNEX_RISE = 1.10, 0.44              # lean-to on the -X end
AX = -W * 0.5 - ANNEX_RUN

CACHE_DIR = "/tmp/drape_cache"
CACHE_VER = 17

PLASTIC = "T76_PlasticClear"
DUSTY = "T76_PlasticDusty"
BLUE = "T76_TarpBlue"
OCHRE = "T76_TarpOchre"


# ===========================================================================
#  SHEET -> MESH
# ===========================================================================
def _sheet_mesh(name: str, coll, parent, P: np.ndarray, mat_key: str,
                thickness: float = 0.0018, tear=None, smooth: bool = True):
    """Bake one settled grid into a thin two-sided shell.

    Both skins are built with outward winding, so no normal pass is needed: the
    sheet is lit correctly from either side, which matters because a draped
    curtain is seen from both.
    """
    nv, nu = P.shape[0] - 1, P.shape[1] - 1
    uu = np.linspace(0.0, 1.0, nu + 1)[None, :]
    vv = np.linspace(0.0, 1.0, nv + 1)[:, None]
    P = P.copy()
    P[..., 0] += 0.0032 * np.sin(37.0 * uu * math.pi + 11.0 * vv)
    P[..., 2] += 0.0026 * np.sin(29.0 * vv * math.pi + 7.0 * uu)
    du = np.gradient(P, axis=1)
    dv = np.gradient(P, axis=0)
    nrm = np.cross(du, dv)
    ln = np.linalg.norm(nrm, axis=2)
    ln[ln < 1e-12] = 1.0
    nrm /= ln[..., None]

    bm = bmesh.new()
    half = thickness * 0.5
    front = [[bm.verts.new(Vector(P[j, i] + nrm[j, i] * half)) for i in range(nu + 1)]
             for j in range(nv + 1)]
    back = [[bm.verts.new(Vector(P[j, i] - nrm[j, i] * half)) for i in range(nu + 1)]
            for j in range(nv + 1)]
    kept = 0
    for j in range(nv):
        for i in range(nu):
            uc, vc = (i + 0.5) / nu, (j + 0.5) / nv
            if tear is not None and vc > 1.0 - tear(uc):
                continue
            bm.faces.new((front[j][i], front[j][i + 1], front[j + 1][i + 1], front[j + 1][i]))
            bm.faces.new((back[j][i + 1], back[j][i], back[j + 1][i], back[j + 1][i + 1]))
            kept += 1
    # rim, so the sheet has a visible cut edge instead of a zero-thickness line
    for i in range(nu):
        if tear is not None and (0.5 / nv) < tear((i + 0.5) / nu):
            continue
        bm.faces.new((front[0][i + 1], front[0][i], back[0][i], back[0][i + 1]))
    for i in range(nu):
        if tear is not None and ((nv - 0.5) / nv) > 1.0 - tear((i + 0.5) / nu):
            continue
        bm.faces.new((front[nv][i], front[nv][i + 1], back[nv][i + 1], back[nv][i]))
    for j in range(nv):
        if tear is not None and ((j + 0.5) / nv) > 1.0 - tear(0.0):
            continue
        bm.faces.new((front[j][0], front[j + 1][0], back[j + 1][0], back[j][0]))
    for j in range(nv):
        if tear is not None and ((j + 0.5) / nv) > 1.0 - tear(1.0):
            continue
        bm.faces.new((front[j + 1][nu], back[j + 1][nu], back[j][nu], front[j][nu]))
    bm.normal_update()
    if not bm.faces:
        bm.free()
        return None
    return _finish_local(name, bm, get_mat(mat_key), parent, smooth=smooth)


# ===========================================================================
#  BASE STRUCTURE (timber frame, corrugated under-skin, deck, stoep, annex)
# ===========================================================================
def _base_structure(name: str, root, with_annex: bool = False) -> dict:
    # ---- frame
    bm_f = bmesh.new()
    for sx in (-1.95, -0.65, 0.65, 1.95):
        t74._box(bm_f, (0.16, D + 0.22, 0.20), (sx, 0.0, 0.10), bevel=0.006)
    for px in (-W * 0.5 + 0.08, -0.03, W * 0.5 - 0.08):
        for py in (-D * 0.5 + 0.08, D * 0.5 - 0.08):
            t74._box(bm_f, (0.12, 0.12, H), (px, py, Z0 + H * 0.5), bevel=0.005)
    for gz in (Z0 + 0.62, Z0 + 1.46, Z0 + H - 0.05):
        for py in (-D * 0.5 + 0.08, D * 0.5 - 0.08):
            t74._box(bm_f, (W - 0.18, 0.09, 0.09), (0.0, py, gz))
        for px in (-W * 0.5 + 0.08, W * 0.5 - 0.08):
            t74._box(bm_f, (0.09, D - 0.18, 0.09), (px, 0.0, gz))
    for rx in (-2.10, -1.05, 0.0, 1.05, 2.10):
        for sy in (1.0, -1.0):
            t74._beam_between(bm_f, Vector((rx, sy * (D * 0.5 + 0.34), Z0 + H - 0.06)),
                              Vector((rx, 0.0, RIDGE)), 0.07, 0.12)
    t74._box(bm_f, (W + 0.52, 0.09, 0.11), (0.0, 0.0, RIDGE - 0.02), bevel=0.004)
    for sy in (-1.0, 1.0):
        py = sy * (D * 0.25 + 0.10)
        t74._box(bm_f, (W + 0.40, 0.07, 0.06), (0.0, py, RIDGE - abs(py) * PT - 0.055))
    if with_annex:
        for ay in (-1.28, 0.0, 1.28):
            t74._box(bm_f, (0.10, 0.10, 1.52), (AX, ay, Z0 + 0.76), bevel=0.004)
        t74._box(bm_f, (0.09, 2.66, 0.09), (AX, 0.0, Z0 + 1.52), bevel=0.004)
        t74._beam_between(bm_f, Vector((AX, 0.0, Z0 + 1.52)), Vector((-W * 0.5, 0.0, Z0 + 1.96)),
                          0.09, 0.11)
        for ay in (-1.30, 1.30):
            t74._beam_between(bm_f, Vector((AX, ay, Z0 + 1.52)),
                              Vector((-W * 0.5, ay, Z0 + 1.96)), 0.07, 0.09)
    _finish_local(f"{name}_Frame", bm_f, t75.get_axis_timber_mat("weathered", "v"), root)

    # ---- studs outside the iron: the plastic hangs on these, not on the wall
    bm_s = bmesh.new()
    for px in (-1.52, 0.0, 1.52):
        for py in (-(D * 0.5 + 0.030), (D * 0.5 + 0.030)):
            t74._box(bm_s, (0.075, 0.055, H + 0.02), (px, py, Z0 + H * 0.5), bevel=0.003)
    for py in (-1.10, 1.10):
        for px in (-(W * 0.5 + 0.030), (W * 0.5 + 0.030)):
            t74._box(bm_s, (0.055, 0.075, H + 0.02), (px, py, Z0 + H * 0.5), bevel=0.003)
    for gz in (Z0 + 1.05, Z0 + 1.95):
        for py in (-(D * 0.5 + 0.030), (D * 0.5 + 0.030)):
            t74._box(bm_s, (W + 0.10, 0.045, 0.075), (0.0, py, gz), bevel=0.003)
    _finish_local(f"{name}_FaceStuds", bm_s, t75.get_axis_timber_mat("weathered", "v"), root)

    # ---- deck, stoep, steps
    bm_fl = bmesh.new()
    for jx in [-2.05 + i * 0.68 for i in range(7)]:
        t74._box(bm_fl, (0.08, D - 0.06, 0.11), (jx, 0.0, Z0 - 0.065), bevel=0.003)
    for i in range(14):
        py = -(D * 0.5 - 0.10) + 0.12 + i * 0.24
        t74._box(bm_fl, (W - 0.06, 0.235, 0.04), (0.0, py, Z0 - 0.020), bevel=0.002)
    _finish_local(f"{name}_FloorDeck", bm_fl, t75.get_axis_timber_mat("silvered", "h"), root)

    bm_sp = bmesh.new()
    t74._box(bm_sp, (0.92, 0.36, 0.15), (0.84, D * 0.5 + 0.34, 0.16), bevel=0.004)
    t74._box(bm_sp, (0.86, 0.32, 0.13), (0.84, D * 0.5 + 0.36, 0.05), bevel=0.003)
    _finish_local(f"{name}_EntryStep", bm_sp, t75.get_axis_timber_mat("weathered", "h"), root)
    return {}


def _corr_wall(name: str, root, length: float, height: float, origin: Vector, yaw: float,
               openings: list[tuple], mats: list[str], rng, segs: int = 5) -> None:
    """Corrugated wall built from overlapping strips, with real door/window holes."""
    wm = Euler((0, 0, yaw), "XYZ").to_matrix()

    def tw(u, v, z):
        return origin + wm @ Vector((u, v, z))

    xs = [-length * 0.5 + i * (length / segs) for i in range(segs + 1)]
    for i in range(segs):
        u0, u1 = xs[i], xs[i + 1]
        spans = [(0.0, height)]
        for ou0, ou1, oz0, oz1 in openings:
            if min(u1, ou1) - max(u0, ou0) > 0.08:
                nxt = []
                for s0, s1 in spans:
                    if s1 <= oz0 or s0 >= oz1:
                        nxt.append((s0, s1))
                    else:
                        if s0 < oz0:
                            nxt.append((s0, oz0))
                        if s1 > oz1:
                            nxt.append((oz1, s1))
                spans = nxt
        for j, (s0, s1) in enumerate(spans):
            if s1 - s0 < 0.14:
                continue
            cu, cz = (u0 + u1) * 0.5, (s0 + s1) * 0.5
            t76._warped_sheet_v(
                f"{name}_S{i}_{j}", [], root, width=(u1 - u0) + 0.09, height=(s1 - s0) + 0.05,
                mat_key=rng.choice(mats), loc=tw(cu, 0.014 + (i % 2) * 0.015, cz),
                rot=((rng.random() - 0.5) * 0.012, (rng.random() - 0.5) * 0.014, yaw),
                horizontal=False, profile="sinusoid", rib_depth=0.034, rib_pitch=0.140,
                bow=0.010, corner_curl=0.012, rng=rng, thickness=0.0025)


def _corrugated_shell(name: str, root, rng=None, front_openings=None, palette=None) -> None:
    """The shack's own skin: corrugated walls with real openings, gables, iron roof.

    The plastic is an *addition* to this, not a replacement: where the sheeting
    stops, the shack has to still look like a shack.
    """
    import random
    rng = rng or random.Random(77)
    pal = palette or ["T74_CorTen_Char", "T74_GalvBleach", "T76_SlateBlue", "T74_CorTen_Sienna",
                      "T76_MustardOchre"]
    fo = front_openings if front_openings is not None else [(-1.30, -0.35, 0.0, 2.02),
                                                            (0.62, 1.82, 1.02, 1.86)]
    _corr_wall(f"{name}_CorrF", root, W + 0.10, H + 0.06, Vector((0.0, D * 0.5 + 0.005, Z0)),
               0.0, fo, pal, rng)
    _corr_wall(f"{name}_CorrB", root, W + 0.10, H + 0.06, Vector((0.0, -D * 0.5 - 0.005, Z0)),
               math.pi, [(-1.05, 0.25, 1.12, 1.86)], pal, rng)
    _corr_wall(f"{name}_CorrL", root, D + 0.06, H + 0.06, Vector((-W * 0.5 - 0.005, 0.0, Z0)),
               math.pi * 0.5, [(-0.50, 0.55, 1.08, 1.80)], pal, rng)
    _corr_wall(f"{name}_CorrR", root, D + 0.06, H + 0.06, Vector((W * 0.5 + 0.005, 0.0, Z0)),
               -math.pi * 0.5, [], pal, rng)

    # gable triangles above the eave: built as exact plates, because bisecting a
    # ribbed sheet leaves a saw-tooth edge along both roof lines
    y_e = D * 0.5 + 0.30
    z_e = Z0 + H - 0.03
    tri = [(-y_e, z_e), (y_e, z_e), (0.0, RIDGE + 0.015)]
    for sx, tag in ((W * 0.5, "R"), (-W * 0.5, "L")):
        bm_g = bmesh.new()
        t = 0.004 * (1.0 if sx > 0 else -1.0)
        f = [bm_g.verts.new((sx + t, y, z)) for y, z in tri]
        b = [bm_g.verts.new((sx - t, y, z)) for y, z in tri]
        bm_g.faces.new(f)
        bm_g.faces.new(tuple(reversed(b)))
        for i in range(3):
            j = (i + 1) % 3
            bm_g.faces.new((f[i], f[j], b[j], b[i]))
        _finish_local(f"{name}_Gable{tag}", bm_g, get_mat("T74_CorTen_Char"), root)
    half = (EAVE_U + 0.06) / math.cos(PITCH)
    for sy in (1.0, -1.0):
        mid = (EAVE_U + 0.06) * 0.5
        t76._warped_sheet_v(f"{name}_RoofIron{'F' if sy > 0 else 'B'}", [], root, W + 0.26, half,
                            rng.choice(["T74_GalvBleach", "T74_CorTen_Sienna"]),
                            loc=(0.0, sy * mid, RIDGE - mid * PT - 0.014),
                            rot=(math.pi * 0.5 - sy * PITCH, 0, 0), profile="sinusoid",
                            rib_depth=0.028, rib_pitch=0.145, bow=0.004, corner_curl=0.0,
                            thickness=0.0025)

    # dark interior mass, so a doorway reads as a way in rather than a decal
    bm_in = bmesh.new()
    t74._box(bm_in, (W - 0.24, D - 0.24, H * 0.94), (0.0, 0.0, Z0 + H * 0.47))
    _finish_local(f"{name}_Interior", bm_in, get_mat("T74_CorTen_Dark"), root)

    # folded corner trim + a couple of bolted armour plates
    bm_tr = bmesh.new()
    for cx in (-W * 0.5, W * 0.5):
        for cy in (-D * 0.5, D * 0.5):
            t74._box(bm_tr, (0.13, 0.13, H + 0.03), (cx, cy, Z0 + H * 0.5))
    _finish_local(f"{name}_CornerCaps", bm_tr, get_mat("T74_CorTen_Char"), root)

    bm_p = bmesh.new()
    t74._box(bm_p, (0.82, 0.020, 0.62), (1.35, D * 0.5 + 0.055, Z0 + 1.45), rot=(0, 0.20, 0))
    t74._box(bm_p, (0.66, 0.020, 0.50), (1.05, D * 0.5 + 0.075, Z0 + 1.10), rot=(0, -0.26, 0))
    _finish_local(f"{name}_Armour", bm_p, get_mat(rng.choice(["T76_CobaltPatch",
                                                             "T76_MustardOchre",
                                                             "T76_MintPatina"])), root)


# ===========================================================================
#  COLLIDERS
# ===========================================================================
def _colliders(dr: cs.Drape, with_annex: bool = False, tyre=None) -> None:
    dr.planes.append(cs.Rect((0, 0, 0.0), (0, 0, 1), friction=0.75, depth=1e9))
    dr.boxes.append(cs.Box((0, 0, Z0 - 0.06), (W * 0.5, D * 0.5, 0.09), friction=0.65))
    # wall faces, on the outside of the proud studs
    face = 0.058
    dr.planes.append(cs.Rect((0, D * 0.5 + face, Z0 + H * 0.5), (0, 1, 0), half_u=GX,
                             half_v=H * 0.5 + 0.45, friction=0.30, depth=0.30))
    dr.planes.append(cs.Rect((0, -D * 0.5 - face, Z0 + H * 0.5), (0, -1, 0), half_u=GX,
                             half_v=H * 0.5 + 0.45, friction=0.30, depth=0.30))
    for sx in (1.0, -1.0):
        dr.planes.append(cs.Rect((sx * (W * 0.5 + face), 0, Z0 + H * 0.5), (sx, 0, 0),
                                 u=(0, 1, 0), half_u=D * 0.5 + 0.05, half_v=H * 0.5 + 0.45,
                                 friction=0.30, depth=0.30))
    # roof: pitched slabs whose top face is the roof plane, plus the battens
    for sy in (1.0, -1.0):
        n_slope = (0.0, sy * PT, 1.0)
        dr.planes.append(cs.Rect((0.0, 0.0, RIDGE), n_slope, u=(1, 0, 0),
                                 half_u=W * 0.5 + 0.10,
                                 half_v=(EAVE_U - 0.03) / math.cos(PITCH),
                                 friction=0.95, depth=0.065))
        for rx in (-2.10, -1.05, 0.0, 1.05, 2.10):
            dr.boxes.append(cs.Box((rx, sy * 1.02, RIDGE - 1.02 * PT + 0.022),
                                   (0.045, 1.55, 0.022), yaw=0.0 if sy > 0 else math.pi,
                                   pitch=-PITCH, friction=0.75))
    # corner posts, so a knotted sheet gathers around something solid
    for px in (-W * 0.5, W * 0.5):
        for py in (-D * 0.5, D * 0.5):
            dr.cyls.append(cs.Cyl((px, py), 0.075, Z0, Z0 + H, friction=0.5))
    if tyre is not None:
        cx, cy, cz, r = tyre
        dr.boxes.append(cs.Box((cx, cy, cz), (r, r, 0.075), pitch=-PITCH, friction=0.85))
    if with_annex:
        # lean-to roof plane and its posts
        run, rise = ANNEX_RUN, ANNEX_RISE
        mid_x = (AX + (-W * 0.5)) * 0.5
        nrm = np.array([math.sin(math.atan2(rise, run)), 0.0, -math.cos(math.atan2(rise, run))])
        dr.planes.append(cs.Rect((mid_x, 0.0, Z0 + 1.74 + rise * 0.5), (nrm[0], 0.0, nrm[2]),
                                 u=(0, 1, 0), half_u=1.55, half_v=(math.hypot(run, rise) * 0.5 + 0.12),
                                 friction=0.85, depth=0.10))
        for ay in (-1.28, 1.28):
            dr.cyls.append(cs.Cyl((AX, ay), 0.06, Z0, Z0 + 1.55, friction=0.4))


# ===========================================================================
#  SHEETS
# ===========================================================================
def _wall_sheet(dr: cs.Drape, side: str, a0: float, a1: float, ztop: float, zbot: float,
                slack: float = 0.20, off: float = 0.078, ripple: float = 0.075,
                nu: int = 44, nv: int = 30, tag: str = "wall", pins_top: float = 0.02,
                hang_out: float = 0.0) -> int:
    """A sheet hung from the eave line and left to fall, with spare material in it."""
    width = (a1 - a0) * (1.0 + slack)
    amid = (a0 + a1) * 0.5

    def fn(u, v):
        a = amid + (u - 0.5) * width
        z = ztop - v * (ztop - zbot)
        # folds are gathered at the top and relax toward the hem
        fade = 1.0 - 0.35 * v
        o = (off + ripple * math.sin(u * math.pi * 3.3 + 0.7) * fade
             + 0.030 * math.sin(u * math.pi * 7.1 + 2.1) * fade
             + 0.018 * math.sin(u * math.pi * 13.0 + 0.4) * fade + hang_out * v)
        if side == "+y":
            return (a, D * 0.5 + o, z)
        if side == "-y":
            return (a, -(D * 0.5 + o), z)
        if side == "+x":
            return (W * 0.5 + o, a, z)
        return (-(W * 0.5 + o), a, z)

    return dr.grid(fn, nu, nv, pins=lambda u, v: v < pins_top, name=tag, thickness=0.0018)


def _gable_sheet(dr: cs.Drape, side: str, slack: float = 0.16, off: float = 0.055,
                 tag: str = "Gable", nu: int = 26, nv: int = 34) -> int:
    """The sheet that closes a gable: hung from the ridge, pinned at the eave corners."""
    z_eave = Z0 + H - 0.02
    height = (RIDGE - z_eave) * (1.0 + slack)
    span = (D + 0.16) * (1.0 + slack * 0.6)

    def fn(u, v):
        a = (v - 0.5) * span
        z = RIDGE + 0.02 - u * height
        o = off + 0.030 * math.sin(v * math.pi * 3.0) * (0.3 + 0.7 * u)
        return ((W * 0.5 + o, a, z) if side == "+x" else (-(W * 0.5 + o), a, z))

    gi = dr.grid(fn, nu, nv, pins=lambda u, v: u < 0.02 or (u > 0.97 and (v < 0.05 or v > 0.95)),
                 name=tag, thickness=0.0018)
    return gi


def _roof_panel(dr: cs.Drape, sy: float, tag: str, over: float = 0.26,
                lift: float = 0.050) -> int:
    """One tarp per roof pitch: laid from just over the ridge to past the eave.

    A single sheet carried across the ridge always ends up with a roll of surplus
    material either side of the apex (it buckles where the surface turns over
    itself).  Two panels, each lying flat on its own slope, plus a ridge cap
    draped over the seam, is both what people actually do and what the solver
    can hold: no buckling, no sausages standing on the roof.
    """
    u1 = EAVE_U + over
    ties = (0.02, 0.14, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86, 0.98)

    def fn(u, v):
        uu = -0.10 + u * (u1 + 0.10)
        x = (v - 0.5) * (W + 0.30)
        z = RIDGE - abs(uu) * PT + lift * (0.25 + 0.75 * math.sin(v * math.pi))
        return (x, sy * uu, z)

    def pins(u, v):
        if u < 0.030:
            return True
        if u > 0.945 and min(abs(v - t) for t in ties) < 0.022:
            return True
        return False

    return dr.grid(fn, 44, 60, pins=pins, name=tag, thickness=0.0026)


def _ridge_cap(dr: cs.Drape, tag: str = "RidgeCap") -> int:
    """A strip thrown over the ridge seam and left slack, covering both pitches."""
    span = 0.46

    def fn(u, v):
        uu = (u - 0.5) * 2.0 * span * 1.06
        x = (v - 0.5) * (W + 0.40)
        z = RIDGE - abs(uu) * PT + 0.075 + 0.018 * math.sin(v * math.pi * 4.0)
        return (x, uu, z)

    ties = (0.06, 0.5, 0.94)
    pins = lambda u, v: abs(u - 0.5) < 0.06 or (
        min(abs(v - t) for t in ties) < 0.03 and (u < 0.06 or u > 0.94))
    return dr.grid(fn, 30, 56, pins=pins, name=tag, thickness=0.0026)


def _roof_tarp(dr: cs.Drape, tag: str = "RoofTarp", over: float = 0.13,
               lift: float = 0.060) -> None:
    """Both pitches plus the ridge cap; keeps the old call sites working."""
    _roof_panel(dr, 1.0, "RoofFront", over=over, lift=lift)
    _roof_panel(dr, -1.0, "RoofBack", over=over, lift=lift + 0.010)
    _ridge_cap(dr)


def _ground_skirt(dr: cs.Drape, side: str, a0: float, a1: float, ztop: float, zbot: float,
                  stones: int = 4, tag: str = "Skirt") -> int:
    """Sheet hanging off the deck edge, its hem held down by stones."""
    width = (a1 - a0) * 1.10
    amid = (a0 + a1) * 0.5

    def fn(u, v):
        a = amid + (u - 0.5) * width
        z = ztop - v * (ztop - zbot)
        o = 0.05 + 0.05 * v
        if side == "+y":
            return (a, D * 0.5 + o, z)
        if side == "-y":
            return (a, -(D * 0.5 + o), z)
        if side == "+x":
            return (W * 0.5 + o, a, z)
        return (-(W * 0.5 + o), a, z)

    gi = dr.grid(fn, 34, 16, pins=lambda u, v: v < 0.03, name=tag, thickness=0.0018)
    for k in range(stones):
        u = (k + 0.5) / stones
        dr.pin_at(gi, int(round(u * 34)), 15, None)
    return gi


def _solve(name: str, dr: cs.Drape, steps: int = 1500) -> dict:
    os.makedirs(CACHE_DIR, exist_ok=True)
    key = hashlib.sha1(f"{name}-{CACHE_VER}".encode()).hexdigest()[:12]
    path = os.path.join(CACHE_DIR, f"{name}-{key}.npz")
    if os.path.exists(path):
        data = np.load(path)
        grids = [k for k in data.files if k.startswith("g")]
        same = len(grids) == len(dr._grids) and all(
            data[k].shape[:2] == (g["nv"] + 1, g["nu"] + 1)
            for k, g in zip(sorted(grids, key=lambda k: int(k[1:].split("_")[0])), dr._grids))
        if same and data["p"].shape == dr._p.shape:
            dr._p = data["p"].copy()
            dr._prev = dr._p.copy()
            print(f"  drape cache hit {name}")
            return json.loads(str(data["meta"]))
        print(f"  drape cache stale for {name} - re-solving")
    stats = dr.settle(steps=steps, dt=1.55 / steps, iters=3)
    arrays = {"p": dr._p, "meta": json.dumps(stats)}
    for i, gname in enumerate(dr.grid_names()):
        arrays[f"g{i}_{gname}"] = dr.grid_positions(i)[0]
    np.savez_compressed(path, **arrays)
    print(f"  drape solved {name}: {stats}")
    return stats


def _emit(name: str, root, dr: cs.Drape, plan: list[dict]) -> None:
    """Turn each solved grid into a mesh.  ``plan`` carries per-sheet material."""
    for i, p in enumerate(plan):
        P, nu, nv = dr.grid_positions(i)
        _sheet_mesh(f"{name}_{p['tag']}", None, root, P, p["mat"],
                    thickness=p.get("thick", 0.0018), tear=p.get("tear"), smooth=True)


# ===========================================================================
#  PROPS
# ===========================================================================
def _tyre(bm, center, r_out=0.30, r_in=0.17, rot_x=0.0) -> None:
    seg, tube = 28, 10
    r_mid, r_tube = (r_out + r_in) * 0.5, (r_out - r_in) * 0.5
    rings = []
    for a in range(seg + 1):
        ang = a / seg * math.tau
        ca, sa = math.cos(ang), math.sin(ang)
        col = []
        for b in range(tube + 1):
            tb = b / tube * math.tau
            rr = r_mid + r_tube * math.cos(tb)
            col.append(bm.verts.new((rr * ca, rr * sa, r_tube * 0.85 * math.sin(tb))))
        rings.append(col)
    for a in range(seg):
        for b in range(tube):
            bm.faces.new((rings[a][b], rings[a + 1][b], rings[a + 1][b + 1], rings[a][b + 1]))
    cx, cy, cz = center
    for v in bm.verts:
        y, z = v.co.y, v.co.z
        v.co.y = y * math.cos(rot_x) - z * math.sin(rot_x)
        v.co.z = y * math.sin(rot_x) + z * math.cos(rot_x)
        v.co.x += cx
        v.co.y += cy
        v.co.z += cz


def _stone(bm, center, size, rng) -> None:
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=size,
                               matrix=Matrix.Translation(Vector(center)))


def _bucket(bm, center, r=0.16, h=0.30) -> None:
    t74._cyl(bm, r, h, (center[0], center[1], center[2] + h * 0.5), segs=14)


# ===========================================================================
#  DESIGN 1 - DRAPE
# ===========================================================================
def build_drape_shack(name: str = "Drape", loc=(0, 0, 0), rot_z: float = 0.0, seed: int = 1101):
    """Tarp over the roof, tyre on the corner, sheeting hung over half the walls.

    The other half is left as iron so the shack still reads as a building: the
    point of the plastic is that it was thrown on, not that it replaced the skin.
    """
    import random
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    _base_structure(name, root)
    _corrugated_shell(name, root, rng)

    tyre_pos = (-1.62, -1.12, RIDGE - 1.12 * PT + 0.20)
    dr = cs.Drape()
    _colliders(dr, tyre=(tyre_pos[0], tyre_pos[1], tyre_pos[2] - 0.13, 0.31))
    plan = []

    _roof_tarp(dr, over=0.30, lift=0.075)
    plan += [dict(tag="RoofFront", mat=DUSTY, thick=0.0026),
             dict(tag="RoofBack", mat=DUSTY, thick=0.0026),
             dict(tag="RidgeCap", mat=PLASTIC, thick=0.0026)]

    ztop, zbot = Z0 + H - 0.06, Z0 - 0.20
    # front: sheeting thrown over the door end, the window end left as iron
    _wall_sheet(dr, "+y", -W * 0.5 + 0.03, -1.34, ztop, zbot, slack=0.24, tag="FrontA")
    plan.append(dict(tag="FrontA", mat=DUSTY))
    _wall_sheet(dr, "+y", -1.52, 0.14, ztop, zbot + 0.16, slack=0.26, tag="FrontB")
    plan.append(dict(tag="FrontB", mat=PLASTIC))
    # door hanging, one corner turned back and tied to the corner post
    gi = _wall_sheet(dr, "+y", -1.42, -0.26, ztop, Z0 - 0.12, slack=0.30, tag="DoorHang",
                     nu=30, nv=26, off=0.095, pins_top=0.02)
    dr.pin_at(gi, 29, 22, (-0.14, D * 0.5 + 0.28, Z0 + 0.42))
    plan.append(dict(tag="DoorHang", mat=OCHRE))
    # a single nailed poly panel over the window, half of it left hanging
    _wall_sheet(dr, "+y", 0.58, 1.86, Z0 + H - 0.02, Z0 + 0.86, slack=0.10, off=0.075,
                ripple=0.014, tag="WindowFlap", nu=24, nv=14, pins_top=0.10)
    plan.append(dict(tag="WindowFlap", mat=BLUE))

    # rear: one long curtain on the left two-thirds
    _wall_sheet(dr, "-y", -W * 0.5 + 0.03, 0.86, ztop, zbot, slack=0.26, tag="BackA")
    plan.append(dict(tag="BackA", mat=DUSTY))
    # -X end: a sheet hung from the eave, stopping short of the ground
    _wall_sheet(dr, "-x", -D * 0.5 + 0.03, D * 0.5 - 0.03, ztop, Z0 + 0.34, slack=0.24,
                tag="EndL")
    plan.append(dict(tag="EndL", mat=DUSTY))
    # +X end: ochre sack patch lapped over the lower half
    _wall_sheet(dr, "+x", -1.15, 1.15, Z0 + 1.42, Z0 + 0.02, slack=0.26, off=0.080,
                ripple=0.030, tag="EndPatch", nu=26, nv=18, pins_top=0.06)
    plan.append(dict(tag="EndPatch", mat=OCHRE))
    # skirts off the deck edge, stones on the hems
    _ground_skirt(dr, "+y", -2.10, 0.20, Z0 - 0.02, -0.02, tag="FrontSkirt")
    plan.append(dict(tag="FrontSkirt", mat=DUSTY))
    _ground_skirt(dr, "+x", -1.30, 1.30, Z0 - 0.02, -0.02, tag="EndSkirt")
    plan.append(dict(tag="EndSkirt", mat=OCHRE))

    _solve("drape", dr)
    _emit(name, root, dr, plan)

    bm = bmesh.new()
    _tyre(bm, tyre_pos, rot_x=-PITCH)
    _finish_local(f"{name}_RoofTyre", bm, get_mat("T74_CorTen_Dark"), root, smooth=True)

    bm_st = bmesh.new()
    for k in range(4):
        _stone(bm_st, (-2.05 + k * 1.02, D * 0.5 + 0.16, 0.09), rng.uniform(0.10, 0.16), rng)
    for k in range(3):
        _stone(bm_st, (W * 0.5 + 0.16, -1.05 + k * 1.02, 0.08), rng.uniform(0.09, 0.14), rng)
    _finish_local(f"{name}_SkirtStones", bm_st, get_mat("T74_ClayChalk"), root)

    bm_pr = bmesh.new()
    _bucket(bm_pr, (1.85, D * 0.5 + 0.75, 0.0))
    t74._cyl(bm_pr, 0.28, 0.62, (-2.60, D * 0.5 + 0.60, 0.31), segs=16)
    _finish_local(f"{name}_YardProps", bm_pr, get_mat("T76_CobaltPatch"), root)

    _laundry(name, root, rng)
    return root, coll


def _laundry(name: str, root, rng) -> None:
    ly, lz = D * 0.5 + 1.05, Z0 + 2.02
    bm_lp = bmesh.new()
    for lx in (-1.86, 2.36):
        t74._box(bm_lp, (0.09, 0.09, lz + 0.44), (lx, ly, (lz + 0.44) * 0.5), bevel=0.004)
        t74._beam_between(bm_lp, Vector((lx, ly, lz + 0.30)), Vector((lx, ly - 0.55, lz + 0.22)),
                          0.05, 0.05)
    t74._cyl(bm_lp, 0.006, 4.30, (-0.24, ly, lz), rot=(0, math.pi * 0.5, 0), segs=5)
    _finish_local(f"{name}_LaundryPosts", bm_lp, t75.get_axis_timber_mat("weathered", "v"), root)
    coll = root.users_collection[0]
    for i, (lx, cw, ch, mk, tilt) in enumerate((
            (-1.52, 0.62, 0.66, BLUE, 0.05),
            (-0.86, 0.50, 0.52, DUSTY, -0.04),
            (-0.28, 0.58, 0.74, OCHRE, 0.07),
            (0.44, 0.46, 0.48, PLASTIC, -0.06),
            (1.06, 0.60, 0.60, DUSTY, 0.03))):
        t76._warped_sheet_v(f"{name}_Cloth_{i}", coll, root, cw, ch, mk,
                            loc=(lx, ly - 0.01, lz - 0.06 - ch * 0.5), rot=(0.03, tilt, 0.0),
                            profile="drape", rib_depth=0.006, rib_pitch=0.5, bow=0.014,
                            corner_curl=0.03, rng=rng, thickness=0.0025)


# ===========================================================================
#  DESIGN 2 - SWAG
# ===========================================================================
def build_swag_shack(name: str = "Swag", loc=(0, 0, 0), rot_z: float = 0.0, seed: int = 1201):
    """A sheet strung eave to eave across the gable end, left slack, torn at the hem."""
    import random
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    _base_structure(name, root)
    _corrugated_shell(name, root, rng)
    # the swag hangs over the +X gable, so that end carries no armour plates
    dr = cs.Drape()
    _colliders(dr)
    plan = []

    ztop = Z0 + H - 0.02
    span0, span1 = -D * 0.5 - 0.12, D * 0.5 + 0.12
    width = (span1 - span0) * 1.34

    def fn(u, v):
        a = (span0 + span1) * 0.5 + (u - 0.5) * width
        z = ztop - v * 1.72
        o = 0.115 + 0.050 * math.sin(u * math.pi * 2.0)
        return (W * 0.5 + o, a, z)

    gi = dr.grid(fn, 58, 36, pins=None, name="Swag", thickness=0.0024)
    for iu, a_end in ((0, span0), (58, span1)):
        dr.pin_at(gi, iu, 0, (W * 0.5 + 0.10, a_end, ztop))
    dr.pin_at(gi, 29, 0, (W * 0.5 + 0.17, 0.0, ztop - 0.02))
    plan.append(dict(tag="Swag", mat=DUSTY, thick=0.0024,
                     tear=lambda u: 0.06 + 0.20 * (0.5 + 0.5 * math.sin(u * math.pi * 9.0 + 1.2))))

    _roof_tarp(dr, over=0.30, lift=0.075)
    plan += [dict(tag="RoofFront", mat=DUSTY, thick=0.0026),
             dict(tag="RoofBack", mat=DUSTY, thick=0.0026),
             dict(tag="RidgeCap", mat=PLASTIC, thick=0.0026)]
    ztop2, zbot2 = Z0 + H - 0.06, Z0 - 0.18
    _wall_sheet(dr, "+y", -W * 0.5 + 0.03, 0.30, ztop2, zbot2, slack=0.20, tag="FrontA")
    plan.append(dict(tag="FrontA", mat=PLASTIC))
    _wall_sheet(dr, "+y", 0.30, 1.30, ztop2, Z0 + 0.55, slack=0.18, tag="FrontMid",
                pins_top=0.05)
    plan.append(dict(tag="FrontMid", mat=DUSTY))
    _wall_sheet(dr, "-y", -W * 0.5 + 0.03, 0.40, ztop2, zbot2, slack=0.22, tag="Back")
    plan.append(dict(tag="Back", mat=DUSTY))
    _wall_sheet(dr, "-x", -D * 0.5 + 0.03, D * 0.5 - 0.03, ztop2, zbot2, slack=0.20, tag="EndL")
    plan.append(dict(tag="EndL", mat=OCHRE))

    _solve("swag", dr)
    _emit(name, root, dr, plan)

    bm = bmesh.new()
    _bucket(bm, (1.70, D * 0.5 + 0.85, 0.0))
    _finish_local(f"{name}_Bucket", bm, get_mat("T76_CobaltPatch"), root)
    _laundry(name, root, rng)
    return root, coll


# ===========================================================================
#  DESIGN 3 - PATCHWORK
# ===========================================================================
def build_patchwork_shack(name: str = "Patchwork", loc=(0, 0, 0), rot_z: float = 0.0,
                          seed: int = 1301):
    """Lapped panels nailed flat, a banner, a curtain in the door, stones on the skirt."""
    import random
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    _base_structure(name, root)
    _corrugated_shell(name, root, rng)

    dr = cs.Drape()
    _colliders(dr)
    plan = []

    _roof_tarp(dr, over=0.26, lift=0.070)
    plan += [dict(tag="RoofFront", mat=PLASTIC, thick=0.0026),
             dict(tag="RoofBack", mat=PLASTIC, thick=0.0026),
             dict(tag="RidgeCap", mat=DUSTY, thick=0.0026)]

    ztop = Z0 + H - 0.05

    def panel(side, a0, a1, z0, z1, tag, mat, slack=0.05, off=0.055):
        nu, nv = 30, 24
        width = (a1 - a0) * (1.0 + slack)
        amid, zmid = (a0 + a1) * 0.5, (z0 + z1) * 0.5

        def fn(u, v):
            a = amid + (u - 0.5) * width
            z = zmid + (v - 0.5) * (z1 - z0) * (1.0 + slack * 0.4)
            o = off + 0.012 * math.sin(u * math.pi * 2.0) * math.sin(v * math.pi)
            if side == "+y":
                return (a, D * 0.5 + o, z)
            if side == "-y":
                return (a, -(D * 0.5 + o), z)
            if side == "+x":
                return (W * 0.5 + o, a, z)
            return (-(W * 0.5 + o), a, z)

        dr.grid(fn, nu, nv, pins=lambda u, v: v < 0.06 or v > 0.94 or u < 0.04 or u > 0.96,
                name=tag, thickness=0.0018)
        plan.append(dict(tag=tag, mat=mat))

    # front: two panels lapped over each other, banner between, gaps left at the iron
    panel("+y", -W * 0.5 + 0.02, -0.20, ztop, Z0 + 0.24, "FrontPanel", DUSTY)
    panel("+y", 0.20, W * 0.5 - 0.02, ztop, Z0 + 0.36, "FrontRight", PLASTIC)
    panel("+y", -1.34, -0.34, ztop - 0.30, Z0 + 0.02, "Banner", OCHRE, slack=0.03, off=0.085)
    # door hanging, one corner tied back
    gi = _wall_sheet(dr, "+y", -1.40, -0.30, ztop, Z0 - 0.10, slack=0.30, tag="DoorHang",
                     nu=30, nv=26, off=0.10, pins_top=0.02)
    dr.pin_at(gi, 29, 22, (-0.12, D * 0.5 + 0.30, Z0 + 0.40))
    plan.append(dict(tag="DoorHang", mat=BLUE))
    # rear and ends
    panel("-y", -W * 0.5 + 0.02, 0.34, ztop, Z0 + 0.28, "BackA", PLASTIC)
    panel("-y", 0.22, W * 0.5 - 0.02, ztop, Z0 + 0.28, "BackB", DUSTY)
    panel("+x", -D * 0.5 + 0.02, D * 0.5 - 0.02, ztop, Z0 + 0.40, "EndR", OCHRE, slack=0.06)
    panel("-x", -D * 0.5 + 0.02, D * 0.5 - 0.02, ztop, Z0 + 0.22, "EndL", PLASTIC)
    _ground_skirt(dr, "+y", -2.10, 0.90, Z0 - 0.02, -0.02, tag="FrontSkirt")
    plan.append(dict(tag="FrontSkirt", mat=DUSTY))

    _solve("patchwork", dr)
    _emit(name, root, dr, plan)

    bm_st = bmesh.new()
    for k in range(4):
        _stone(bm_st, (-2.00 + k * 1.0, D * 0.5 + 0.15, 0.09), rng.uniform(0.10, 0.15), rng)
    _finish_local(f"{name}_SkirtStones", bm_st, get_mat("T74_ClayChalk"), root)

    bm = bmesh.new()
    _bucket(bm, (1.90, D * 0.5 + 0.70, 0.0))
    _finish_local(f"{name}_Bucket", bm, get_mat("T76_CobaltPatch"), root)

    bm_b = bmesh.new()
    t74._box(bm_b, (1.30, 0.40, 0.06), (-1.55, D * 0.5 + 1.05, 0.44), bevel=0.005)
    for dx in (-0.55, 0.55):
        t74._box(bm_b, (0.08, 0.34, 0.44), (-1.55 + dx, D * 0.5 + 1.05, 0.22), bevel=0.004)
    _finish_local(f"{name}_Bench", bm_b, t75.get_axis_timber_mat("silvered", "h"), root)
    _laundry(name, root, rng)
    return root, coll


# ===========================================================================
#  DESIGN 4 - ANNEX
# ===========================================================================
def build_annex_shack(name: str = "Annex", loc=(0, 0, 0), rot_z: float = 0.0, seed: int = 1401):
    """Roof tarp laced down, plus a lean-to wrapped ridge to dirt, one corner propped."""
    import random
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    _base_structure(name, root, with_annex=True)
    _corrugated_shell(name, root, rng)

    dr = cs.Drape()
    _colliders(dr, with_annex=True)
    plan = []

    _roof_tarp(dr, over=0.30, lift=0.080)
    plan += [dict(tag="RoofFront", mat=DUSTY, thick=0.0026),
             dict(tag="RoofBack", mat=DUSTY, thick=0.0026),
             dict(tag="RidgeCap", mat=PLASTIC, thick=0.0026)]
    ztop, zbot = Z0 + H - 0.06, Z0 - 0.18
    _wall_sheet(dr, "+y", -W * 0.5 + 0.03, 0.10, ztop, zbot, slack=0.26, tag="Front")
    plan.append(dict(tag="Front", mat=DUSTY))
    _wall_sheet(dr, "-y", -W * 0.5 + 0.03, 1.20, ztop, zbot, slack=0.22, tag="Back")
    plan.append(dict(tag="Back", mat=PLASTIC))
    _wall_sheet(dr, "+x", -1.20, 1.20, Z0 + 1.40, Z0 + 0.02, slack=0.24, off=0.080,
                ripple=0.030, tag="EndPatch", nu=26, nv=18, pins_top=0.06)
    plan.append(dict(tag="EndPatch", mat=OCHRE))

    # lean-to: long panels from the ridge down into the dirt, plus an end wall
    rise_mid = Z0 + 1.74 + ANNEX_RISE * 0.5
    for ay, tag, mat in ((1.30, "AnnexFront", DUSTY), (-1.30, "AnnexBack", PLASTIC)):
        def fn(u, v, ay=ay):
            x = (AX + (-W * 0.5)) * 0.5 + (u - 0.5) * (ANNEX_RUN * 1.30)
            z = (Z0 + 1.98) - v * 2.30
            o = 0.055 + 0.045 * math.sin(u * math.pi * 2.6 + 0.9)
            return (x, ay + o * (1 if ay > 0 else -1), z)
        gi = dr.grid(fn, 26, 30, pins=lambda u, v: v < 0.02, name=tag, thickness=0.0018)
        plan.append(dict(tag=tag, mat=mat))
        dr.pin_at(gi, 25, 8, (AX - 0.10, ay + (0.30 if ay > 0 else -0.24), rise_mid + 0.20))

    def endfn(u, v):
        y = (u - 0.5) * 2.9
        z = (Z0 + 1.94) - v * 2.10
        return (AX - 0.06 - 0.03 * v, y, z)
    dr.grid(endfn, 30, 24, pins=lambda u, v: v < 0.02, name="AnnexEnd", thickness=0.0018)
    plan.append(dict(tag="AnnexEnd", mat=DUSTY))

    _solve("annex", dr)
    _emit(name, root, dr, plan)

    bm_p = bmesh.new()
    t74._beam_between(bm_p, Vector((AX - 0.42, 1.36, 0.0)), Vector((AX - 0.16, 1.30, 1.02)),
                      0.05, 0.05)
    _finish_local(f"{name}_Prop", bm_p, t75.get_axis_timber_mat("weathered", "v"), root)

    bm = bmesh.new()
    _bucket(bm, (AX - 0.55, -1.55, 0.0))
    t74._cyl(bm, 0.22, 0.54, (AX - 0.95, 1.62, 0.27), segs=14)
    _finish_local(f"{name}_YardProps", bm, get_mat("T76_CobaltPatch"), root)
    _laundry(name, root, rng)
    return root, coll


# ===========================================================================
#  RENDER / MAIN
# ===========================================================================
def _render(fname: str) -> None:
    p = os.path.join(HERE, fname)
    bpy.context.scene.render.filepath = p
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {p}")


def _scene(samples: int, rx: int, ry: int, seed: int, elev: float = 21.0, rot: float = 128.0,
           exposure: float = -1.20) -> None:
    if os.environ.get("SHACK_T78_FAST"):
        samples, rx, ry = 8, 900, 560
    t76._reset_t76_scene_caches()
    t74._setup_scene(samples=samples, res_x=rx, res_y=ry, sun_elev_deg=elev,
                     sun_rot_deg=rot, exposure=exposure)
    t75._tune_galv_roughness()
    t74._add_hardpan_ground(seed=seed)


SPEC = {
    "dwrap": (build_drape_shack, (-8.9, 10.9, 3.3), (-0.10, 0.10, 1.85), 35.0,
              "shack_t78_drape.png"),
    "dswag": (build_swag_shack, (10.6, 9.4, 2.9), (1.30, 0.20, 1.75), 36.0,
              "shack_t78_swag.png"),
    "dpatch": (build_patchwork_shack, (-8.4, 10.8, 3.1), (-0.10, 0.20, 1.80), 35.0,
               "shack_t78_patchwork.png"),
    "dannex": (build_annex_shack, (-11.2, 10.2, 3.4), (-1.10, 0.10, 1.80), 34.0,
               "shack_t78_annex.png"),
}


def main() -> None:
    mode = os.environ.get("SHACK_T78_MODE", "dtown").lower()
    if mode == "dtown":
        _scene(36, 1680, 900, 401)
        build_drape_shack("A_Drape", loc=(-7.4, 1.4, 0.0), rot_z=math.radians(8.0))
        build_swag_shack("B_Swag", loc=(-0.2, -1.6, 0.0), rot_z=math.radians(-10.0))
        build_patchwork_shack("C_Patch", loc=(7.2, 1.2, 0.0), rot_z=math.radians(4.0))
        build_annex_shack("D_Annex", loc=(15.0, -1.2, 0.0), rot_z=math.radians(-7.0))
        t74._aim_cam((3.6, 28.6, 6.2), (3.7, 0.2, 2.30), lens=31.0)
        _render("shack_t78_town.png")
        objs = list(bpy.data.objects)
        verts = sum(len(o.data.vertices) for o in objs if o.type == "MESH")
        faces = sum(len(o.data.polygons) for o in objs if o.type == "MESH")
        with open(os.path.join(HERE, "stats_t78_drape.json"), "w") as f:
            json.dump({"designs": 4, "objects": len(objs), "verts": verts, "faces": faces}, f,
                      indent=2)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "shack_variants_t78_drape.blend"))
        print(f"SAVED shack_variants_t78_drape.blend objects={len(objs)} verts={verts} faces={faces}")
        return
    if mode in SPEC:
        fn, cam, tgt, lens, out = SPEC[mode]
        override = os.environ.get("SHACK_T78_CAM")
        if override:
            c, t, l = override.split(";")
            cam = tuple(float(v) for v in c.split(","))
            tgt = tuple(float(v) for v in t.split(","))
            lens = float(l)
            out = os.environ.get("SHACK_T78_OUT", out)
        _scene(40, 1280, 800, 402)
        fn()
        t74._aim_cam(cam, tgt, lens=lens)
        _render(out)


if __name__ == "__main__":
    main()

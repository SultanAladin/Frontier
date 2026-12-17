"""Extra scrap-basin building styles, including a rebuilt L-shaped house.

``build_lshape_clean_valley`` in ``shack_variants_t76`` built its roof out of a
dozen overlapping corrugated strips, each bisected by a hand-placed miter plane.
The junction never resolved: the strips disagreed at the crossing, leaving a flat
saddle of sheet over the inner corner and a visible gap between the wall heads and
the roof.

The roof here is one continuous surface instead.  Each wing contributes a tent
``h = z_ridge - |distance from its ridge| * tan(pitch)``, the roof is the maximum
of those tents over the union of the wings, and the whole thing is tessellated
once.  Ridge lines, hips and valleys then fall out of the geometry as creases
instead of having to be cut in by hand, and the junction of an L is a real valley
running 45 degrees off the inner corner.  Sheets are grouped per material so the
vibrant palette still breaks the roof into patched bays.

Four buildings:

    build_l_house          two wings, cross-gable roofs, valley at the corner
    build_courtyard        three wings round a walled yard with a gate
    build_sawtooth_shed    workshop with three north-light sawtooth bays
    build_corner_shop      two-storey corner shop with a balcony and shopfront

Modes: ``lhouse``, ``court``, ``saw``, ``shop``, ``styles`` (lineup of all four).
"""

from __future__ import annotations

import json
import math
import os
import random

import bmesh
import bpy
from mathutils import Euler, Vector

import shack_t74 as t74
import shack_variants_t75 as t75
import shack_variants_t76 as t76

HERE = os.path.dirname(os.path.abspath(__file__))
get_mat = t76.get_mat
_finish_local = t75._finish_local

WALL_POOL = ["T76_IsoCyan", "T76_ForestGreen", "T76_MustardOchre", "T76_TangerineRust",
             "T74_GalvBleach", "T76_SlateBlue", "T76_MintPatina", "T76_IsoTeal"]
ROOF_POOL = ["T76_TangerineRust", "T76_BrickRedRoof", "T76_BurntOrange", "T76_IsoTeal",
             "T76_SlateBlue", "T74_CorTen_Dark", "T76_MustardOchre"]


# ---------------------------------------------------------------------------
#  WALLS
# ---------------------------------------------------------------------------
def _wall_run(root, name: str, p0: Vector, p1: Vector, z0: float, height: float,
              openings, rng, mats=None, seg: float = 1.35) -> None:
    """A wall from p0 to p1 skinned in corrugated strips, with real holes."""
    mats = mats or WALL_POOL
    d = p1 - p0
    # an opening taller than the wall would eat the head and open the roof: clamp
    cl = []
    for ou0, ou1, oz0, oz1 in openings:
        oz1 = min(oz1, height - 0.07)
        ou0 = max(ou0, -d.length * 0.5 + 0.10)
        ou1 = min(ou1, d.length * 0.5 - 0.10)
        if ou1 - ou0 > 0.1 and oz1 - oz0 > 0.1:
            cl.append((ou0, ou1, oz0, oz1))
    openings = cl
    length = d.length
    yaw = math.atan2(d.y, d.x)
    wm = Euler((0, 0, yaw), "XYZ").to_matrix()
    n = max(2, int(round(length / seg)))
    dw = length / n
    k2 = 0
    for i in range(n):
        u0, u1 = -length * 0.5 + i * dw, -length * 0.5 + (i + 1) * dw
        # Cut the strip on every opening edge that falls inside it, then test each
        # sub-strip on its own. Subtracting an opening from the whole strip punches
        # a slot clean across the facade wherever a strip happens to touch a window.
        cuts = [u0, u1]
        for ou0, ou1, _oz0, _oz1 in openings:
            for c in (ou0, ou1):
                if u0 < c < u1:
                    cuts.append(c)
        cuts = sorted(set(cuts))
        for k in range(len(cuts) - 1):
            a0, a1 = cuts[k], cuts[k + 1]
            if a1 - a0 < 0.05:
                continue
            mid = (a0 + a1) * 0.5
            spans = [(0.0, height)]
            for ou0, ou1, oz0, oz1 in openings:
                if ou0 <= mid <= ou1:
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
                if s1 - s0 < 0.12:
                    continue
                cu, cz = mid, (s0 + s1) * 0.5
                loc = (p0 + p1) * 0.5 + wm @ Vector((cu, 0.013 * (k2 % 2), cz))
                t76._warped_sheet_v(f"{name}_{i}_{k}_{j}", [], root, (a1 - a0) + 0.03,
                                    (s1 - s0) + 0.04, rng.choice(mats), loc=loc,
                                    rot=(0, 0, yaw), profile="sinusoid", rib_depth=0.032,
                                    rib_pitch=0.14, bow=0.008, corner_curl=0.010,
                                    rng=rng, thickness=0.0025)
            k2 += 1


def _gable_plate(root, name: str, apex: Vector, axis: str, half: float, z_e: float,
                 sign: float, mats, rng) -> None:
    """Triangular gable infill between the wall head and the ridge."""
    bm = bmesh.new()
    if axis == "y":          # gable faces +/-X, triangle spans y
        tri = [(-half, z_e), (half, z_e), (0.0, apex.z)]
        face_x = apex.x
        vt = lambda y, z, t: (face_x + t, y, z)
    else:                    # gable faces +/-Y, triangle spans x
        tri = [(-half, z_e), (half, z_e), (0.0, apex.z)]
        face_y = apex.y
        vt = lambda x, z, t: (x, face_y + t, z)
    t = 0.004 * sign
    f = [bm.verts.new(vt(a, b, t)) for a, b in tri]
    b = [bm.verts.new(vt(a, b, -t)) for a, b in tri]
    bm.faces.new(f)
    bm.faces.new(tuple(reversed(b)))
    for i in range(3):
        j = (i + 1) % 3
        bm.faces.new((f[i], f[j], b[j], b[i]))
    _finish_local(f"{name}_Gable", bm, get_mat(rng.choice(mats)), root)


def _deck(root, name: str, x0: float, x1: float, y0: float, y1: float, z: float,
          rng) -> None:
    bm = bmesh.new()
    y = y0 + 0.12
    while y < y1 - 0.05:
        t74._box(bm, (x1 - x0, 0.235, 0.045), ((x0 + x1) * 0.5, y, z), bevel=0.002)
        y += 0.24
    t74._box(bm, (x1 - x0 + 0.10, 0.12, 0.16), ((x0 + x1) * 0.5, y0 + 0.04, z - 0.08), bevel=0.003)
    t74._box(bm, (x1 - x0 + 0.10, 0.12, 0.16), ((x0 + x1) * 0.5, y1 - 0.04, z - 0.08), bevel=0.003)
    t74._box(bm, (0.12, y1 - y0, 0.16), (x0 + 0.04, (y0 + y1) * 0.5, z - 0.08), bevel=0.003)
    t74._box(bm, (0.12, y1 - y0, 0.16), (x1 - 0.04, (y0 + y1) * 0.5, z - 0.08), bevel=0.003)
    for px in (x0 + 0.25, (x0 + x1) * 0.5, x1 - 0.25):
        for py in (y0 + 0.25, (y0 + y1) * 0.5, y1 - 0.25):
            t74._box(bm, (0.14, 0.14, z - 0.10), (px, py, (z - 0.10) * 0.5 + 0.02))
    _finish_local(f"{name}_Deck", bm, t75.get_axis_timber_mat("silvered", "h"), root)


def _awning(root, name: str, p0: Vector, p1: Vector, out: float, drop: float, rng,
            out_sign: float = 1.0) -> None:
    """A shallow corrugated awning off a wall line, on two struts.

    The awning hangs off the left normal of p0->p1; pass ``out_sign=-1`` when the
    wall it is bolted to faces the other way, or it will tilt into the building.
    """
    d = p1 - p0
    length = d.length
    yaw = math.atan2(d.y, d.x)
    nx, ny = -math.sin(yaw) * out_sign, math.cos(yaw) * out_sign
    mid = (p0 + p1) * 0.5
    pitch = math.atan2(drop, out)
    t76._warped_sheet_v(f"{name}_Sheet", [], root, length, math.hypot(out, drop),
                        rng.choice(ROOF_POOL),
                        loc=(mid.x + nx * out * 0.5, mid.y + ny * out * 0.5, mid.z - drop * 0.5),
                        rot=(-(math.pi * 0.5 + pitch), 0.0, yaw),
                        profile="sinusoid", rib_depth=0.026, rib_pitch=0.14, bow=0.006,
                        corner_curl=0.008, rng=rng, thickness=0.0025)
    bm = bmesh.new()
    for t in (0.08, 0.92):
        ax = p0.x + d.x * t + nx * (out - 0.10)
        ay = p0.y + d.y * t + ny * (out - 0.10)
        t74._beam_between(bm, Vector((p0.x + d.x * t, p0.y + d.y * t, p0.z - drop - 0.02)),
                          Vector((ax, ay, p0.z - drop - 0.02)), 0.05, 0.05)
        t74._beam_between(bm, Vector((ax, ay, 0.0)), Vector((ax, ay, p0.z - drop)), 0.06, 0.06)
    _finish_local(f"{name}_Struts", bm, t75.get_axis_timber_mat("weathered", "v"), root)


# ---------------------------------------------------------------------------
#  ROOF SURFACE (max of wing tents, tessellated once)
# ---------------------------------------------------------------------------
def _roof(root, name: str, wings, z_e: float, pitch: float, over: float, rng,
          step: float = 0.11) -> dict:
    """One continuous sheet roof over the union of the wings.

    ``wings`` is a list of ``(x0, x1, y0, y1, ridge_axis, ridge_pos)``; each wing
    raises a tent from its eave line to its ridge.  The roof takes the highest
    tent at every sample, so the L intersection resolves as a valley rather than
    as a pile of overlapping strips that never agree.
    """
    tan_p = math.tan(pitch)
    z_r = z_e + wings[0][6] * tan_p

    def height(x, y):
        best, win = None, -1
        for w_i, (x0, x1, y0, y1, axis, rpos, half) in enumerate(wings):
            if not (x0 - over <= x <= x1 + over and y0 - over <= y <= y1 + over):
                continue
            dist = abs(y - rpos) if axis == "y" else abs(x - rpos)
            h = z_r - dist * tan_p
            if best is None or h > best:
                best, win = h, w_i
        return best, win

    lo_x = min(w[0] for w in wings) - over
    hi_x = max(w[1] for w in wings) + over
    lo_y = min(w[2] for w in wings) - over
    hi_y = max(w[3] for w in wings) + over
    nx = int(math.ceil((hi_x - lo_x) / step))
    ny = int(math.ceil((hi_y - lo_y) / step))
    dx, dy = (hi_x - lo_x) / nx, (hi_y - lo_y) / ny

    H = [[None] * (nx + 1) for _ in range(ny + 1)]
    W = [[-1] * (nx + 1) for _ in range(ny + 1)]
    for j in range(ny + 1):
        for i in range(nx + 1):
            h, w = height(lo_x + i * dx, lo_y + j * dy)
            H[j][i], W[j][i] = h, w

    def plane_key(x, y, win):
        """One base colour per plane plus one overlapping repair sheet.

        Bands keyed on a raw coordinate swap colour from cell to cell along a valley
        (neighbouring cells belong to different wings), which reads as a mottled
        seam; two colours per plane keep the roof patched but the junction clean.
        """
        x0, x1, y0, y1, axis, rpos, half = wings[win]
        along = x if axis == "y" else y
        a0, a1 = (x0, x1) if axis == "y" else (y0, y1)
        off = (y - rpos) if axis == "y" else (x - rpos)
        side = 1 if off > 0 else 0
        base = (win * 5 + side * 2) % len(ROOF_POOL)
        frac = (along - a0) / max(1e-6, a1 - a0)
        if 0.32 + 0.08 * side < frac < 0.74:
            base = (base + 3) % len(ROOF_POOL)
        return ROOF_POOL[base]

    kept = set()
    # one object per material so the roof reads as patched bays
    per_mat: dict[str, list] = {}

    def pt(i, j):
        h = H[j][i]
        return Vector((lo_x + i * dx, lo_y + j * dy, h))

    def side_of(i, j):
        """Which tent wins at grid node (i, j); ties fall to the lower index."""
        return W[j][i]

    for j in range(ny):
        for i in range(nx):
            cs = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            if any(H[b2][a2] is None for a2, b2 in cs):
                continue
            kept.add((i, j))
            wins = {W[b2][a2] for a2, b2 in cs}
            if len(wins) == 1:
                loops = [cs]
            else:
                # The cell straddles a crease. Two triangles bridging the fold leave
                # a ladder of raised teeth along the valley, so cut the cell on the
                # crease itself: the surface is a max of linear tents, so the crease
                # is a straight line through the cell and its edge crossings are
                # exact (and shared with the neighbouring cells).
                pair = sorted(wins)
                if len(pair) != 2:
                    loops = [cs[:3], [cs[0], cs[2], cs[3]]]
                else:
                    wa, wb = wings[pair[0]], wings[pair[1]]
                    sign = []
                    for a2, b2 in cs:
                        ha = _tent(wa, lo_x + a2 * dx, lo_y + b2 * dy, z_r, tan_p, over)[0]
                        hb = _tent(wb, lo_x + a2 * dx, lo_y + b2 * dy, z_r, tan_p, over)[0]
                        sign.append(None if ha is None or hb is None else ha - hb)
                    if any(v is None for v in sign) or all(v == 0 for v in sign):
                        loops = [cs[:3], [cs[0], cs[2], cs[3]]]
                    else:
                        loop, cross = [], []
                        for k2 in range(4):
                            a2, b2 = cs[k2]
                            loop.append((pt(a2, b2), W[b2][a2]))
                            s0, s1 = sign[k2], sign[(k2 + 1) % 4]
                            a3, b3 = cs[(k2 + 1) % 4]
                            if (s0 > 0) == (s1 > 0):
                                continue
                            f = s0 / (s0 - s1)
                            cx_ = lo_x + (a2 + (a3 - a2) * f) * dx
                            cy_ = lo_y + (b2 + (b3 - b2) * f) * dy
                            hz = height(cx_, cy_)[0]
                            if hz is None:
                                loops = [cs[:3], [cs[0], cs[2], cs[3]]]
                                break
                            cross.append(len(loop))
                            loop.append((Vector((cx_, cy_, hz)), -1))
                        else:
                            if len(cross) != 2:
                                loops = [cs[:3], [cs[0], cs[2], cs[3]]]
                            else:
                                c0, c1 = cross
                                cand = [loop[c0:c1 + 1], loop[c1:] + loop[:c0 + 1]]
                                loops = []
                                for lp in cand:
                                    pts = [p for p, _w in lp]
                                    if len(pts) < 3:
                                        continue
                                    cx_ = sum(p.x for p in pts) / len(pts)
                                    cy_ = sum(p.y for p in pts) / len(pts)
                                    h, win = height(cx_, cy_)
                                    if h is None:
                                        continue
                                    key = plane_key(cx_, cy_, win)
                                    per_mat.setdefault(key, []).append([tuple(p) for p in pts])
                                continue
            for tri in loops:
                cx_ = sum(lo_x + a2 * dx for a2, _ in tri) / len(tri)
                cy_ = sum(lo_y + b2 * dy for _, b2 in tri) / len(tri)
                h, win = height(cx_, cy_)
                if h is None:
                    continue
                key = plane_key(cx_, cy_, win)
                per_mat.setdefault(key, []).append(
                    [tuple(pt(a2, b2)) for a2, b2 in tri])

    for k, (mk, tris) in enumerate(sorted(per_mat.items())):
        bm = bmesh.new()
        for q in tris:
            bm.faces.new([bm.verts.new(Vector(p)) for p in q])
        bm.normal_update()
        for f in bm.faces:
            if f.normal.z < 0:
                f.normal_flip()
        _finish_local(f"{name}_Sheet{k}", bm, get_mat(mk), root, smooth=True)

    # edge band: extrude the roof outline down so the eave reads as a built edge
    bm_e = bmesh.new()
    sides = ((0, -1, (0, 0), (1, 0)), (1, 0, (1, 0), (1, 1)),
             (0, 1, (1, 1), (0, 1)), (-1, 0, (0, 1), (0, 0)))
    for (i, j) in sorted(kept):
        for di, dj, c0, c1 in sides:
            if (i + di, j + dj) in kept:
                continue
            a2, b2 = (i + c0[0], j + c0[1]), (i + c1[0], j + c1[1])
            if H[a2[1]][a2[0]] is None or H[b2[1]][b2[0]] is None:
                continue
            p0 = Vector((lo_x + a2[0] * dx, lo_y + a2[1] * dy, H[a2[1]][a2[0]]))
            p1 = Vector((lo_x + b2[0] * dx, lo_y + b2[1] * dy, H[b2[1]][b2[0]]))
            bm_e.faces.new([bm_e.verts.new(p0), bm_e.verts.new(p1),
                            bm_e.verts.new(p1 - Vector((0, 0, 0.21))),
                            bm_e.verts.new(p0 - Vector((0, 0, 0.21)))])
    if bm_e.faces:
        bm_e.normal_update()
        _finish_local(f"{name}_EdgeBand", bm_e, get_mat("T74_CorTen_Char"), root)
    else:
        bm_e.free()

    # ridge caps over every ridge (stopping where the neighbour wing takes over)
    bm_r = bmesh.new()
    for (x0, x1, y0, y1, axis, rpos, half) in wings:
        if axis == "y":
            xa, xb = x0 - over, x1 + over
            for x in [xa + 0.1 + k * 0.2 for k in range(int((xb - xa) / 0.2))]:
                if height(x, rpos)[1] != height(x + 0.2, rpos)[1]:
                    xb = x + 0.1
                    break
            t74._box(bm_r, (max(0.2, xb - xa), 0.26, 0.05),
                     ((xa + xb) * 0.5, rpos, z_r + 0.055), bevel=0.006)
        else:
            ya, yb = y0 - over, y1 + over
            for y in [ya + 0.1 + k * 0.2 for k in range(int((yb - ya) / 0.2))]:
                if height(rpos, y)[1] != height(rpos, y + 0.2)[1]:
                    yb = y + 0.1
                    break
            t74._box(bm_r, (0.26, max(0.2, yb - ya), 0.05),
                     (rpos, (ya + yb) * 0.5, z_r + 0.055), bevel=0.006)
    _finish_local(f"{name}_RidgeCaps", bm_r, get_mat("T74_CorTen_Char"), root)

    # note: the valley itself is flashing. Two wings within a sheet thickness of each
    # other are painted dark (see the crease test above), and the crease is a real
    # fold in the surface, so no separate channel geometry is needed.

    return {"z_e": z_e, "z_r": z_r, "height": height}


def _tent(wing, x, y, z_r, tan_p, over=4.0):
    x0, x1, y0, y1, axis, rpos, half = wing
    if not (x0 - over <= x <= x1 + over and y0 - over <= y <= y1 + over):
        return None, False
    dist = abs(y - rpos) if axis == "y" else abs(x - rpos)
    return z_r - dist * tan_p, True


# ---------------------------------------------------------------------------
#  1. L-SHAPED HOUSE (rebuilt)
# ---------------------------------------------------------------------------
def build_l_house(name: str = "LHouse", loc=(0, 0, 0), rot_z: float = 0.0, seed: int = 2101):
    """Two wings crossing at an inner corner, one continuous valley-cut roof."""
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    z0, hw, pitch = 0.34, 2.42, math.radians(30.0)
    half = 1.62
    over = 0.32
    z_e = z0 + hw + 0.05        # eave sits just clear of the wall-head sheet lap

    # wing A: 6.4 m east-west, ridge along y = 0; wing B: north wing, ridge x = 1.5
    A = (-3.20, 3.20, -half, half, "y", 0.0, half)
    # B's plan runs back into A's: where the two tents cross, the roof creases into
    # a valley, which is the whole point of an L (edge-to-edge wings give a step)
    B = (-0.10, 3.10, -0.10, 4.55, "x", 1.50, half)
    wings = [A, B]
    roof = _roof(root, name, wings, z_e, pitch, over, rng)

    _deck(root, name, -3.20, 3.20, -half, half, z0, rng)
    _deck(root, name + "B", -0.10, 3.10, half, 4.55, z0, rng)

    # ---- walls of the L outline
    door = (-2.55, -1.25, 0.0, 2.02)
    win_a = (0.40, 1.70, 1.00, 1.84)
    _wall_run(root, f"{name}_South", Vector((-3.20, -half, z0)), Vector((3.20, -half, z0)),
              z0, hw, [door, win_a, (-2.9, -2.7, 1.0, 1.8)], rng)
    _wall_run(root, f"{name}_West", Vector((-3.20, -half, z0)), Vector((-3.20, half, z0)),
              z0, hw, [(-0.55, 0.55, 1.00, 1.82)], rng)
    _wall_run(root, f"{name}_NorthA", Vector((-3.20, half, z0)), Vector((-0.10, half, z0)),
              z0, hw, [(-0.95, 0.15, 1.02, 1.84)], rng)
    _wall_run(root, f"{name}_WestB", Vector((-0.10, half, z0)), Vector((-0.10, 4.55, z0)),
              z0, hw, [(-1.45, -0.35, 0.0, 2.02)], rng)
    _wall_run(root, f"{name}_NorthB", Vector((-0.10, 4.55, z0)), Vector((3.10, 4.55, z0)),
              z0, hw, [(-0.65, 0.55, 1.02, 1.84)], rng)
    _wall_run(root, f"{name}_East", Vector((3.10, 4.55, z0)), Vector((3.10, -half, z0)),
              z0, hw, [(-2.05, -0.85, 1.02, 1.84), (-4.9, -3.9, 1.02, 1.84)], rng)
    _wall_run(root, f"{name}_InnerA", Vector((3.10, half, z0)), Vector((3.10, 4.55, z0)),
              z0, hw, [], rng)

    # corner posts and door/window hardware
    bm_cp = bmesh.new()
    for cx, cy in ((-3.20, -half), (3.20, -half), (3.20, half), (-0.10, half),
                   (-0.10, 4.55), (3.10, 4.55), (-3.20, half)):
        t74._box(bm_cp, (0.13, 0.13, hw + 0.05), (cx, cy, z0 + hw * 0.5))
    _finish_local(f"{name}_CornerPosts", bm_cp, t75.get_axis_timber_mat("dark_post", "v"), root)

    t74._build_shack_window(f"{name}_WinS", coll, root, Vector((1.05, -half - 0.02, z0 + 1.42)),
                            0.0, 1.22, 0.80, "barred_glass", rng)
    t74._build_shack_window(f"{name}_WinW", coll, root, Vector((-3.22, 0.0, z0 + 1.40)),
                            math.pi * 0.5, 1.10, 0.78, "boarded", rng)
    t74._build_shack_window(f"{name}_WinN", coll, root, Vector((0.0, half + 0.02, z0 + 1.42)),
                            0.0, 1.06, 0.78, "mesh", rng)
    t74._build_shack_window(f"{name}_WinB", coll, root, Vector((1.50, 4.57, z0 + 1.42)),
                            0.0, 1.16, 0.78, "barred_glass", rng)
    t76._flush_steel_door(f"{name}_DoorS", coll, root, Vector((-1.90, -half - 0.02, z0)), 0.0,
                          mat_key="T76_BrickRedRoof")
    t76._flush_steel_door(f"{name}_DoorB", coll, root, Vector((-0.12, 3.95, z0)),
                          math.pi * 0.5, mat_key="T76_IsoCyan")

    # gable plates at the two exposed ends
    _gable_plate(root, f"{name}_GableW", Vector((-3.20, 0.0, roof["z_r"])), "y", half, z_e,
                 -1.0, WALL_POOL, rng)
    _gable_plate(root, f"{name}_GableB", Vector((1.50, 4.55, roof["z_r"])), "x", half, z_e,
                 1.0, WALL_POOL, rng)
    # wing A's ridge also runs into the east wall, which otherwise stands at eave
    # height under a triangle of open roof
    _gable_plate(root, f"{name}_GableE", Vector((3.10, 0.0, roof["z_r"])), "y", half, z_e,
                 1.0, WALL_POOL, rng)

    # steps at the two doors, and a lean-to porch tucked in the inner corner
    bm_st = bmesh.new()
    for sx, sy in ((-1.90, -half - 0.34), (-0.12, 3.72)):
        t74._box(bm_st, (1.14, 0.44, 0.16), (sx, sy, 0.16), bevel=0.006)
        t74._box(bm_st, (0.98, 0.38, 0.14), (sx, sy, 0.07), bevel=0.005)
    _finish_local(f"{name}_Steps", bm_st, t75.get_axis_timber_mat("weathered", "h"), root)

    bm_r = bmesh.new()
    t74._cyl(bm_r, 0.28, 0.62, (2.35, -half - 0.75, 0.31), segs=16)
    _finish_local(f"{name}_Drum", bm_r, get_mat("T76_CobaltPatch"), root)
    _orient = t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
#  2. COURTYARD COMPOUND
# ---------------------------------------------------------------------------
def build_courtyard(name: str = "Courtyard", loc=(0, 0, 0), rot_z: float = 0.0,
                    seed: int = 2201):
    """Three wings round a walled yard: the yard is the point, not the roofs."""
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    z0, hw, pitch = 0.30, 2.36, math.radians(20.0)
    half, over = 1.55, 0.40
    z_e = z0 + hw + 0.05

    wings = [(-6.0, 6.0, -5.4, -2.3, "y", -3.85, half),      # north wing
             (-6.0, -2.7, -5.4, 2.6, "x", -4.35, half),      # west wing
             (2.7, 6.0, -5.4, 2.6, "x", 4.35, half)]         # east wing
    roof = _roof(root, name, wings, z_e, pitch, over, rng)

    _deck(root, name, -6.0, 6.0, -5.4, -2.3, z0, rng)
    _deck(root, name + "W", -6.0, -2.7, -2.3, 2.6, z0, rng)
    _deck(root, name + "E", 2.7, 6.0, -2.3, 2.6, z0, rng)

    # one continuous shell: back, two flanks, two yard-facing walls, two yard sides
    _wall_run(root, f"{name}_Back", Vector((-6.0, -5.4, z0)), Vector((6.0, -5.4, z0)),
              z0, hw, [(-4.4, -3.3, 1.05, 1.80), (2.9, 4.0, 1.05, 1.80)], rng)
    _wall_run(root, f"{name}_West", Vector((-6.0, -5.4, z0)), Vector((-6.0, 2.6, z0)),
              z0, hw, [(-4.6, -3.5, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_East", Vector((6.0, 2.6, z0)), Vector((6.0, -5.4, z0)),
              z0, hw, [(-4.2, -3.1, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_FrontW", Vector((-6.0, 2.6, z0)), Vector((-2.7, 2.6, z0)),
              z0, hw, [(-1.9, -0.8, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_FrontE", Vector((2.7, 2.6, z0)), Vector((6.0, 2.6, z0)),
              z0, hw, [(-1.9, -0.8, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_YardW", Vector((-2.7, 2.6, z0)), Vector((-2.7, -2.3, z0)),
              z0, hw, [(-3.9, -2.8, 0.0, 2.02), (-1.2, -0.1, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_YardE", Vector((2.7, -2.3, z0)), Vector((2.7, 2.6, z0)),
              z0, hw, [(-3.2, -2.1, 0.0, 2.02), (-1.4, -0.3, 1.02, 1.82)], rng)
    _wall_run(root, f"{name}_YardN", Vector((-2.7, -2.3, z0)), Vector((2.7, -2.3, z0)),
              z0, hw, [(-2.5, -1.3, 0.0, 2.05), (0.6, 1.7, 1.02, 1.82)], rng)

    # gable plates on the two wings that show their ends
    _gable_plate(root, f"{name}_GW", Vector((-6.0, -3.85, roof["z_r"])), "x", half, z_e,
                 -1.0, WALL_POOL, rng)
    _gable_plate(root, f"{name}_GE", Vector((6.0, -3.85, roof["z_r"])), "x", half, z_e,
                 1.0, WALL_POOL, rng)

    # yard wall with a gate gap, on the south side
    bm_w = bmesh.new()
    for (x0, x1) in ((-6.0, -1.5), (1.5, 6.0)):
        t74._box(bm_w, (x1 - x0, 0.14, 1.55), ((x0 + x1) * 0.5, -2.3, 0.78), bevel=0.006)
    for gx in (-1.5, 1.5):
        t74._box(bm_w, (0.16, 0.20, 1.85), (gx, -2.3, 0.92), bevel=0.006)
    _finish_local(f"{name}_YardWall", bm_w, t75.get_axis_timber_mat("weathered", "v"), root)

    bm_g = bmesh.new()
    t74._box(bm_g, (1.44, 0.06, 1.62), (-0.76, -2.34, 0.85), rot=(0, 0.04, 0), bevel=0.006)
    t74._box(bm_g, (1.44, 0.06, 1.62), (0.78, -2.34, 0.85), rot=(0, -0.05, 0), bevel=0.006)
    _finish_local(f"{name}_GateLeaves", bm_g, get_mat("T76_MustardOchre"), root)

    _awning(root, name, Vector((-2.55, -2.28, z0 + 1.86)), Vector((2.55, -2.28, z0 + 1.86)),
            1.10, 0.26, rng)

    bm_p = bmesh.new()
    t74._box(bm_p, (1.9, 0.55, 0.08), (-1.55, -1.55, 0.62), bevel=0.006)
    for dx in (-0.75, 0.75):
        t74._box(bm_p, (0.09, 0.45, 0.62), (-1.55 + dx, -1.55, 0.31), bevel=0.005)
    t74._cyl(bm_p, 0.28, 0.62, (3.35, -1.55, 0.31), segs=16)
    _finish_local(f"{name}_YardProps", bm_p, t75.get_axis_timber_mat("silvered", "h"), root)
    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
#  3. SAWTOOTH WORKSHOP
# ---------------------------------------------------------------------------
def _saw_roof(root, name, x0, x1, y0, bays, bd, z_e, rise, rng, step=0.13):
    """One continuous sawtooth sheet: each bay rises to +Y, then drops vertically."""
    def prof(y):
        if y >= y0 + bays * bd:
            return z_e + rise
        f = ((y - y0) % bd) / bd
        return z_e + rise * f

    nx = int(round((x1 - x0) / step))
    ny = int(round(bays * bd / step))
    per_mat = {}
    for j in range(ny):
        ya, yb = y0 + j * (bays * bd / ny), y0 + (j + 1) * (bays * bd / ny)
        for i in range(nx):
            xa, xb = x0 + i * (x1 - x0) / nx, x0 + (i + 1) * (x1 - x0) / nx
            ya2, yb2 = min(ya, yb), max(ya, yb)
            # the corrugation comes from the material's normal map: real ribs at a
            # 0.13 sample pitch alias into a comb of alternating-lit fins
            verts = []
            for (px, py) in ((xa, ya2), (xb, ya2), (xb, yb2), (xa, yb2)):
                zz = prof(min(py, y0 + bays * bd - 1e-6)) + 0.004
                verts.append((px, py, zz))
            bay = min(bays - 1, int((0.5 * (ya2 + yb2) - y0) / bd))
            per_mat.setdefault(bay, []).append(verts)
    for bay, quads in sorted(per_mat.items()):
        bm = bmesh.new()
        for q in quads:
            bm.faces.new([bm.verts.new(Vector(p)) for p in q])
        bm.normal_update()
        for f in bm.faces:
            if f.normal.z < 0:
                f.normal_flip()
        _finish_local(f"{name}_Bay{bay}", bm,
                      get_mat(ROOF_POOL[bay % len(ROOF_POOL)]), root, smooth=True)

    # crisp barge boards along both sawtooth edges, following the profile
    bm_b = bmesh.new()
    for x in (x0, x1):
        for j in range(bays * 10):
            ya = y0 + j * bd * 0.1
            yb = ya + bd * 0.1
            za, zb = prof(ya) + 0.05, prof(yb) + 0.05
            t74._beam_between(bm_b, Vector((x, ya, za)), Vector((x, yb, zb)), 0.06, 0.09)
    _finish_local(f"{name}_Barge", bm_b, t75.get_axis_timber_mat("weathered", "h"), root)


def _saw_gable(name, coll_root, x, y0, bay_d, bays, z_base, rise, thick=0.045):
    """One side wall's sawtooth infill: per bay a right triangle rising to +Y."""
    import bmesh as _bm
    bm = _bm.new()
    for i in range(bays):
        ya = y0 + i * bay_d
        yb = ya + bay_d
        v0 = bm.verts.new((x - thick * 0.5, ya, z_base))
        v1 = bm.verts.new((x - thick * 0.5, yb, z_base + rise))
        v2 = bm.verts.new((x - thick * 0.5, yb, z_base))
        bm.faces.new((v0, v1, v2))
    bm.normal_update()
    _bm.ops.solidify(bm, thickness=thick)
    return _finish_local(name, bm, get_mat("T74_CorTen_Char"), coll_root)


def build_sawtooth_shed(name: str = "Sawtooth", loc=(0, 0, 0), rot_z: float = 0.0,
                        seed: int = 2301):
    """Workshop shed: three sawtooth bays stacked front-to-back, roller door, canopy."""
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    z0, hw = 0.26, 3.10
    bays = 3
    wid = 9.15
    depth = 7.0
    bay_d = depth / bays
    rise = 0.92
    z_e = z0 + hw + 0.05
    x0, x1 = -wid * 0.5, wid * 0.5
    y0 = -depth * 0.5

    _deck(root, name, x0 + 0.1, x1 - 0.1, y0, -y0, z0, rng)

    _saw_roof(root, name, x0, x1, y0, bays, bay_d, z_e, rise, rng)

    # the step at the back of each bay is a glazed north light
    for i in range(bays):
        yb = y0 + (i + 1) * bay_d
        t76._warped_sheet_v(f"{name}_Light{i}", [], root, wid - 0.12, rise + 0.03,
                            "T74_GalvBleach",
                            loc=(0.0, yb + 0.012, z_e + rise * 0.5),
                            rot=(0, 0, 0), profile="sinusoid", rib_depth=0.006,
                            rib_pitch=0.28, bow=0.002, corner_curl=0.0, rng=rng,
                            thickness=0.0020)

    for sx, tag in ((x0, "Left"), (x1, "Right")):
        _saw_gable(f"{name}_Gable{tag}", root, sx, y0, bay_d, bays, z_e, rise)

    _wall_run(root, f"{name}_Front", Vector((x0, y0, z0)), Vector((x1, y0, z0)),
              z0, hw,
              [(-2.2, 0.0, 0.0, 2.80), (1.35, 2.55, 1.10, 1.95)], rng)
    _wall_run(root, f"{name}_Back", Vector((x1, -y0, z0)), Vector((x0, -y0, z0)),
              z0, hw + rise, [(-2.6, -1.4, 1.05, 1.85), (1.9, 3.3, 1.05, 1.85)], rng)
    _wall_run(root, f"{name}_Left", Vector((x0, y0, z0)), Vector((x0, -y0, z0)),
              z0, hw, [(-1.5, -0.4, 1.05, 1.85)], rng)
    _wall_run(root, f"{name}_Right", Vector((x1, -y0, z0)), Vector((x1, y0, z0)),
              z0, hw, [(-2.3, -1.2, 1.05, 1.85)], rng)

    bm_rd = bmesh.new()
    t74._cyl(bm_rd, 0.19, 3.10, (0.6, y0 - 0.11, z0 + 2.84), rot=(0, math.pi * 0.5, 0),
             segs=14)
    t76._flush_steel_door(f"{name}_Roller", coll, root, Vector((0.6, y0 - 0.03, z0)), 0.0,
                          w=2.2, h=2.80, mat_key="T74_GalvBleach")
    _finish_local(f"{name}_RollerDrum", bm_rd, get_mat("T74_GalvBleach"), root)
    t76._flush_steel_door(f"{name}_StaffDoor", coll, root,
                          Vector((1.95, y0 - 0.03, z0)), 0.0, mat_key="T76_ForestGreen")

    _awning(root, name, Vector((x0 - 0.02, -y0 - 0.6, z_e - 0.10)),
            Vector((x0 - 0.02, y0 + 0.6, z_e - 0.10)), 2.15, 0.55, rng)

    bm_p = bmesh.new()
    for k in range(3):
        t74._box(bm_p, (1.15, 1.0, 0.85), (x0 + 1.4 + k * 1.25, 1.7, 0.43), bevel=0.008)
    t74._cyl(bm_p, 0.30, 0.90, (2.9, -2.2, 0.45), segs=16)
    _finish_local(f"{name}_Crates", bm_p, t75.get_axis_timber_mat("dry_pine", "h"), root)
    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
#  4. TWO-STOREY CORNER SHOP
# ---------------------------------------------------------------------------
def build_corner_shop(name: str = "CornerShop", loc=(0, 0, 0), rot_z: float = 0.0,
                      seed: int = 2401):
    """Two storeys on a corner: shopfront and awning below, balcony and rooms above."""
    rng = random.Random(seed)
    root, coll = t75._new_collection_root(name, loc=loc, rot_z=rot_z)
    z0 = 0.28
    hw1, hw2 = 2.62, 2.30          # ground and first floor wall heights
    z1 = z0 + hw1                   # first floor deck
    z2 = z1 + hw2                   # first floor wall head / eave
    pitch = math.radians(18.0)
    half, over = 2.10, 0.32
    w, d = 6.6, 4.2
    z_e = z2 + 0.10

    _deck(root, name, -w * 0.5, w * 0.5, -d * 0.5, d * 0.5, z0, rng)

    # ---- ground floor
    _wall_run(root, f"{name}_G_S", Vector((-w * 0.5, -d * 0.5, z0)),
              Vector((w * 0.5, -d * 0.5, z0)), z0, hw1,
              [(-2.5, 0.9, 0.0, 2.30), (2.0, 2.9, 1.05, 1.95)], rng)
    _wall_run(root, f"{name}_G_E", Vector((w * 0.5, -d * 0.5, z0)),
              Vector((w * 0.5, d * 0.5, z0)), z0, hw1, [(-1.1, 0.2, 1.05, 1.95)], rng)
    _wall_run(root, f"{name}_G_N", Vector((w * 0.5, d * 0.5, z0)),
              Vector((-w * 0.5, d * 0.5, z0)), z0, hw1, [(-1.2, 0.4, 1.05, 1.90)], rng)
    _wall_run(root, f"{name}_G_W", Vector((-w * 0.5, d * 0.5, z0)),
              Vector((-w * 0.5, -d * 0.5, z0)), z0, hw1, [(-1.4, -0.1, 0.0, 2.15)], rng)

    # ---- first floor, set back 0.35 on the shop front for the balcony
    bm_f = bmesh.new()
    t74._box(bm_f, (w - 0.30, d - 0.30, 0.16), (0.0, 0.0, z1), bevel=0.006)
    t74._box(bm_f, (w - 0.1, 0.10, 0.32), (0.0, -d * 0.5 + 0.05, z1 - 0.06), bevel=0.004)
    _finish_local(f"{name}_FirstFloor", bm_f, t75.get_axis_timber_mat("silvered", "h"), root)

    _wall_run(root, f"{name}_F_S", Vector((-w * 0.5 + 0.35, -d * 0.5 + 0.35, z1)),
              Vector((w * 0.5 - 0.35, -d * 0.5 + 0.35, z1)), z1, hw2,
              [(-2.2, -1.0, 0.95, 1.90), (0.7, 1.9, 0.95, 1.90)], rng)
    _wall_run(root, f"{name}_F_E", Vector((w * 0.5 - 0.35, -d * 0.5 + 0.35, z1)),
              Vector((w * 0.5 - 0.35, d * 0.5 - 0.15, z1)), z1, hw2,
              [(-1.4, -0.2, 0.95, 1.85)], rng)
    _wall_run(root, f"{name}_F_N", Vector((w * 0.5 - 0.35, d * 0.5 - 0.15, z1)),
              Vector((-w * 0.5 + 0.35, d * 0.5 - 0.15, z1)), z1, hw2,
              [(-0.9, 0.3, 0.95, 1.85)], rng)
    _wall_run(root, f"{name}_F_W", Vector((-w * 0.5 + 0.35, d * 0.5 - 0.15, z1)),
              Vector((-w * 0.5 + 0.35, -d * 0.5 + 0.35, z1)), z1, hw2,
              [(-1.5, -0.3, 0.95, 1.85), (0.6, 1.6, 0.95, 1.85)], rng)

    # ---- roof: single gable over the whole footprint
    wings = [(-w * 0.5 + 0.15, w * 0.5 - 0.15, -d * 0.5 + 0.15, d * 0.5 - 0.15, "y", 0.0,
              d * 0.5 - 0.15)]
    roof = _roof(root, name, wings, z_e, pitch, over, rng)

    # ---- balcony: deck, posts and rail across the shop front
    bm_b = bmesh.new()
    t74._box(bm_b, (w - 0.7, 0.62, 0.10), (0.0, -d * 0.5 - 0.18, z1 - 0.02), bevel=0.004)
    for px in (-w * 0.5 + 0.9, -0.6, w * 0.5 - 0.9):
        t74._box(bm_b, (0.10, 0.10, z1 - 0.10), (px, -d * 0.5 - 0.42, (z1 - 0.10) * 0.5),
                 bevel=0.003)
    _finish_local(f"{name}_Balcony", bm_b, t75.get_axis_timber_mat("weathered", "h"), root)
    t76._tubular_rail(f"{name}_BalconyRail", coll, root,
                      Vector((-w * 0.5 + 0.7, -d * 0.5 - 0.45, 0)),
                      Vector((w * 0.5 - 0.7, -d * 0.5 - 0.45, 0)), z1 + 0.02, 0.95,
                      "T76_SafetyYellow")

    # ---- exterior stair up the east flank
    t76._steel_stair_run(f"{name}_Stair", coll, root,
                         Vector((w * 0.5 + 0.95, -d * 0.5 - 0.30, 0.0)),
                         Vector((w * 0.5 + 0.30, -d * 0.5 + 2.60, z1 + 0.02)),
                         width=0.90, rail_mat="T76_SafetyYellow")

    # ---- shopfront: shutters, awning, sign板
    _awning(root, name, Vector((0.9, -d * 0.5 - 0.02, z0 + 2.24)),
            Vector((-2.5, -d * 0.5 - 0.02, z0 + 2.24)), 1.35, 0.34, rng)
    bm_sg = bmesh.new()
    t74._box(bm_sg, (2.5, 0.07, 0.72), (-0.8, -d * 0.5 - 0.10, z0 + 2.62), bevel=0.005)
    _finish_local(f"{name}_Sign", bm_sg, get_mat("T76_MustardOchre"), root)
    t74._build_shack_window(f"{name}_ShopWin", coll, root,
                            Vector((2.45, -d * 0.5 - 0.02, z0 + 1.50)), 0.0, 0.86, 0.90,
                            "barred_glass", rng)
    _gable_plate(root, f"{name}_GableW", Vector((-w * 0.5 + 0.15, 0.0, roof["z_r"])), "y",
                 d * 0.5 - 0.15, z_e, -1.0, WALL_POOL, rng)
    _gable_plate(root, f"{name}_GableE", Vector((w * 0.5 - 0.15, 0.0, roof["z_r"])), "y",
                 d * 0.5 - 0.15, z_e, 1.0, WALL_POOL, rng)

    bm_p = bmesh.new()
    t74._cyl(bm_p, 0.30, 0.62, (-2.6, -d * 0.5 - 0.85, 0.31), segs=16)
    t74._box(bm_p, (1.10, 0.55, 0.08), (1.9, -d * 0.5 - 0.80, 0.42), bevel=0.005)
    _finish_local(f"{name}_StreetProps", bm_p, get_mat("T76_CobaltPatch"), root)
    t76._orient_sheet_normals(root)
    return root, coll


# ---------------------------------------------------------------------------
#  RENDER
# ---------------------------------------------------------------------------
def _render(fname: str) -> None:
    path = os.path.join(HERE, fname)
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {path}")


def _scene(samples: int, rx: int, ry: int, seed: int, sun_rot: float = 128.0) -> None:
    t76._reset_t76_scene_caches()
    t74._setup_scene(samples=samples, res_x=rx, res_y=ry, sun_elev_deg=21.0,
                     sun_rot_deg=sun_rot, exposure=-1.22)
    t75._tune_galv_roughness()
    t74._add_hardpan_ground(seed=seed)


SPEC = {
    "lhouse": (build_l_house, (-7.8, 8.8, 5.4), (0.2, 1.4, 2.1), 31.0, "shack_t79_lhouse.png"),
    "court": (build_courtyard, (-9.4, 12.6, 5.6), (0.0, -0.6, 1.9), 30.0, "shack_t79_courtyard.png"),
    "saw": (build_sawtooth_shed, (15.4, 5.6, 8.0), (-0.4, 0.3, 2.7), 31.0, "shack_t79_sawtooth.png"),
    "shop": (build_corner_shop, (-11.6, 5.4, 4.6), (0.2, -0.6, 2.6), 30.0, "shack_t79_shop.png"),
}


# the sun default lights +Y elevations; shots taken from the other side need it swung
SUN = {}


def main() -> None:
    mode = os.environ.get("SHACK_T79_MODE", "styles").lower()
    if mode == "styles":
        _scene(36, 1680, 900, 501)
        build_l_house("S1_LHouse", loc=(-16.0, 0.0, 0.0), rot_z=math.radians(6.0))
        build_courtyard("S2_Courtyard", loc=(-3.4, 0.6, 0.0), rot_z=math.radians(-4.0))
        build_sawtooth_shed("S3_Sawtooth", loc=(9.6, -0.4, 0.0), rot_z=math.radians(7.0))
        build_corner_shop("S4_Shop", loc=(19.4, 0.2, 0.0), rot_z=math.radians(-6.0))
        t74._aim_cam((1.6, 42.0, 9.0), (1.6, 0.0, 2.6), lens=32.0)
        _render("shack_t79_styles.png")
        objs = list(bpy.data.objects)
        verts = sum(len(o.data.vertices) for o in objs if o.type == "MESH")
        faces = sum(len(o.data.polygons) for o in objs if o.type == "MESH")
        with open(os.path.join(HERE, "stats_t79_styles.json"), "w") as f:
            json.dump({"styles": 4, "objects": len(objs), "verts": verts, "faces": faces},
                      f, indent=2)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "shack_variants_t79_styles.blend"))
        print(f"SAVED shack_variants_t79_styles.blend objects={len(objs)} verts={verts} faces={faces}")
        return
    if mode in SPEC:
        fn, cam, tgt, lens, out = SPEC[mode]
        _scene(40, 1280, 800, 502, sun_rot=SUN.get(mode, 128.0))
        fn()
        t74._aim_cam(cam, tgt, lens=lens)
        _render(out)


if __name__ == "__main__":
    main()

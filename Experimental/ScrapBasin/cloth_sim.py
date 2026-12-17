"""Position-based cloth solver for hanging polythene, run outside Blender.

Blender's cloth modifier is useless for this set: it wants a bake, it collapses
zero-thickness sheets into self-intersecting mush, and its solver is not
reachable from the headless build.  So the drape is computed here, in plain
numpy, and only the *finished* vertices are handed to the mesh builder:

    from cloth_sim import Drape, Plane, Box, Cyl
    dr = Drape()
    dr.grid(fn=lambda u, v: ..., nu=40, nv=36, pins=lambda u, v: v > 0.98)
    dr.boxes.append(Box(center=(0, 0, 1.0), half=(2.3, 1.8, 0.1)))
    dr.settle(steps=260)
    pos = dr.positions()          # (N, 3) settled, world/local space

Method: Verlet integration + Jacobi position-based distance projection, with
distance constraints built from the *initial* surface, so any extra material in
the sheet (ripples, slack, overhang) survives the solve as folds and sag instead
of being stretched out.  Colliders are half-spaces, yawed boxes and vertical
cylinders, each with friction: plastic grips what it is thrown over, which is
what stops a tarp sliding off a roof.

Everything is deliberately cheap and boring: no bending model beyond weak
second-neighbour links, no self-collision, no aerodynamics.  At 40 mm vertex
spacing the visual result is folds and catenaries, which is all the renders saw.
"""

from __future__ import annotations

import math

import numpy as np


# --------------------------------------------------------------------------- #
#  Colliders
# --------------------------------------------------------------------------- #
class Plane:
    """Half-space: points must stay on the +normal side (or the -normal side)."""

    def __init__(self, point, normal, keep_positive=True, friction=0.55):
        n = np.asarray(normal, dtype=np.float64)
        self.q = np.asarray(point, dtype=np.float64)
        self.n = n / (np.linalg.norm(n) + 1e-12)
        self.keep_positive = keep_positive
        self.friction = friction

    def resolve(self, p, prev):
        d = (p - self.q) @ self.n
        if self.keep_positive:
            hit = d < 0.0
            push = -d[hit]
        else:
            hit = d > 0.0
            push = -d[hit]
        if not np.any(hit):
            return 0
        p[hit] += np.outer(push, self.n)
        _friction(p, prev, hit, self.n, self.friction)
        return int(hit.sum())


class Rect:
    """Finite half-space: the region a sheet must stay on one side of.

    A roof pitch is a plane, but only over the footprint of the roof: modelled as
    an infinite half-space, the far slope's plane lifts every sheet behind the
    ridge into the sky.  So the rectangle is explicit.
    """

    def __init__(self, point, normal, u=(1.0, 0.0, 0.0), half_u=1e9, half_v=1e9,
                 keep_positive=True, friction=0.5, depth=0.25):
        n = np.asarray(normal, float)
        self.n = n / (np.linalg.norm(n) + 1e-12)
        uu = np.asarray(u, float)
        uu = uu - self.n * float(uu @ self.n)
        self.u = uu / (np.linalg.norm(uu) + 1e-12)
        self.v = np.cross(self.n, self.u)
        self.q = np.asarray(point, float)
        self.half_u, self.half_v = float(half_u), float(half_v)
        self.keep_positive = keep_positive
        self.friction = friction
        # How far *below* the surface the collider still reaches.  A half-space is
        # only safe for the ground; a roof plane modelled as an infinite half-space
        # teleports every wall sheet inside the shack up onto the roof.
        self.depth = float(depth)

    def resolve(self, p, prev):
        d = p - self.q
        a = d @ self.u
        b = d @ self.v
        n_dist = d @ self.n
        inside = (np.abs(a) <= self.half_u) & (np.abs(b) <= self.half_v)
        near = (n_dist > -self.depth) if self.keep_positive else (n_dist < self.depth)
        hit = inside & near & ((n_dist < 0.0) if self.keep_positive else (n_dist > 0.0))
        if not np.any(hit):
            return 0
        p[hit] -= np.outer(n_dist[hit], self.n)
        _friction(p, prev, hit, self.n, self.friction)
        return int(hit.sum())


class Box:
    """Box with an arbitrary yaw/pitch/roll (roof slopes are pitched slabs).

    Finite, unlike a half-space: a roof plane modelled as an infinite half-space
    would launch every sheet on the other side of the ridge into the sky, which is
    exactly what the first attempt at this did.
    """

    def __init__(self, center, half, yaw=0.0, pitch=0.0, roll=0.0, friction=0.5):
        self.c = np.asarray(center, dtype=np.float64)
        self.h = np.asarray(half, dtype=np.float64)
        cz, sz = math.cos(yaw), math.sin(yaw)
        cx, sx = math.cos(pitch), math.sin(pitch)
        cy, sy = math.cos(roll), math.sin(roll)
        rz = np.array([[cz, -sz, 0.0], [sz, cz, 0.0], [0.0, 0.0, 1.0]])
        rx = np.array([[1.0, 0.0, 0.0], [0.0, cx, -sx], [0.0, sx, cx]])
        ry = np.array([[cy, 0.0, sy], [0.0, 1.0, 0.0], [-sy, 0.0, cy]])
        self.R = rz @ rx @ ry
        self.friction = friction

    def _to_local(self, d):
        return d @ self.R

    def _to_world(self, v):
        return v @ self.R.T

    def resolve(self, p, prev):
        loc = self._to_local(p - self.c)
        inside = np.all(np.abs(loc) < self.h, axis=1)
        if not np.any(inside):
            return 0
        pen = self.h - np.abs(loc[inside])
        axis = np.argmin(pen, axis=1)
        rows = np.arange(pen.shape[0])
        depth = pen[rows, axis]
        sign = np.sign(loc[inside][rows, axis])
        sign[sign == 0.0] = 1.0
        n_loc = np.zeros((rows.size, 3))
        n_loc[rows, axis] = sign
        n_world = self._to_world(n_loc)
        p[inside] += n_world * depth[:, None]
        _friction(p, prev, inside, None, self.friction, normals=n_world)
        return int(inside.sum())


class Cyl:
    """Vertical cylinder: axis along Z (posts, poles, lashings, rope lines)."""

    def __init__(self, center_xy, radius, z0=-1e9, z1=1e9, friction=0.4):
        self.c = np.asarray(center_xy, dtype=np.float64)[:2]
        self.r = float(radius)
        self.z0, self.z1 = float(z0), float(z1)
        self.friction = friction

    def resolve(self, p, prev):
        d = p[:, :2] - self.c
        dist = np.linalg.norm(d, axis=1)
        hit = (dist < self.r) & (p[:, 2] > self.z0) & (p[:, 2] < self.z1)
        if not np.any(hit):
            return 0
        n = np.zeros((int(hit.sum()), 3))
        safe = np.maximum(dist[hit], 1e-9)
        n[:, 0] = d[hit, 0] / safe
        n[:, 1] = d[hit, 1] / safe
        p[hit, :2] = self.c + n[:, :2] * self.r
        _friction(p, prev, hit, n, self.friction)
        return int(hit.sum())


def _friction(p, prev, mask, normal, mu, normals=None):
    """Kill most of the tangential velocity of the vertices in contact."""
    if mu <= 0.0:
        return
    v = p[mask] - prev[mask]
    n = normals if normals is not None else normal
    vn = np.sum(v * n, axis=1)[:, None] * n
    vt = v - vn
    p_masked = p[mask]
    p[mask] = p_masked - vt * mu


# --------------------------------------------------------------------------- #
#  Solver
# --------------------------------------------------------------------------- #
class Drape:
    """A bag of independent cloth grids solved together in one vertex array."""

    def __init__(self, gravity=-9.81, damping=0.008):
        self.gravity = gravity
        self.damping = damping
        self.planes: list[Plane] = []
        self.boxes: list[Box] = []
        self.cyls: list[Cyl] = []
        self._p = np.zeros((0, 3))
        self._prev = np.zeros((0, 3))
        self._inv = np.zeros(0)
        self._ca: list[np.ndarray] = []
        self._cb: list[np.ndarray] = []
        self._rest: list[np.ndarray] = []
        self._w: list[np.ndarray] = []
        self._grids: list[dict] = []
        self._count = 0
        self.stats: dict = {}

    # -- construction -------------------------------------------------------
    def grid(self, fn, nu: int, nv: int, pins=None, stiffness: float = 1.0,
             bend_stiffness: float = 0.22, shear_stiffness: float = 1.0,
             thickness: float = 0.0, name: str = "sheet"):
        """Add one sheet.  ``fn(u, v)`` maps (0..1, 0..1) to a local position."""
        nu, nv = int(nu), int(nv)
        us = np.linspace(0.0, 1.0, nu + 1)
        vs = np.linspace(0.0, 1.0, nv + 1)
        pos = np.zeros(((nu + 1) * (nv + 1), 3))
        for j, v in enumerate(vs):
            for i, u in enumerate(us):
                pos[j * (nu + 1) + i] = fn(u, v)
        n = pos.shape[0]
        self._p = np.vstack([self._p, pos])
        self._prev = np.vstack([self._prev, pos])
        inv = np.ones(n)
        if pins is not None:
            for j, v in enumerate(vs):
                for i, u in enumerate(us):
                    if pins(u, v):
                        inv[j * (nu + 1) + i] = 0.0
        self._inv = np.concatenate([self._inv, inv])
        base = self._count
        self._count += n

        def ix(i, j):
            return base + j * (nu + 1) + i

        a, b, r, w = [], [], [], []

        def link(i0, j0, i1, j1, stiff, soft):
            if not (0 <= i0 <= nu and 0 <= i1 <= nu and 0 <= j0 <= nv and 0 <= j1 <= nv):
                return
            pa, pb = ix(i0, j0), ix(i1, j1)
            length = float(np.linalg.norm(pos[pb - base] - pos[pa - base]))
            if length < 1e-6:
                return
            a.append(pa)
            b.append(pb)
            r.append(length)
            w.append(stiff)

        # structural
        for j in range(nv + 1):
            for i in range(nu + 1):
                link(i, j, i + 1, j, stiffness, False)
                link(i, j, i, j + 1, stiffness, False)
        # shear (both diagonals)
        for j in range(nv):
            for i in range(nu):
                link(i, j, i + 1, j + 1, shear_stiffness * 0.5, True)
                link(i + 1, j, i, j + 1, shear_stiffness * 0.5, True)
        # weak bend / second neighbour, keeps broad folds instead of crumple
        for j in range(nv + 1):
            for i in range(nu + 1):
                link(i, j, i + 2, j, bend_stiffness, True)
                link(i, j, i, j + 2, bend_stiffness, True)

        self._ca.append(np.asarray(a, dtype=np.int64))
        self._cb.append(np.asarray(b, dtype=np.int64))
        self._rest.append(np.asarray(r, dtype=np.float64))
        self._w.append(np.asarray(w, dtype=np.float64))
        self._grids.append(dict(name=name, base=base, n=n, nu=nu, nv=nv,
                                thickness=thickness, pins=inv.copy()))
        return len(self._grids) - 1

    def pin_at(self, gidx: int, iu: int, iv: int, target=None) -> None:
        """Pin one vertex, optionally dragging it to a knot / tie-off point."""
        g = self._grids[gidx]
        idx = g["base"] + iv * (g["nu"] + 1) + iu
        self._inv[idx] = 0.0
        if target is not None:
            self._p[idx] = np.asarray(target, dtype=np.float64)
            self._prev[idx] = self._p[idx]

    def add_pin(self, idx: int, mask) -> None:
        g = self._grids[idx]
        nu = g["nu"]
        for j in range(g["nv"] + 1):
            for i in range(nu + 1):
                if mask(i / nu, j / g["nv"]):
                    self._inv[g["base"] + j * (nu + 1) + i] = 0.0

    # -- simulation ---------------------------------------------------------
    def step(self, dt: float, iters: int = 10) -> None:
        if not hasattr(self, "_degree"):
            self._refresh_degree()
        p, prev, inv = self._p, self._prev, self._inv
        acc = np.array([0.0, 0.0, self.gravity]) * dt * dt
        v = (p - prev) * (1.0 - self.damping)
        # A sheet flung by a collider must not carry that energy into the next step.
        speed = np.linalg.norm(v, axis=1)
        limit = 0.06
        fast = speed > limit
        if np.any(fast):
            v[fast] *= (limit / speed[fast])[:, None]
        prev[:] = p
        p += v + acc * inv[:, None]
        for _ in range(iters):
            self._project()
            self._collide()

    def _project(self, relax: float = 0.85) -> None:
        """One Jacobi pass.  Corrections must be *scattered*, never fancy-indexed:
        the same vertex appears in a dozen links, and ``p[a] += x`` would keep only
        the last write, which makes the sheet jitter and then explode."""
        p, inv = self._p, self._inv
        corr = np.zeros_like(p)
        for a, b, rest, w in zip(self._ca, self._cb, self._rest, self._w):
            d = p[b] - p[a]
            length = np.linalg.norm(d, axis=1) + 1e-12
            diff = (length - rest) / length * w
            wa, wb = inv[a], inv[b]
            tot = wa + wb
            scale = np.where(tot > 1e-9, diff / np.maximum(tot, 1e-9), 0.0)
            dd = d * scale[:, None]
            np.add.at(corr, a, dd * wa[:, None])
            np.add.at(corr, b, -dd * wb[:, None])
        # Jacobi has to *average* the links that meet at a vertex: summing them
        # overshoots eight ways at once and the sheet tears itself apart.
        p += corr * (relax / self._degree)

    def _collide(self) -> None:
        for c in self.planes:
            c.resolve(self._p, self._prev)
        for c in self.boxes:
            c.resolve(self._p, self._prev)
        for c in self.cyls:
            c.resolve(self._p, self._prev)
        # pinned vertices are absolute
        pin = self._inv <= 0.0
        self._p[pin] = self._prev[pin] = self._pin_targets[pin]

    @property
    def _pin_targets(self):
        if not hasattr(self, "_targets"):
            self._targets = self._p.copy()
        return self._targets

    def _refresh_degree(self) -> None:
        deg = np.zeros(self._count)
        for a, b in zip(self._ca, self._cb):
            deg += np.bincount(a, minlength=self._count) + np.bincount(b, minlength=self._count)
        self._degree = np.maximum(deg, 1.0)[:, None]  # (N, 1)

    def settle(self, steps: int = 240, dt: float = 1.0 / 90.0, iters: int = 10,
               warmup: int = 0) -> dict:
        # remember where the pins live so collisions can never drag them
        self._targets = self._p.copy()
        self._refresh_degree()
        for _ in range(warmup):
            self.step(dt * 0.5, iters)
        for _ in range(steps):
            self.step(dt, iters)
        self.stats = self.measure()
        return self.stats

    # -- results ------------------------------------------------------------
    def measure(self) -> dict:
        out = {"sheets": len(self._grids), "verts": int(self._p.shape[0])}
        rest_len = sum(float(np.sum(r)) for r in self._rest)
        cur_len = sum(float(np.sum(np.linalg.norm(self._p[b] - self._p[a], axis=1)))
                      for a, b in zip(self._ca, self._cb))
        out["stretch_pct"] = round(100.0 * (cur_len / max(rest_len, 1e-9) - 1.0), 3)
        moved = np.linalg.norm(self._p - self._targets, axis=1)
        out["max_drop"] = round(float(moved.max()), 3)
        # worst penetration into any box collider
        worst = 0.0
        for c in self.boxes:
            loc = c._to_local(self._p - c.c)
            inside = np.all(np.abs(loc) < c.h, axis=1)
            if np.any(inside):
                pen = c.h - np.abs(loc[inside])
                worst = max(worst, float(pen.min(axis=1).max()))
        out["worst_box_penetration"] = round(worst, 4)
        return out

    def positions(self) -> np.ndarray:
        return self._p.copy()

    def grid_positions(self, idx: int) -> tuple[np.ndarray, int, int]:
        g = self._grids[idx]
        n, nu = g["n"], g["nu"]
        return self._p[g["base"]:g["base"] + n].reshape(g["nv"] + 1, nu + 1, 3), nu, g["nv"]

    def grid_names(self) -> list[str]:
        return [g["name"] for g in self._grids]

import * as T from "three";

const { sin, cos, PI } = Math;
const V = T.Vector3;

export type CypressAsset = {
  geometry: T.BufferGeometry;
  tips: T.Vector3[];
  moss: T.Vector3[];
  vines: T.Vector3[];
};

// Watertight manifold ring-extrusion with side portals (Euler characteristic = 2).
// No detached cylinder intersections or internal caps.
export function cypress(r: () => number, colossal = false): CypressAsset {
  const pts: T.Vector3[] = [];
  const faces: number[] = [];
  const tips: T.Vector3[] = [];
  const moss: T.Vector3[] = [];
  const vines: T.Vector3[] = [];

  function point(p: T.Vector3) {
    return pts.push(p) - 1;
  }
  function cap(ring: number[], p: T.Vector3) {
    const m = point(p);
    ring.forEach((v, i) => faces.push(v, ring[(i + 1) % ring.length], m));
  }

  const twist = r() * 6.28;
  const lean = (r() - 0.5) * (colossal ? 4.8 : 3.6);
  const topH = colossal ? 24.5 : 17.5;
  const trunkBase = colossal ? 1.18 : 0.76;
  const buttressFlare = colossal ? 2.65 : 1.55;

  const center = (h: number) =>
    new V(
      (colossal ? 0.42 : 0.29) * sin(h * (colossal ? 0.36 : 0.51) + twist) +
        (lean * h) / topH,
      h,
      (colossal ? 0.46 : 0.31) * cos((colossal ? 0.39 : 0.56) * h + twist) +
        h * 0.04,
    );

  function loft(
    rings: number[][],
    holes: number[][],
    grow: (loop: number[], j: number, i: number) => void,
  ) {
    const n = rings[0].length;
    const at = (j: number, i: number) => rings[j][(i + n) % n];
    for (let j = 0; j < rings.length - 1; j++) {
      for (let i = 0; i < n; i++) {
        if (
          holes.some(
            ([y, x, w, h]) => j >= y && j < y + h && (i - x + n) % n < w,
          )
        ) {
          continue;
        }
        faces.push(
          at(j, i),
          at(j, i + 1),
          at(j + 1, i),
          at(j + 1, i),
          at(j, i + 1),
          at(j + 1, i + 1),
        );
      }
    }
    for (const [y, x, w, h] of holes) {
      const loop: number[] = [];
      for (let i = 0; i < w; i++) loop.push(at(y, x + i));
      for (let j = 0; j < h; j++) loop.push(at(y + j, x + w));
      for (let i = w; i > 0; i--) loop.push(at(y + h, x + i));
      for (let j = h; j > 0; j--) loop.push(at(y + j, x));
      grow(loop, y, x);
    }
  }

  function limb(
    start: number[],
    path: T.Vector3[],
    radius: number,
    depth: number,
    isRoot: boolean,
  ) {
    const rings = [start];
    const n = start.length;
    let axis = pts[start[0]].clone().sub(path[0]).normalize();
    for (let j = 1; j < path.length; j++) {
      const tangent = path[Math.min(j + 1, path.length - 1)]
        .clone()
        .sub(path[j - 1])
        .normalize();
      let other = tangent.clone().cross(axis);
      if (other.lengthSq() < 1e-6)
        other = tangent.clone().cross(new V(0, 1, 0));
      if (other.lengthSq() < 1e-6)
        other = tangent.clone().cross(new V(1, 0, 0));
      other.normalize();
      axis = other.clone().cross(tangent).normalize();
      const t = (j - 1) / (path.length - 1);
      const rad = radius * Math.max(0.14, (1 - t) ** (isRoot ? 0.85 : 0.92));
      rings.push(
        start.map((_, i) => {
          const a = (i * 2 * PI) / n;
          return point(
            path[j]
              .clone()
              .addScaledVector(axis, cos(a) * rad)
              .addScaledVector(other, sin(a) * rad),
          );
        }),
      );
    }
    cap(rings[rings.length - 1], path[path.length - 1]);
    const end = path[path.length - 1];
    if (!isRoot && end.y > 3.2 && path.length > 5) {
      tips.push(end.clone());
      // Record drooping crown tip + mid-branch tips for fuller layered canopy
      if (path.length > 6) {
        tips.push(path[path.length - 3].clone());
        vines.push(path[Math.floor(path.length * 0.55)].clone());
        vines.push(path[Math.floor(path.length * 0.78)].clone());
        moss.push(path[Math.floor(path.length * 0.45)].clone());
        moss.push(path[Math.floor(path.length * 0.72)].clone());
      }
    }

    const forks: number[][] = [];
    if (!isRoot && depth > 0 && path.length >= 10) {
      forks.push([3, 2, 2, 2], [6, 6, 2, 2]);
    }
    const fineFork = !isRoot && depth === 0 && path.length === 6;
    if (fineFork) forks.push([2, 3, 1, 1]);
    loft(rings, forks, (loop, j) => {
      if (fineFork) {
        const base = path[2].clone().lerp(path[3], 0.5);
        const twig = pts[loop[0]].clone().sub(base);
        twig.y = 0.035;
        twig.normalize().multiplyScalar(colossal ? 1.8 : 1.13);
        const fine = [base];
        for (let k = 1; k <= 4; k++) {
          const t = k * 0.25;
          const point = base.clone().addScaledVector(twig, t);
          point.y += 0.17 * sin(t * 3.45) - 0.43 * t * t;
          fine.push(point);
        }
        limb(loop, fine, radius * 0.29, 0, false);
        return;
      }
      const org = path[j + 1].clone();
      const d = pts[loop[1]].clone().sub(org);
      d.y = 0;
      if (d.lengthSq() < 1e-6) d.set(1, 0, 0);
      const span = (colossal ? 2.4 : 1.45) + r() * (colossal ? 1.8 : 1.15);
      d.normalize().multiplyScalar(span);
      // Graceful flat-topped cypress sub-branches reaching slightly up then fanning out
      d.y = 0.55 + r() * (colossal ? 2.2 : 1.65);
      const branch = [org];
      for (let k = 1; k < 6; k++) {
        const t = k / 5;
        branch.push(
          org
            .clone()
            .addScaledVector(d, t)
            .add(
              new V(
                0.22 * sin(k * 1.1 + twist),
                0.48 * sin(PI * t) - (0.38 + 0.32 * cos(twist + j)) * t * t,
                0.24 * cos(k * 1.2 + twist),
              ),
            ),
        );
      }
      limb(loop, branch, radius * 0.46, depth - 1, false);
      tips.push(branch[3].clone());
      moss.push(org.clone());
      vines.push(branch[3].clone());
    });
  }

  const ys = colossal
    ? [-1.6, -0.36, 0.34, 1.05, 1.95, 3.05, 4.35, 6.0]
    : [-1, -0.24, 0.22, 0.71, 1.34, 2.1, 3, 4.2];
  for (let j = 0; j <= 20; j++) {
    ys.push(colossal ? 7.0 + j * 0.87 : 5 + j * 0.61);
  }

  const rings = ys.map((h) =>
    Array.from({ length: 24 }, (_, i) => {
      const a = (-i * PI) / 12 + 0.03 * h;
      const flute =
        0.66 + 0.29 * sin(a * 7 + twist) + 0.14 * cos(11 * a + twist * 0.4);
      const rad =
        (trunkBase -
          (colossal ? 0.041 : 0.036) * h +
          buttressFlare *
            Math.exp(-Math.max(h, 0) * (colossal ? 0.65 : 0.93)) *
            flute) *
        (0.95 + 0.09 * r() + 0.068 * sin(a * 8 + h * 0.31));
      return point(center(h).add(new V(cos(a) * rad, 0, sin(a) * rad)));
    }),
  );

  cap([...rings[0]].reverse(), center(ys[0]));
  cap(rings.at(-1)!, center(topH));
  tips.push(center(topH));

  // 6 sprawling buttress roots + 10 staggered primary crown limbs
  const holes = Array.from({ length: 6 }, (_, i) => [1, i * 4, 3, 3]);
  const branchCount = colossal ? 10 : 9;
  for (let i = 0; i < branchCount; i++) {
    holes.push([8 + i * 2, Math.floor(i * 9.1 + twist) % 24, 3, 2]);
  }

  loft(rings, holes, (loop, j, i) => {
    const isRoot = j === 1;
    const h = ys[j + 1];
    const a = (-(i + 1.5) * PI) / 12 + 0.03 * h;
    const dir = new V(cos(a), 0, sin(a));
    const org = center(h);
    const path = [org];
    const len = isRoot
      ? (colossal ? 6.2 : 3.4) + r() * (colossal ? 3.8 : 1.7)
      : (colossal ? 6.2 : 4.1) + r() * (colossal ? 3.4 : 2.3);
    const up = colossal ? 1.4 + r() * 4.2 : 1.0 + r() * 3.4;

    for (let k = 1; k <= 10; k++) {
      const t = k / 10;
      const dist = isRoot
        ? (colossal ? 2.4 : 1.58) + (len - (colossal ? 2.4 : 1.58)) * t
        : 0.5 + len * t;
      const p = org.clone().addScaledVector(dir, dist);
      p.y = isRoot
        ? (colossal ? 1.1 : 0.6) -
          (colossal ? 1.85 : 1.05) * t +
          (colossal ? 0.38 : 0.24) * sin(7.2 * t + twist)
        : h +
          0.65 * t +
          up * t * (1 - 0.16 * t) +
          0.32 * sin(8.5 * t + twist) +
          r() * 0.18;
      p.x += (isRoot ? 0.65 : 0.4) * sin(t * 7 + twist) * t;
      p.z += (isRoot ? 0.65 : 0.6) * cos(t * 8 + twist) * t;
      path.push(p);
    }

    limb(
      loop,
      path,
      isRoot
        ? colossal
          ? 0.84
          : 0.52
        : (colossal ? 0.52 : 0.34) * (1.18 - (h - (colossal ? 7 : 5)) * 0.036),
      isRoot ? 0 : 1,
      isRoot,
    );
  });

  // Taubin-style smoothing pass for organic buttress bark continuity
  const adj = pts.map(() => new Set<number>());
  for (let j = 0; j < faces.length; j += 3) {
    for (let i = 0; i < 3; i++) {
      const a = faces[j + i];
      const b = faces[j + ((i + 1) % 3)];
      adj[a].add(b);
      adj[b].add(a);
    }
  }
  for (const weight of [0.34, -0.12, 0.28]) {
    const next = pts.map((p, i) => {
      const sum = new V();
      adj[i].forEach((k) => sum.add(pts[k]));
      return adj[i].size
        ? p.clone().lerp(sum.multiplyScalar(1 / adj[i].size), weight)
        : p;
    });
    pts.splice(0, pts.length, ...next);
  }

  const remap = new Map<number, number>();
  const used = pts.filter((_, i) => {
    if (!adj[i].size) return false;
    remap.set(i, remap.size);
    return true;
  });
  const geometry = new T.BufferGeometry().setFromPoints(used);
  geometry.setIndex(faces.map((i) => remap.get(i)!));
  geometry.computeVertexNormals();
  return { geometry, tips, moss, vines };
}

// Helper to sweep an organic fluted bark tube along any Catmull-Rom path
function sweepOrganicTube(
  path: T.Vector3[],
  radiusAt: (t: number, angle: number) => number,
  radialSegs = 12,
  twist = 0,
  capEnds = true,
) {
  const pos: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  const curve = new T.CatmullRomCurve3(path, false, "centripetal");
  const segs = Math.max(12, path.length * 4);
  const frames = curve.computeFrenetFrames(segs, false);

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    for (let j = 0; j < radialSegs; j++) {
      const a = (j * 2 * PI) / radialSegs + twist * t;
      const rad = radiusAt(t, a);
      const vx = p.x + (N.x * cos(a) + B.x * sin(a)) * rad;
      const vy = p.y + (N.y * cos(a) + B.y * sin(a)) * rad;
      const vz = p.z + (N.z * cos(a) + B.z * sin(a)) * rad;
      pos.push(vx, vy, vz);
      uvs.push(j / radialSegs, t);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * radialSegs + j;
      const b = i * radialSegs + ((j + 1) % radialSegs);
      const c = (i + 1) * radialSegs + j;
      const d = (i + 1) * radialSegs + ((j + 1) % radialSegs);
      idx.push(a, b, c, b, d, c);
    }
  }

  if (capEnds) {
    const startP = curve.getPointAt(0);
    const sIdx = pos.length / 3;
    pos.push(startP.x, startP.y, startP.z);
    uvs.push(0.5, 0);
    for (let j = 0; j < radialSegs; j++) {
      idx.push(sIdx, (j + 1) % radialSegs, j);
    }
    const endP = curve.getPointAt(1);
    const eIdx = pos.length / 3;
    pos.push(endP.x, endP.y, endP.z);
    uvs.push(0.5, 1);
    const base = segs * radialSegs;
    for (let j = 0; j < radialSegs; j++) {
      idx.push(eIdx, base + j, base + ((j + 1) % radialSegs));
    }
  }

  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Merge multiple indexed BufferGeometries into one
export function mergeGeometries(geos: T.BufferGeometry[]): T.BufferGeometry {
  let vertCount = 0;
  let idxCount = 0;
  for (const g of geos) {
    vertCount += g.attributes.position.count;
    idxCount += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(vertCount * 3);
  const norm = new Float32Array(vertCount * 3);
  const uv = new Float32Array(vertCount * 2);
  const idx = new Uint32Array(idxCount);
  let vo = 0;
  let io = 0;
  for (const g of geos) {
    const p = g.attributes.position as T.BufferAttribute;
    const n = g.attributes.normal as T.BufferAttribute;
    const u = g.attributes.uv as T.BufferAttribute;
    pos.set(p.array as Float32Array, vo * 3);
    norm.set(n.array as Float32Array, vo * 3);
    if (u) uv.set(u.array as Float32Array, vo * 2);
    if (g.index) {
      const gi = g.index.array;
      for (let i = 0; i < gi.length; i++) idx[io + i] = gi[i] + vo;
      io += gi.length;
    } else {
      for (let i = 0; i < p.count; i++) idx[io + i] = i + vo;
      io += p.count;
    }
    vo += p.count;
    g.dispose();
  }
  const out = new T.BufferGeometry();
  out.setAttribute("position", new T.BufferAttribute(pos, 3));
  out.setAttribute("normal", new T.BufferAttribute(norm, 3));
  out.setAttribute("uv", new T.BufferAttribute(uv, 2));
  out.setIndex(new T.BufferAttribute(idx, 1));
  return out;
}

// Monumental braided root arch spanning over roads or rivers so players weave underneath
export function rootArchGeometry(r: () => number) {
  const phase = r() * 6.28;
  const halfSpan = 6.8 + r() * 2.4; // 13.6..18.4 m wide span!
  const archH = 8.15 + r() * 1.35;
  const mainPath: T.Vector3[] = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = -halfSpan + t * halfSpan * 2;
    const arc = Math.sin(t * PI);
    const y =
      -2.1 +
      (archH + 2.1) * Math.pow(arc, 0.59) +
      0.51 * sin(t * 11 + phase) +
      0.17 * cos(t * 23);
    const z = 1.05 * sin(t * PI * 1.8 + phase) + 0.32 * cos(t * 7);
    mainPath.push(new V(x, y, z));
  }

  const parts: T.BufferGeometry[] = [];
  const baseThick = 0.78 + r() * 0.36;
  parts.push(
    sweepOrganicTube(
      mainPath,
      (t, a) => {
        const endFlare = 1 + 0.85 * Math.pow(Math.abs(t * 2 - 1), 2.4);
        const ridge = 1 + 0.22 * sin(a * 5 + t * 8 + phase) + 0.1 * cos(a * 9);
        return baseThick * endFlare * ridge;
      },
      14,
      1.6,
    ),
  );

  // Braided secondary root strand spiraling around the primary arch
  const strandPath: T.Vector3[] = mainPath.map((p, i) => {
    const t = i / (mainPath.length - 1);
    const wrap = t * PI * 2.4 + phase;
    const off = baseThick * (0.65 + 0.25 * Math.sin(t * PI));
    return new V(p.x, p.y + sin(wrap) * off * 0.85, p.z + cos(wrap) * off);
  });
  parts.push(
    sweepOrganicTube(
      strandPath,
      (t, a) => {
        const endFlare = 1 + 0.65 * Math.pow(Math.abs(t * 2 - 1), 2.1);
        return baseThick * 0.42 * endFlare * (1 + 0.18 * sin(a * 4 + phase));
      },
      9,
      -1.8,
    ),
  );

  // Woody runners spiral across the weathered face and bury their ends inside it.
  for (let k = 0; k < 4; k++) {
    const runner = mainPath.map((p, i) => {
      const t = i / 14,
        a = k * 1.58 + sin(t * 10 + k) * 0.85 + t * 3.9;
      const width =
        baseThick *
        (0.96 + 0.22 * sin(t * 14 + k)) *
        Math.min(1, t * 7, (1 - t) * 7);
      return p
        .clone()
        .add(new V(0.16 * sin(t * 11 + k), width * cos(a), width * sin(a)));
    });
    parts.push(
      sweepOrganicTube(
        runner,
        (t, a) =>
          0.09 + 0.084 * (1 + sin(15 * t + k)) + 0.024 * cos(5 * a + t * 4),
        7,
        0.7,
      ),
    );
  }
  // Twin side buttress spurs gripping down into the mudbank
  const spurAnchors = [mainPath[2], mainPath[12]];
  for (let s = 0; s < 2; s++) {
    const anchor = spurAnchors[s];
    const sign = s === 0 ? -1 : 1;
    const spur = [
      anchor.clone().add(new V(0, 0.2, 0)),
      anchor.clone().add(new V(sign * 1.4, -1.1, (s === 0 ? 1 : -1) * 1.8)),
      anchor
        .clone()
        .add(new V(sign * 3.1, -anchor.y - 2.1, (s === 0 ? 1 : -1) * 3.2)),
    ];
    parts.push(
      sweepOrganicTube(
        spur,
        (t, a) => baseThick * (0.58 - 0.18 * t) * (1 + 0.16 * sin(a * 5)),
        8,
        0.5,
      ),
    );
  }

  // Vine & moss anchor points along the underside of the arch crest
  const vineAnchors: T.Vector3[] = [];
  for (let i = 2; i <= 12; i++) {
    vineAnchors.push(mainPath[i].clone().add(new V(0, -0.45, 0)));
  }

  return {
    geometry: mergeGeometries(parts),
    vineAnchors,
    halfSpan,
    archH,
  };
}

// Serpentine sprawling ground root snaking from a buttress onto mudbanks & road shoulders
export function sprawlingRootGeometry(r: () => number) {
  const phase = r() * 6.28;
  const len = 7.5 + r() * 5.2;
  const pts: T.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = t * len;
    const z = (r() - 0.5) * 0.4 + Math.sin(t * PI * 1.7 + phase) * 1.25 * t;
    // Rises near the tree base, undulates like knuckles over mud, dives below ground at tip
    const y =
      0.85 * Math.pow(1 - t, 1.85) +
      0.26 * Math.abs(Math.sin(t * PI * 2.5 + phase)) * (1 - t * 0.45) -
      0.24 * Math.pow(t, 2.2);
    pts.push(new V(x, y, z));
  }
  const baseR = 0.44 + r() * 0.24;
  return sweepOrganicTube(
    pts,
    (t, a) =>
      Math.max(0.08, baseR * Math.pow(1 - t * 0.82, 0.88)) *
      (1 + 0.18 * sin(a * 5 + t * 6 + phase)),
    10,
    0.8,
  );
}

// Fallen mossy ancient cypress trunk with flared rootball & broken stub limbs
export function fallenTreeGeometry(r: () => number) {
  const phase = r() * 6.28;
  const len = 11.5 + r() * 6.5;
  const pts: T.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    pts.push(
      new V(
        t * len,
        0.18 * Math.sin(t * PI * 1.2 + phase) + 0.08 * (1 - t),
        0.55 * Math.sin(t * PI * 1.6 + phase),
      ),
    );
  }
  const baseR = 0.62 + r() * 0.34;
  const parts: T.BufferGeometry[] = [
    sweepOrganicTube(
      pts,
      (t, a) => {
        const rootFlare =
          1 + 0.92 * Math.exp(-t * 7.5) * (0.7 + 0.3 * sin(a * 6 + phase));
        const taper = 1 - 0.52 * t;
        return baseR * rootFlare * taper * (1 + 0.09 * sin(a * 8 + t * 5));
      },
      14,
      0.7,
    ),
  ];

  // Add 3 jagged broken stub branches & 3 rootball fingers
  for (let k = 0; k < 3; k++) {
    const t = 0.35 + k * 0.22;
    const i = Math.min(9, Math.floor(t * 10));
    const org = pts[i].clone();
    const ang = phase + k * 2.1;
    const stubLen = 1.4 + r() * 1.6;
    parts.push(
      sweepOrganicTube(
        [
          org,
          org
            .clone()
            .add(
              new V(0.5 * stubLen, 0.7 + r() * 0.5, cos(ang) * stubLen * 0.7),
            ),
          org
            .clone()
            .add(new V(0.8 * stubLen, 1.0 + r() * 0.7, cos(ang) * stubLen)),
        ],
        (u) => baseR * 0.32 * (1 - u * 0.72),
        7,
        0.2,
      ),
    );
    // Root finger at base
    const ra = phase + (k * (PI * 2)) / 3;
    parts.push(
      sweepOrganicTube(
        [
          pts[0].clone().add(new V(0.3, 0, 0)),
          pts[0].clone().add(new V(-1.1, sin(ra) * 1.2 + 0.3, cos(ra) * 1.3)),
          pts[0].clone().add(new V(-2.2, sin(ra) * 1.7 + 0.2, cos(ra) * 1.9)),
        ],
        (u) => baseR * 0.38 * (1 - u * 0.78),
        7,
        0.2,
      ),
    );
  }
  return mergeGeometries(parts);
}

import * as T from "three";
import { createNoise2D } from "simplex-noise";

export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export const smooth = (a: number, b: number, v: number) =>
  T.MathUtils.smoothstep(v, a, b);

export const bounds = [-72, -170, 240, 240] as const;

export type RouteDef = {
  id: string;
  name: string;
  color: string;
  width: number;
  curve: T.CatmullRomCurve3;
  controlPoints: T.Vector3[];
  line: T.Vector3[];
  length: number;
  kind: "main" | "west" | "east" | "cutoff";
};

export type RoadBump = {
  x: number;
  z: number;
  tx: number;
  tz: number;
  halfLen: number;
  radius: number;
  height: number;
};

export type CourseQuery = {
  distance: number;
  routeId: string;
  routeWidth: number;
  riverDistance: number;
  tangentX: number;
  tangentZ: number;
};

type Sample = {
  x: number;
  z: number;
  tx: number;
  tz: number;
  routeId: string;
  routeWidth: number;
};

export function course(seed: number) {
  const rand = random(seed);
  const noise = createNoise2D(rand);

  // Subtle seeded wobble applied to interior waypoints so start & exit stay clean
  const jit = (amt: number) => (rand() - 0.5) * amt;

  const startPos = new T.Vector3(0, 0, 12);
  const exitPos = new T.Vector3(92 + jit(10), 0, -138 + jit(6));

  // Shared approach & exit segments ensure every route fans out and converges cleanly to 1 exit.
  const splitNear = new T.Vector3(2 + jit(2), 0, -10);
  const mergeMid = new T.Vector3(48 + jit(6), 0, -98 + jit(6));
  const mergeFinal = new T.Vector3(78 + jit(6), 0, -122 + jit(5));

  const mainRaw = [
    startPos.clone(),
    new T.Vector3(1 + jit(2), 0, -2),
    splitNear.clone(),
    new T.Vector3(10 + jit(7), 0, -30 + jit(4)),
    new T.Vector3(18 + jit(8), 0, -54 + jit(5)),
    new T.Vector3(34 + jit(8), 0, -76 + jit(5)),
    mergeMid.clone(),
    new T.Vector3(64 + jit(6), 0, -110 + jit(4)),
    mergeFinal.clone(),
    exitPos.clone(),
  ];

  const westRaw = [
    splitNear.clone(),
    new T.Vector3(-18 + jit(6), 0, -26 + jit(5)),
    new T.Vector3(-34 + jit(7), 0, -56 + jit(6)),
    new T.Vector3(-24 + jit(7), 0, -90 + jit(6)),
    new T.Vector3(8 + jit(8), 0, -118 + jit(6)),
    new T.Vector3(42 + jit(7), 0, -132 + jit(6)),
    mergeFinal.clone(),
  ];

  const eastRaw = [
    splitNear.clone(),
    new T.Vector3(28 + jit(6), 0, -18 + jit(4)),
    new T.Vector3(62 + jit(7), 0, -26 + jit(5)),
    new T.Vector3(96 + jit(8), 0, -48 + jit(6)),
    new T.Vector3(108 + jit(7), 0, -82 + jit(6)),
    new T.Vector3(94 + jit(7), 0, -108 + jit(5)),
    mergeFinal.clone(),
  ];

  // Cross-links (cutoff routes) connecting West -> Main -> East so players can switch mid-swamp
  const cutoffA = [
    westRaw[2].clone(),
    new T.Vector3(-8 + jit(5), 0, -64 + jit(4)),
    mainRaw[4].clone(),
  ];

  const cutoffB = [
    mainRaw[5].clone(),
    new T.Vector3(66 + jit(6), 0, -70 + jit(5)),
    eastRaw[3].clone(),
  ];

  const buildRoute = (
    id: string,
    name: string,
    color: string,
    width: number,
    kind: RouteDef["kind"],
    pts: T.Vector3[],
  ): RouteDef => {
    let curve = new T.CatmullRomCurve3(pts, false, "centripetal");
    curve.arcLengthDivisions = 600;
    // Gentle arc-length relaxation keeping endpoints pinned exactly
    for (let pass = 0; pass < 3; pass++) {
      const n = Math.max(24, Math.round(curve.getLength() / 2.6));
      const sampled = curve.getSpacedPoints(n);
      const next = sampled.map((p, i) => {
        if (i === 0 || i === n)
          return pts[i === 0 ? 0 : pts.length - 1].clone();
        const edgeFade = smooth(0, 4, Math.min(i, n - i));
        const avg = sampled[i - 1]
          .clone()
          .addScaledVector(sampled[i], 2)
          .add(sampled[i + 1])
          .multiplyScalar(0.25);
        return p.clone().lerp(avg, 0.55 * edgeFade);
      });
      curve = new T.CatmullRomCurve3(next, false, "centripetal");
      curve.arcLengthDivisions = 600;
    }
    const length = curve.getLength();
    const line = curve.getSpacedPoints(Math.max(40, Math.ceil(length * 1.5)));
    return {
      id,
      name,
      color,
      width,
      kind,
      curve,
      controlPoints: pts.map((p) => p.clone()),
      line,
      length,
    };
  };

  const routes: RouteDef[] = [
    buildRoute("main", "Causeway (Main)", "#c0fc58", 3.3, "main", mainRaw),
    buildRoute("west", "Bayou Slough (West)", "#46d8ff", 3.1, "west", westRaw),
    buildRoute(
      "east",
      "Highbank Ridge (East)",
      "#ffb347",
      3.1,
      "east",
      eastRaw,
    ),
    buildRoute("cut_w", "West Cutoff", "#e879f9", 2.75, "cutoff", cutoffA),
    buildRoute("cut_e", "East Cutoff", "#f472b6", 2.75, "cutoff", cutoffB),
  ];

  // Winding swamp river bisecting all three main corridors (fordable crossings + root arches over river)
  const riverPts = [
    new T.Vector3(-68, 0, -42 + jit(6)),
    new T.Vector3(-36, 0, -48 + jit(6)),
    new T.Vector3(-4, 0, -42 + jit(6)),
    new T.Vector3(28, 0, -58 + jit(6)),
    new T.Vector3(58, 0, -54 + jit(6)),
    new T.Vector3(88, 0, -68 + jit(6)),
    new T.Vector3(124, 0, -56 + jit(6)),
    new T.Vector3(162, 0, -46 + jit(6)),
  ];
  const riverCurve = new T.CatmullRomCurve3(riverPts, false, "centripetal");
  riverCurve.arcLengthDivisions = 800;
  const riverLength = riverCurve.getLength();
  const riverLine = riverCurve.getSpacedPoints(Math.ceil(riverLength * 1.5));

  // Secondary oxbow / lagoon channel meandering behind the exit and into the western cypress swamp
  const creekPts = [
    new T.Vector3(-66, 0, -108 + jit(8)),
    new T.Vector3(-28, 0, -104 + jit(7)),
    new T.Vector3(16, 0, -96 + jit(6)),
    new T.Vector3(52, 0, -86 + jit(6)),
    new T.Vector3(76, 0, -98 + jit(6)),
    new T.Vector3(114, 0, -110 + jit(6)),
    new T.Vector3(156, 0, -118 + jit(6)),
  ];
  const creekCurve = new T.CatmullRomCurve3(creekPts, false, "centripetal");
  creekCurve.arcLengthDivisions = 600;
  const creekLine = creekCurve.getSpacedPoints(
    Math.ceil(creekCurve.getLength() * 1.4),
  );

  // Spatial grids (8m cells, 30x30 covering [-72..168] x [-170..70])
  const GRID_N = 30;
  const roadCells: Sample[][] = Array.from(
    { length: GRID_N * GRID_N },
    () => [],
  );
  const riverCells: T.Vector3[][] = Array.from(
    { length: GRID_N * GRID_N },
    () => [],
  );

  const cellIndex = (x: number, z: number) => {
    const ix = Math.floor((x + 72) / 8);
    const iz = Math.floor((z + 170) / 8);
    if (ix < 0 || ix >= GRID_N || iz < 0 || iz >= GRID_N) return -1;
    return ix + GRID_N * iz;
  };

  for (const rt of routes) {
    const step = 1 / Math.max(1, rt.line.length - 1);
    for (let i = 0; i < rt.line.length; i += 1) {
      const p = rt.line[i];
      const tan = rt.curve.getTangentAt(Math.min(1, i * step));
      const sample: Sample = {
        x: p.x,
        z: p.z,
        tx: tan.x,
        tz: tan.z,
        routeId: rt.id,
        routeWidth: rt.width,
      };
      const ix0 = Math.floor((p.x + 72) / 8);
      const iz0 = Math.floor((p.z + 170) / 8);
      for (let dz = -2; dz <= 2; dz++) {
        for (let dx = -2; dx <= 2; dx++) {
          const ix = ix0 + dx;
          const iz = iz0 + dz;
          if (ix >= 0 && ix < GRID_N && iz >= 0 && iz < GRID_N) {
            roadCells[ix + GRID_N * iz].push(sample);
          }
        }
      }
    }
  }

  for (const p of [...riverLine, ...creekLine]) {
    const ix0 = Math.floor((p.x + 72) / 8);
    const iz0 = Math.floor((p.z + 170) / 8);
    for (let dz = -2; dz <= 2; dz++) {
      for (let dx = -2; dx <= 2; dx++) {
        const ix = ix0 + dx;
        const iz = iz0 + dz;
        if (ix >= 0 && ix < GRID_N && iz >= 0 && iz < GRID_N) {
          riverCells[ix + GRID_N * iz].push(p);
        }
      }
    }
  }

  function riverDistance(x: number, z: number) {
    const idx = cellIndex(x, z);
    if (idx < 0) return 64;
    let d2 = 4096;
    const near = riverCells[idx];
    for (let i = 0; i < near.length; i++) {
      const p = near[i];
      const dx = x - p.x;
      const dz = z - p.z;
      const dd = dx * dx + dz * dz;
      if (dd < d2) d2 = dd;
    }
    return Math.sqrt(d2);
  }

  function query(x: number, z: number): CourseQuery {
    const idx = cellIndex(x, z);
    let bestD2 = 65536;
    let routeId = "main";
    let routeWidth = 3.2;
    let tx = 0;
    let tz = -1;
    if (idx >= 0) {
      const near = roadCells[idx];
      for (let i = 0; i < near.length; i++) {
        const s = near[i];
        const dx = x - s.x;
        const dz = z - s.z;
        const dd = dx * dx + dz * dz;
        if (dd < bestD2) {
          bestD2 = dd;
          routeId = s.routeId;
          routeWidth = s.routeWidth;
          tx = s.tx;
          tz = s.tz;
        }
      }
    }
    return {
      distance: Math.sqrt(bestD2),
      routeId,
      routeWidth,
      riverDistance: riverDistance(x, z),
      tangentX: tx,
      tangentZ: tz,
    };
  }

  function distance(x: number, z: number) {
    const idx = cellIndex(x, z);
    if (idx < 0) return 256;
    let d2 = 65536;
    const near = roadCells[idx];
    for (let i = 0; i < near.length; i++) {
      const s = near[i];
      const dx = x - s.x;
      const dz = z - s.z;
      const dd = dx * dx + dz * dz;
      if (dd < d2) d2 = dd;
    }
    return Math.sqrt(d2);
  }

  // Crawlable root bumps populated by plants.ts so the off-road 4x4 physically rides over them
  const roadBumps: RoadBump[] = [];

  function height(x: number, z: number, d?: number, rd?: number) {
    const roadD = d !== undefined ? d : distance(x, z);
    const rivD = rd !== undefined ? rd : riverDistance(x, z);
    const a = noise(x * 0.077, z * 0.077);
    const b = noise(x * 0.37, z * 0.37);
    const c = noise(x * 1.55, z * 1.55);

    // Broad drainage hollows interrupted by hummocks and slumped banks.
    const valley = noise(x * 0.024 + 7, z * 0.024 - 3);
    const terrace = noise(x * 0.053 + 13, z * 0.053);
    const wash = noise(x * 0.18 + 4, z * 0.18);
    const width = 0.48 * valley + 0.4 * a + 0.28 * wash;
    const bank = smooth(2.05, 5.65, roadD - width - 0.24 * b);
    const wear = noise(x * 0.105 - 19, z * 0.105);
    const lane = roadD - 0.145 * wash - 0.075 * b;
    const rut = Math.exp(-((lane - 1.02) ** 2) * (8 + 3 * wear));
    const lip = Math.exp(-((lane - 1.48) ** 2) * 19);
    const trail =
      0.335 +
      0.126 * noise(x * 0.044, z * 0.044) +
      0.072 * a +
      0.043 * b +
      0.021 * c +
      0.046 * lip -
      (0.135 + 0.055 * wear) * rut -
      0.052 * wash;
    const wild =
      -0.11 +
      0.83 * terrace +
      0.48 * valley +
      0.26 * a +
      0.1 * b +
      0.03 * c +
      0.72 * smooth(8, 15, roadD) +
      0.26 * Math.max(0, wash);
    let h = trail + (wild - trail) * bank;

    // Carve sinuous river & creek channels so water genuinely flows beneath arches & crossings
    const riverCarve = 1 - smooth(1.6, 8.8, rivD + a * 1.15);
    const fordRaise = 1 - smooth(0.5, 4.0, roadD);
    // Where a road crosses the river, lift bed gently into a shallow ford (~-0.32m to -0.15m)
    const targetBed = -0.98 + 0.14 * b + 0.56 * fordRaise;
    h = T.MathUtils.lerp(
      h,
      Math.min(h, targetBed),
      riverCarve * (0.94 - 0.16 * fordRaise),
    );

    // Carry the tire trenches all the way back through staging, with shallow pools.
    const startPad =
      (1 - smooth(7, 19, Math.abs(z - 9))) *
      (1 - smooth(2.1, 5.1, Math.abs(x)));
    const startLane = Math.abs(x - 0.065 * (12 - z) - 0.115 * wash - 0.055 * b);
    const trench = Math.exp(
      -((startLane - 1.04 - 0.09 * b) ** 2) * (8 + 3 * wash),
    );
    h = T.MathUtils.lerp(
      h,
      0.287 +
        0.052 * a +
        0.047 * b +
        0.031 * c +
        0.046 * wash -
        (0.142 + 0.045 * b - 0.049 * wear) * trench +
        0.033 * Math.exp(-((startLane - 1.49) ** 2) * 14),
      startPad,
    );
    const exitPad =
      1 - smooth(4.5, 11.0, Math.hypot(x - exitPos.x, z - exitPos.z));
    h = T.MathUtils.lerp(h, 0.42 + 0.04 * a, exitPad);

    return h;
  }

  function vehicleHeight(x: number, z: number) {
    let h = 0;
    for (let i = 0; i < roadBumps.length; i++) {
      const rb = roadBumps[i];
      const dx = x - rb.x;
      const dz = z - rb.z;
      const along = dx * rb.tx + dz * rb.tz;
      if (Math.abs(along) > rb.halfLen) continue;
      const across = -dx * rb.tz + dz * rb.tx;
      if (Math.abs(across) > rb.radius * 2.1) continue;
      const edgeFade =
        1 - smooth(rb.halfLen * 0.65, rb.halfLen, Math.abs(along));
      const bump =
        Math.exp(-((across / rb.radius) ** 2) * 1.9) * rb.height * edgeFade;
      h = Math.max(h, bump);
    }
    return height(x, z) + h;
  }

  // Returns 0..1 muddiness estimate for vehicle tires, drag, particle spray & audio
  function muddiness(x: number, z: number, tide: number) {
    const q = query(x, z);
    const h = height(x, z, q.distance, q.riverDistance);
    const waterDepth = Math.max(0, tide - h);
    const wetNearWater = 1 - smooth(-0.08, 0.32, h - tide);
    const inRut = 1 - smooth(0.08, 0.62, Math.abs(q.distance - 1.04));
    const onTrail = 1 - smooth(1.6, 4.4, q.distance);
    const offRoadSoft = (1 - onTrail) * 0.45;
    return {
      mud: T.MathUtils.clamp(
        wetNearWater * 0.72 +
          inRut * 0.32 +
          offRoadSoft +
          (q.routeId === "west" ? 0.16 : 0),
        0,
        1,
      ),
      waterDepth,
      onTrail,
      routeId: q.routeId,
      roadDistance: q.distance,
      riverDistance: q.riverDistance,
    };
  }

  // Build adaptive quadtree-like terrain mesh with matching boundary vertices
  const geometry = new T.BufferGeometry();
  const pos: number[] = [];
  const uv: number[] = [];
  const indices: number[] = [];
  const cache = new Map<number, number>();

  function vertex(i: number, j: number) {
    const k = j * 2048 + i;
    let id = cache.get(k);
    if (id !== undefined) return id;
    const x = i * 0.2 - 72;
    const z = j * 0.2 - 170;
    const d = distance(x, z);
    const rd = riverDistance(x, z);
    id = pos.length / 3;
    pos.push(x, height(x, z, d, rd), z);
    // uv.x = distance to nearest road, uv.y = micro noise for bank blending, plus river info via color attribute
    const wear = noise(x * 0.18 + 4, z * 0.18);
    const grit = noise(x * 0.37, z * 0.37);
    const lane = z > 12 && Math.abs(x) < 5 ? Math.abs(x - 0.065 * (12 - z)) : d;
    uv.push(
      lane - 0.13 * wear - 0.065 * grit,
      noise(x * 0.25, z * 0.25) + noise(x * 0.06, z * 0.06),
    );
    cache.set(k, id);
    return id;
  }

  for (let j = 0; j < 1200; j += 4) {
    for (let i = 0; i < 1200; i += 4) {
      const cx = i * 0.2 - 71.6;
      const cz = j * 0.2 - 169.6;
      const nearRoad = distance(cx, cz) < 6.4;
      const nearRiver = riverDistance(cx, cz) < 5.6;
      const detailed = nearRoad || nearRiver;
      if (detailed) {
        for (let y = j; y < j + 4; y++) {
          for (let x = i; x < i + 4; x++) {
            const a = vertex(x, y);
            const b = vertex(x, y + 1);
            const c = vertex(x + 1, y + 1);
            const d = vertex(x + 1, y);
            indices.push(a, b, d, b, c, d);
          }
        }
      } else {
        const a = vertex(i, j);
        const b = vertex(i, j + 4);
        const c = vertex(i + 4, j + 4);
        const d = vertex(i + 4, j);
        if (distance(cx, cz) > 7.6 && riverDistance(cx, cz) > 6.8) {
          indices.push(a, b, d, b, c, d);
        } else {
          const m = vertex(i + 2, j + 2);
          for (const [x, y, dx, dy] of [
            [i, j, 0, 1],
            [i, j + 4, 1, 0],
            [i + 4, j, 0, -1],
            [i + 4, j + 4, -1, 0],
          ]) {
            const sx = (x + 2 * dx - 2 * dy) * 0.2 - 72;
            const sz = (y + 2 * dy + 2 * dx) * 0.2 - 170;
            const fine = distance(sx, sz) < 6.4 || riverDistance(sx, sz) < 5.6;
            const step = fine ? 1 : 4;
            for (let k = 0; k < 4; k += step) {
              indices.push(
                m,
                vertex(x + dx * k, y + dy * k),
                vertex(x + dx * (k + step), y + dy * (k + step)),
              );
            }
          }
        }
      }
    }
  }

  geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const tiles = Array.from({ length: 100 }, () => [] as number[]);
  for (let i = 0; i < indices.length; i += 3) {
    const k = indices[i] * 3;
    const tile =
      Math.min(9, Math.max(0, Math.floor((pos[k] + 72) / 24))) +
      10 * Math.min(9, Math.max(0, Math.floor((pos[k + 2] + 170) / 24)));
    tiles[tile].push(indices[i], indices[i + 1], indices[i + 2]);
  }
  const terrain = tiles.map((tile, i) => {
    const g = new T.BufferGeometry();
    for (const [key, attribute] of Object.entries(geometry.attributes)) {
      g.setAttribute(key, attribute);
    }
    g.setIndex(tile);
    g.boundingSphere = new T.Sphere(
      new T.Vector3((i % 10) * 24 - 60, 0, Math.floor(i / 10) * 24 - 158),
      20,
    );
    return g;
  });

  // Backwards-compatible aliases (curve/length/line refer to the main route)
  const mainRoute = routes[0];

  return {
    curve: mainRoute.curve,
    length: mainRoute.length,
    line: mainRoute.line,
    routes,
    riverCurve,
    riverLine,
    creekCurve,
    creekLine,
    startPos,
    exitPos,
    roadBumps,
    noise,
    rand,
    distance,
    riverDistance,
    query,
    height,
    vehicleHeight,
    muddiness,
    terrain,
  };
}

export type Course = ReturnType<typeof course>;

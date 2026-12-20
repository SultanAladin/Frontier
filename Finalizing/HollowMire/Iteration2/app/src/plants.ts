import * as T from "three";
import type { Course } from "./course";
import { random } from "./course";
import {
  cypress,
  fallenTreeGeometry,
  rootArchGeometry,
  sprawlingRootGeometry,
} from "./cypress";

const { sin, cos, PI } = Math;
const V = T.Vector3;

function art(type: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const r = random(type === "algae" ? 809 : type === "vine" ? 419 : 238);

  function stroke(
    x: number,
    y: number,
    X: number,
    Y: number,
    w: number,
    color: string,
  ) {
    g.beginPath();
    g.strokeStyle = color;
    g.lineWidth = w;
    g.moveTo(x, y);
    g.lineTo(X, Y);
    g.stroke();
  }

  function leaf(
    x: number,
    y: number,
    l: number,
    w: number,
    a: number,
    color: string,
  ) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(l * 0.35, -w, l * 0.75, -w * 0.51, l, 0);
    g.bezierCurveTo(l * 0.61, w * 0.46, l * 0.32, w, 0, 0);
    g.fill();
    stroke(0, 0, l * 0.88, 0, 0.8, "#dfec9166");
    g.restore();
  }

  if (type === "fern") {
    stroke(256, 512, 256, 2, 6, "#afbf61");
    for (let k = 0; k < 17; k++) {
      for (const sign of [-1, 1]) {
        const t = k / 17;
        const y = 455 - 432 * t + sign * 3;
        const L = 198 * (1 - t ** 2) * (0.87 + r() * 0.16);
        g.save();
        g.translate(256, y);
        g.scale(sign, 1);
        g.rotate(-0.22 - t * 0.58);
        stroke(0, 0, L, 0, 2, "#abc769");
        for (let i = 0; i < 16; i++) {
          for (const side of [-1, 1]) {
            leaf(
              (i * L) / 17,
              0,
              Math.min(19, L * 0.22) * (1 - i * 0.026),
              6 + r() * 5,
              side * (1 - i * 0.024),
              `hsl(${80 + r() * 20},${38 + r() * 28}%,${27 + t * 19 + r() * 13}%)`,
            );
          }
        }
        g.restore();
      }
    }
  }

  if (type === "grass" || type === "reed") {
    for (let i = 0; i < 70; i++) {
      const x = r() * 430 + 41;
      const y = 96 + r() * 330;
      const dx = (r() - 0.5) * 185;
      g.fillStyle = `hsl(${59 + r() * 32},${34 + r() * 34}%,${19 + r() * 38}%)`;
      g.beginPath();
      g.moveTo(x - 6, 512);
      g.quadraticCurveTo(x, y, dx + x, y - 62);
      g.quadraticCurveTo(x + 6, y, x + 6, 512);
      g.fill();
    }
    if (type === "reed") {
      for (let i = 0; i < 5; i++) {
        const x = 54 + r() * 395;
        const y = 40 + r() * 154;
        stroke(x + 18, 512, x, y - 37, 4, "#96963a");
        stroke(x, y, x + 3, y + 66, 14, "#8d4c23");
      }
    }
  }

  if (type === "branch") {
    // Improved feathery bald-cypress sprays layered over delicate secondary twigs
    for (let j = 0; j < 14; j++) {
      const x = 86 + r() * 340;
      const y = 84 + r() * 316;
      stroke(256, 370, x, y, 5.5, "#4c4321");
      for (let i = 0; i < 12; i++) {
        const a = r() * 6.28;
        const len = 34 + r() * 96;
        const X = x + cos(a) * len;
        const Y = y + sin(a) * len * 0.85;
        stroke(x, y, X, Y, 2.2, "#6c6130");
        // Feathered cypress needle pinnae running along both sides of the twig
        const pairs = 9;
        for (let k = 1; k <= pairs; k++) {
          const u = k / pairs;
          const px = x + (X - x) * u;
          const py = y + (Y - y) * u;
          const nl = (12 + r() * 18) * (1 - 0.35 * u);
          for (const side of [-1, 1]) {
            leaf(
              px,
              py,
              nl,
              4.2 + r() * 3.8,
              a + side * (0.95 + r() * 0.35),
              `hsl(${70 + r() * 36},${36 + r() * 34}%,${22 + r() * 33}%)`,
            );
          }
        }
      }
    }
  }

  if (type === "moss") {
    for (let i = 0; i < 190; i++) {
      let x = 90 + 332 * r();
      let y = 0;
      const end = 55 + 438 * r();
      while (y < end) {
        const X = x + (r() - 0.5) * 15;
        stroke(x, y, X, y + 11, 1 + r() * 3, `hsl(80,20%,${30 + 28 * r()}%)`);
        x = X;
        y += 11;
      }
    }
  }

  if (type === "vine") {
    // Rich cascading swamp vines with glossy trailing leaves anchored at top (y = 0)
    const strands = 8;
    for (let s = 0; s < strands; s++) {
      let x = 44 + (424 * s) / (strands - 1) + (r() - 0.5) * 26;
      let y = 0;
      const maxLen = 100 + r() * 392;
      const lw = 2.6 + r() * 3.4;
      while (y < maxLen) {
        const X = x + (r() - 0.5) * 18;
        const Y = y + 16;
        stroke(
          x,
          y,
          X,
          Y,
          lw * (1 - y / 760),
          `hsl(${82 + r() * 20},28%,${20 + r() * 14}%)`,
        );
        if (r() < 0.72) {
          const side = r() > 0.5 ? 1 : -1;
          leaf(
            X,
            Y,
            15 + r() * 18,
            8 + r() * 6,
            PI * 0.5 + side * (0.45 + r() * 0.55),
            `hsl(${76 + r() * 28},${38 + r() * 30}%,${22 + r() * 22}%)`,
          );
        }
        x = X;
        y = Y;
      }
    }
  }

  if (type === "algae") {
    // Organic floating green duckweed & filamentous swamp algae mat with tapered edges
    g.clearRect(0, 0, 512, 512);
    // Soft organic filamentous halo
    for (let i = 0; i < 42; i++) {
      const ang = r() * 6.28;
      const rad = Math.pow(r(), 0.7) * 195;
      const cx = 256 + cos(ang) * rad;
      const cy = 256 + sin(ang) * rad;
      const sr = 26 + r() * 48;
      const grad = g.createRadialGradient(cx, cy, 4, cx, cy, sr);
      const h = 72 + r() * 30;
      grad.addColorStop(0, `hsla(${h},52%,${26 + r() * 16}%,0.92)`);
      grad.addColorStop(0.65, `hsla(${h + 4},46%,${22 + r() * 12}%,0.55)`);
      grad.addColorStop(1, `hsla(${h},40%,18%,0)`);
      g.fillStyle = grad;
      g.beginPath();
      g.arc(cx, cy, sr, 0, PI * 2);
      g.fill();
    }
    // Crisp tiny duckweed frond clusters scattered across the mat
    for (let i = 0; i < 950; i++) {
      const ang = r() * 6.28;
      const dist = Math.pow(r(), 0.62) * 215;
      const x = 256 + cos(ang) * dist;
      const y = 256 + sin(ang) * dist;
      const sz = 2.8 + r() * 6.2;
      g.fillStyle = `hsla(${72 + r() * 34},${48 + r() * 32}%,${30 + r() * 28}%,${0.75 + r() * 0.25})`;
      g.beginPath();
      g.ellipse(x, y, sz, sz * (0.65 + r() * 0.35), r() * PI, 0, PI * 2);
      g.fill();
    }
  }

  if (type === "arrow") {
    g.fillStyle = "#709531";
    g.fillRect(0, 0, 512, 512);
    stroke(256, 512, 256, 0, 14, "#b0c35a");
    for (let y = 0; y < 512; y += 43) {
      for (const s of [-1, 1]) {
        stroke(256, y, 256 + 256 * s, y - 97, 4, "#94af4b");
      }
    }
  }

  if (type === "pad") {
    g.beginPath();
    g.moveTo(256, 256);
    g.arc(256, 256, 248, 0.18, 6.17);
    g.fillStyle = "#668334";
    g.fill();
    for (let j = 0.19; j < 6.15; j += 0.28) {
      stroke(256, 256, 256 + 242 * cos(j), 256 + 242 * sin(j), 3, "#91a74a");
    }
  }

  if (type === "sign" || type === "post" || type === "exit") {
    g.fillStyle = "#191b16";
    g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#ffae16";
    if (type === "post") {
      g.fillRect(0, 52, 512, 116);
      g.fillStyle = "#f2e7c9";
      g.fillRect(0, 195, 512, 37);
    } else if (type === "exit") {
      g.fillStyle = "#1a1f1b";
      g.fillRect(0, 0, 512, 512);
      g.strokeStyle = "#ffb347";
      g.lineWidth = 28;
      g.strokeRect(18, 96, 476, 320);
      g.fillStyle = "#ffb347";
      g.font = "900 italic 138px sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("EXIT", 256, 260);
    } else {
      g.beginPath();
      g.moveTo(47, 24);
      g.lineTo(258, 24);
      g.lineTo(469, 256);
      g.lineTo(258, 488);
      g.lineTo(47, 488);
      g.lineTo(258, 256);
      g.fill();
    }
  }

  const texture = new T.CanvasTexture(c);
  texture.anisotropy = 4;
  return texture;
}

// One tapering vine with a triangular stem and alternating folded leaf blades.
// UV height is shared across each attachment for coherent pendulum motion.
function runner() {
  const points: T.Vector3[] = [],
    uv: number[] = [],
    idx: number[] = [];
  const put = (v: T.Vector3, blade: number) => {
    uv.push(blade, v.y + 0.5);
    return points.push(v) - 1;
  };
  const path = Array.from({ length: 19 }, (_, i) => {
    const t = i / 18;
    return new V(0.064 * sin(11 * t) * t, 0.5 - t, 0.048 * sin(16 * t) * t);
  });
  path.forEach((center, i) => {
    const rad = 0.009 * (1 - i / 26);
    for (let k = 0; k < 3; k++) {
      const a = (k * PI * 2) / 3;
      const v = new V(cos(a) * rad, 0, sin(a) * rad).add(center);
      const id = put(v, 0);
      if (i) {
        const next = k === 2 ? id - 2 : id + 1;
        idx.push(id - 3, next - 3, id, id, next - 3, next);
      }
    }
  });
  for (let i = 1; i < 18; i++) {
    const a = i * 2.4,
      size = 0.078 + 0.046 * sin(i * 4.7) ** 2;
    const axis = new V(cos(a), -0.24, sin(a)).multiplyScalar(size);
    const lateral = new V(-sin(a), -0.09, cos(a)).multiplyScalar(size * 0.43);
    const center = path[i].clone().addScaledVector(axis, 0.42);
    const tip = path[i].clone().add(axis);
    tip.y -= 0.048;
    const start = put(path[i], 1),
      l = put(center.clone().add(lateral), 0.55),
      right = put(center.clone().sub(lateral), 0.55);
    center.y += 0.013;
    const mid = put(center, 1),
      end = put(tip, 0.78);
    idx.push(start, l, mid, start, mid, right, mid, l, end, mid, end, right);
  }
  const geo = new T.BufferGeometry().setFromPoints(points);
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function tuft(fern: boolean) {
  const g = new T.BufferGeometry();
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const num = fern ? 12 : 3;
  const steps = fern ? 6 : 3;
  for (let k = 0; k < num; k++) {
    const a = fern ? k * 2.4 : (k * PI) / 3;
    const h = 0.32 + (0.47 * k) / num;
    const L = 0.87 - (0.44 * k) / num;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const d = fern ? L * t : 0.03;
      const y = fern ? h * t + 0.29 * sin(t * 2.91) : t;
      const base = pos.length / 3;
      for (const side of [-1, 1]) {
        const w = side * (fern ? 0.235 : 0.51);
        pos.push(cos(a) * d + sin(a) * w, y, sin(a) * d - cos(a) * w);
        uv.push((side + 1) / 2, t);
      }
      if (i) idx.push(base - 2, base - 1, base, base, base - 1, base + 1);
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function arrowhead() {
  const points: number[] = [];
  const faces: number[] = [];
  const uv: number[] = [];
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    const h = 0.42 + i * 0.052;
    const L = 0.25 + 0.07 * sin(i * 31);
    function point(x: number, y: number, z: number, u: number, v: number) {
      points.push(x * cos(a) + z * sin(a), y, x * sin(a) - z * cos(a));
      uv.push(u, v);
    }
    const stem = points.length / 3;
    for (const k of [0, 1]) {
      for (const s of [-1, 1]) {
        point(k * L, h * k, 0.006 * s, 0.5 + s * 0.2, k * 0.52);
      }
    }
    faces.push(stem, stem + 1, stem + 2, stem + 1, stem + 3, stem + 2);
    for (const side of [-1, 1]) {
      const base = points.length / 3;
      for (let j = 0; j <= 9; j++) {
        const t = j / 9;
        const w = 0.115 * (1 - t ** 1.8);
        const b = Math.exp(-t * 12) * 0.154;
        point(
          L + t * 0.19,
          h + t * 0.2 - 0.07 * t * t,
          0,
          0.5,
          0.52 + 0.48 * t,
        );
        point(
          L + t * 0.19 - b * 0.33,
          h + t * 0.2 - 0.07 * t * t - b - 0.044 * (1 - t),
          w * side,
          0.5 + 0.5 * side,
          0.5 + 0.5 * t,
        );
        if (j) {
          const k = base + 2 * j;
          faces.push(k - 2, k - 1, k, k - 1, k + 1, k);
        }
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

export type MakeMat = (
  kind: number,
  map?: T.Texture,
  crown?: boolean,
) => T.ShaderMaterial;

export type Collider = { x: number; z: number; r: number };

export function populate(scene: T.Scene, c: Course, material: MakeMat) {
  const r = c.rand;
  const groups: { mesh: T.InstancedMesh; cent: T.Vector3; tag: string }[] = [];
  const obj = new T.Object3D();

  const crownsNormal: T.InstancedMesh[] = [];
  const crownsGiant: T.InstancedMesh[] = [];
  const treesNormal: T.InstancedMesh[] = [];
  const treesGiant: T.InstancedMesh[] = [];
  const pads: T.InstancedMesh[] = [];
  const algaeMeshes: T.InstancedMesh[] = [];
  const fallenMeshes: T.InstancedMesh[] = [];
  const archMeshes: T.InstancedMesh[] = [];
  const vineMeshes: T.InstancedMesh[] = [];
  const colliders: Collider[] = [];

  function batch(geo: T.BufferGeometry, mat: T.Material, tag = "") {
    const tiles = new Map<string, [T.Matrix4, T.Color][]>();
    function put(p: T.Vector3, s: number, a: number, b = 0, w = s, color = 1) {
      obj.position.copy(p);
      obj.scale.set(w, s, w);
      obj.rotation.set(b, a, 0, "YXZ");
      obj.updateMatrix();
      const key = Math.floor(p.x / 28) + "," + Math.floor(p.z / 28);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles
        .get(key)!
        .push([obj.matrix.clone(), new T.Color(color, color, color)]);
    }
    function putMat(m: T.Matrix4, x: number, z: number, color = 1) {
      const key = Math.floor(x / 28) + "," + Math.floor(z / 28);
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key)!.push([m.clone(), new T.Color(color, color, color)]);
    }
    function finish() {
      for (const entries of tiles.values()) {
        const mesh = new T.InstancedMesh(geo, mat, entries.length);
        entries.forEach(([m, col], i) => {
          mesh.setMatrixAt(i, m);
          mesh.setColorAt(i, col);
        });
        mesh.name = tag;
        mesh.computeBoundingSphere();
        scene.add(mesh);
        groups.push({ mesh, cent: mesh.boundingSphere!.center, tag });
        if (tag === "crown") crownsNormal.push(mesh);
        if (tag === "crown-giant") crownsGiant.push(mesh);
        if (tag === "tree") treesNormal.push(mesh);
        if (tag === "tree-giant") treesGiant.push(mesh);
        if (tag === "pad") pads.push(mesh);
        if (tag === "algae") algaeMeshes.push(mesh);
        if (tag === "fallen") fallenMeshes.push(mesh);
        if (tag === "arch") archMeshes.push(mesh);
        if (tag === "vine") vineMeshes.push(mesh);
      }
    }
    return { put, putMat, finish };
  }

  const plane = new T.PlaneGeometry();
  // Bow the sprays along their midribs. Pinched clusters emerge from one attachment.
  function drape(length: number, vine: boolean) {
    const geo = new T.PlaneGeometry(1, 1, 4, length);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        t = 0.5 - y;
      if (vine)
        p.setXYZ(
          i,
          x * (0.24 + 0.85 * Math.sin(t * 2.2)) + 0.07 * sin(7 * t),
          y,
          (sin(9 * x + 4 * t) * 0.15 + 0.04 * cos(11 * t)) * t,
        );
      else p.setXYZ(i, x, y, 0.26 * cos(3 * x) * cos(4 * y) - 0.13 * y);
    }
    geo.computeVertexNormals();
    return geo;
  }
  const curtain = drape(8, true),
    spray = drape(2, false);
  const card = (
    name: string,
    kind: number,
    geo: T.BufferGeometry = plane,
    tag = name,
    crown = false,
  ) => batch(geo, material(kind, art(name), crown), tag);

  const branchTex = art("branch");
  const canopyNormal = batch(spray, material(2, branchTex, true), "crown");
  const canopyGiant = batch(spray, material(2, branchTex, true), "crown-giant");
  const mossTex = art("moss");
  const mossNormal = batch(curtain, material(8, mossTex), "vine-normal");
  const mossGiant = batch(curtain, material(8, mossTex), "vine-giant");
  const vineTex = art("vine");
  const vines = batch(curtain, material(8, vineTex), "vine-normal");
  const giantVines = batch(curtain, material(8, vineTex), "vine-giant");
  const archVines = batch(curtain, material(8, vineTex), "vine-arch");
  const archMoss = batch(curtain, material(8, mossTex), "vine-arch");

  const strand = runner(),
    leafMat = material(10);
  const runners = batch(strand, leafMat, "vine-arch"),
    treeRunners = batch(strand, leafMat, "vine-normal"),
    highRunners = batch(strand, leafMat, "vine-giant");
  const ferns = card("fern", 2, tuft(true));
  const grass = card("grass", 2, tuft(false));
  const reed = card("reed", 2, tuft(false));
  const padsBatch = card("pad", 6, new T.PlaneGeometry(1, 1, 2, 2), "pad");
  const algaeBatch = card("algae", 7, new T.PlaneGeometry(1, 1, 8, 8), "algae");
  const arrows = card("arrow", 2, arrowhead());
  const plantRand = random(619);
  const extra = random(2309);

  const bark = material(1);
  const treeBark = material(9);
  const normalTrees = Array.from({ length: 6 }, () => {
    const t = cypress(r, false);
    return { ...t, ...batch(t.geometry, treeBark, "tree") };
  });
  const giantTrees = Array.from({ length: 4 }, () => {
    const t = cypress(r, true);
    return { ...t, ...batch(t.geometry, treeBark, "tree-giant") };
  });
  const archAssets = Array.from({ length: 3 }, () => {
    const a = rootArchGeometry(r);
    return { ...a, ...batch(a.geometry, bark, "arch") };
  });
  const rootAssets: ReturnType<typeof batch>[] = [];
  const fallenAssets = Array.from({ length: 3 }, () =>
    batch(fallenTreeGeometry(r), bark, "fallen"),
  );

  // Place both Normal & Giant Colossal trees on matching forest sites for instant toggle!
  const sites: T.Vector3[] = [];
  function placeTree(x: number, z: number, s: number, force = false) {
    if (z > 11 && z < 27 && Math.abs(x) < 8.3)
      x = Math.sign(x || 1) * (8.3 + Math.abs(x) * 0.55);
    const p = new V(x, c.height(x, z) - 0.21, z);
    if (!force && sites.some((v) => v.distanceTo(p) < 3.4 * s)) return;
    sites.push(p);
    const a = r() * PI * 2;
    colliders.push({ x, z, r: 0.72 * s });

    // Normal variant
    const tn = normalTrees[Math.floor(r() * normalTrees.length)];
    tn.put(p, s, a);
    const world = (v: T.Vector3, sc: number) =>
      v
        .clone()
        .multiplyScalar(sc)
        .applyAxisAngle(new V(0, 1, 0), a)
        .add(p);

    for (let i = 0; i < tn.tips.length; i += 2) {
      const loc = world(tn.tips[i], s);
      loc.y += r() * 0.55;
      canopyNormal.put(
        loc,
        (3.2 + r() * 2.1) * s,
        r() * 6.28,
        (r() - 0.5) * 2.9,
        (4.3 + r() * 1.7) * s,
        0.54 + r() * 0.56,
      );
    }
    for (const m of tn.moss) {
      if (r() < 0.48) {
        const h = s * (1.2 + r() * 3.4);
        const q = world(m, s);
        q.y -= h * 0.46;
        mossNormal.put(q, h, r() * 6.28, 0, s * (0.6 + r() * 0.85));
      }
    }
    for (const v of tn.vines) {
      if (r() < 0.56) {
        const h = s * (2.1 + r() * 4.2);
        const q = world(v, s);
        q.y -= h * 0.48;
        if (h > 3.45 && v.y < 10) treeRunners.put(q, h, v.x, 0, 1.27);
        vines.put(
          q,
          h,
          r() * 6.28,
          0,
          s * (0.8 + r() * 0.9),
          0.78 + r() * 0.35,
        );
      }
    }

    // Colossal variant (same forest anchor, ~1.45x taller cathedral scale!)
    const tg = giantTrees[Math.floor(r() * giantTrees.length)];
    const gs = Math.min(
      s * (1.32 + r() * 0.22),
      Math.max(1.16, (c.distance(x, z) - 2.95) / 2.65),
    );
    tg.put(p, gs, a);
    for (let i = 0; i < tg.tips.length; i += 2) {
      const loc = world(tg.tips[i], gs);
      loc.y += r() * 0.8;
      canopyGiant.put(
        loc,
        (4.3 + r() * 2.5) * gs,
        r() * 6.28,
        (r() - 0.5) * 2.8,
        (5.5 + r() * 2.1) * gs,
        0.52 + r() * 0.52,
      );
    }
    for (const anchor of tg.vines) {
      if (extra() > 0.32) continue;
      const q = world(anchor, gs),
        h = gs * (1.6 + extra() * 4.4);
      q.y -= h * 0.49;
      if (h > 4.2 && anchor.y < 12) highRunners.put(q, h, anchor.z, 0, 1.58);
      giantVines.put(q, h, extra() * 6.28, 0, gs * (0.65 + extra()));
    }
    for (const m of tg.moss) {
      if (r() < 0.5) {
        const h = gs * (1.8 + r() * 4.4);
        const q = world(m, gs);
        q.y -= h * 0.46;
        mossGiant.put(q, h, r() * 6.28, 0, gs * (0.72 + r() * 0.9));
      }
    }
  }

  // Hero framing cypresses flanking the start & split junction
  for (const [x, z, s] of [
    [-7.2, 6.2, 1.38],
    [8.6, 5.4, 1.35],
    [-8.4, -5.5, 1.28],
    [10.2, -6.4, 1.42],
    [-12.5, -18, 1.15],
    [15.5, -15, 1.22],
    [22, -32, 1.3],
    [-22, -38, 1.28],
  ]) {
    if (c.distance(x, z) > 5.0) placeTree(x, z, s, true);
  }

  // Dense cypress swamp forest across the entire basin (higher density than baseline!)
  for (let i = 0; i < 2250; i++) {
    const x = -60 + r() * 224;
    const z = -158 + r() * 218;
    const d = c.distance(x, z);
    const rd = c.riverDistance(x, z);
    if (d < 5.6 || rd < 4.2) continue;
    if (d > 5.6 && d < 12 && r() < 0.28) continue;
    if (c.noise(x * 0.036, z * 0.036) > -0.78) {
      placeTree(x, z, 0.58 + r() * 0.94);
    }
  }

  // 1) GIGANTIC ROOT ARCHES spanning across ALL 4 road routes + the winding river!
  const placeArch = (cx: number, cz: number, yaw: number, scale = 1) => {
    const asset = archAssets[Math.floor(r() * archAssets.length)];
    const gy = Math.max(-0.42, c.height(cx, cz));
    const q = new V(cx, gy - 0.15, cz);
    obj.position.copy(q);
    obj.scale.set(scale, scale, scale);
    obj.rotation.set(0, yaw, 0, "YXZ");
    obj.updateMatrix();
    asset.putMat(obj.matrix, cx, cz, 0.88 + r() * 0.22);

    // Hang lush curtains of vines from the underside of every arch
    for (const va of asset.vineAnchors) {
      if (r() < 0.98) {
        const w = va
          .clone()
          .multiplyScalar(scale)
          .applyAxisAngle(new V(0, 1, 0), yaw)
          .add(q);
        for (let i = 0; i < 4; i++) {
          const h =
            (1.32 + r() ** 1.35 * 3.85) * (Math.abs(va.x) > 3 ? 1.23 : 0.92);
          const q = w
            .clone()
            .add(new V((r() - 0.5) * 0.65, -h * 0.49, (r() - 0.5) * 0.68));
          runners.put(q, h, va.x + i, 0, 1.32 + 0.3 * sin(i + va.z));
          (i % 3 ? archVines : archMoss).put(
            q,
            h,
            r() * 6.28,
            0,
            0.66 + r() * 0.97,
            0.69 + r() * 0.46,
          );
        }
      }
    }
  };

  placeArch(1.18, -4.4, -0.13, 1.02);
  // Road root arches — weave right underneath them!
  const archStops: [string, number][] = [
    ["main", 0.22],
    ["main", 0.48],
    ["main", 0.74],
    ["main", 0.9],
    ["west", 0.24],
    ["west", 0.52],
    ["west", 0.78],
    ["east", 0.25],
    ["east", 0.56],
    ["east", 0.82],
    ["cut_w", 0.5],
    ["cut_e", 0.5],
  ];
  for (const [id, u] of archStops) {
    const rt = c.routes.find((x) => x.id === id);
    if (!rt) continue;
    const p = rt.curve.getPointAt(u);
    const t = rt.curve.getTangentAt(u);
    // Span perpendicular to road tangent so road passes directly under the arch!
    const yaw = Math.atan2(-t.x, -t.z);
    placeArch(p.x, p.z, yaw, 1.0 + r() * 0.28);
  }

  // River root arches — dramatic cathedral roots arcing across the water!
  for (const u of [0.16, 0.34, 0.52, 0.68, 0.84]) {
    const p = c.riverCurve.getPointAt(u);
    const t = c.riverCurve.getTangentAt(u);
    const yaw = Math.atan2(-t.x, -t.z) + (r() - 0.5) * 0.35;
    placeArch(p.x, p.z, yaw, 1.18 + r() * 0.32);
  }

  // 2) GIGANTIC SPRAWLING ROOTS — some drawing right onto the road & shoulders!
  for (const rt of c.routes) {
    const rootCount = rt.kind === "cutoff" ? 5 : 10;
    for (let i = 0; i < rootCount; i++) {
      const u =
        0.08 + (0.84 * i) / Math.max(1, rootCount - 1) + (r() - 0.5) * 0.04;
      const clampedU = T.MathUtils.clamp(u, 0.06, 0.94);
      const p = rt.curve.getPointAt(clampedU);
      const t = rt.curve.getTangentAt(clampedU);
      const side = new V(-t.z, 0, t.x);
      const dir = r() > 0.5 ? 1 : -1;
      const bankDist = 5.4 + r() * 2.2;
      const startX = p.x + side.x * dir * bankDist;
      const startZ = p.z + side.z * dir * bankDist;

      const inwardAngle =
        Math.atan2(-side.z * dir, -side.x * dir) + (r() - 0.5) * 0.45;
      const yaw = -inwardAngle;
      const sc = 0.85 + r() * 0.42;

      if (
        c.distance(startX, startZ) < 4.8 ||
        c.riverDistance(startX, startZ) < 3.5
      )
        continue;
      if (
        !sites.some(
          (site) => Math.hypot(site.x - startX, site.z - startZ) < 1.8,
        )
      )
        placeTree(startX, startZ, 0.94, true);
      const geo = sprawlingRootGeometry(r);
      geo.computeBoundingBox();
      geo
        .scale((bankDist + 0.8) / geo.boundingBox!.max.x, sc, sc)
        .rotateY(yaw)
        .translate(startX, 0, startZ);
      const verts = geo.attributes.position;
      // Conform rings to terrain. Measure the exposed crown of each ring for suspension.
      for (let j = 0; j < verts.count - 2; j += 10) {
        let cx = 0,
          cz = 0,
          top = -1;
        for (let k = j; k < j + 10; k++) {
          const x = verts.getX(k),
            z = verts.getZ(k),
            d = c.distance(x, z);
          const y =
            verts.getY(k) * (0.58 + 0.45 * T.MathUtils.smoothstep(d, 2, 5)) -
            0.104;
          verts.setY(k, c.height(x, z, d) + y);
          cx += x * 0.1;
          cz += z * 0.1;
          top = Math.max(top, y);
        }
        if (top > 0.008)
          c.roadBumps.push({
            x: cx,
            z: cz,
            tx: cos(yaw),
            tz: -sin(yaw),
            halfLen: 0.33,
            radius: 0.42,
            height: Math.min(0.29, top),
          });
      }
      for (let k = verts.count - 2; k < verts.count; k++)
        verts.setY(
          k,
          c.height(verts.getX(k), verts.getZ(k)) +
            (k === verts.count - 2 ? 0.74 : -0.24),
        );
      geo.computeVertexNormals();
      const asset = batch(geo, bark, "root");
      asset.putMat(new T.Matrix4(), startX, startZ);
      rootAssets.push(asset);
    }
  }

  // 3) FALLEN TREES — mossy trunks along riverbanks, submerged in river, and beside bends
  for (let i = 0; i < 20; i++) {
    const alongRiver = i < 10;
    let fx: number, fz: number, yaw: number;
    if (alongRiver) {
      const u = 0.08 + (0.84 * i) / 9;
      const p = c.riverCurve.getPointAt(u);
      const t = c.riverCurve.getTangentAt(u);
      const side = new V(-t.z, 0, t.x);
      fx = p.x + side.x * (r() - 0.5) * 8;
      fz = p.z + side.z * (r() - 0.5) * 8;
      yaw = Math.atan2(t.z, t.x) + (r() - 0.5) * 1.4;
    } else {
      const rt = c.routes[i % c.routes.length];
      const u = 0.14 + r() * 0.72;
      const p = rt.curve.getPointAt(u);
      const t = rt.curve.getTangentAt(u);
      const side = new V(-t.z, 0, t.x);
      const dir = r() > 0.5 ? 1 : -1;
      fx = p.x + side.x * dir * (6.2 + r() * 6);
      fz = p.z + side.z * dir * (6.2 + r() * 6);
      yaw = r() * PI * 2;
    }
    if (c.distance(fx, fz) < 4.5) continue;
    const fy = c.height(fx, fz) + 0.21;
    const asset = fallenAssets[Math.floor(r() * fallenAssets.length)];
    const sc = 0.8 + r() * 0.45;
    const endX = fx + cos(yaw) * sc * 13,
      endZ = fz - sin(yaw) * sc * 13;
    if (
      [0.25, 0.5, 0.75, 1].some(
        (f) => c.distance(fx + (endX - fx) * f, fz + (endZ - fz) * f) < 3.4,
      )
    )
      continue;
    const slope = Math.atan2(c.height(endX, endZ) - fy, sc * 13);
    obj.position.set(fx, fy, fz);
    obj.scale.setScalar(sc);
    obj.rotation.set(0, yaw, slope, "YXZ");
    obj.updateMatrix();
    asset.putMat(obj.matrix, fx, fz);
    if (alongRiver)
      for (let j = 0; j < 7; j++)
        algaeBatch.put(
          new V(fx + extra() * 2, 0.012, fz + extra() * 2),
          0.56 + extra(),
          extra() * 6,
          -PI / 2,
        );
  }

  // 4) UNDERSTORY, LILY PADS & FLOATING GREEN ALGAE / DUCKWEED MATS
  const rock = batch(new T.DodecahedronGeometry(1, 1), material(5));
  for (let i = 0; i < 22000; i++) {
    const x = -54 + 210 * r();
    const z = -152 + 206 * r();
    const d = c.distance(x, z);
    const rd = c.riverDistance(x, z);
    const h = c.height(x, z, d, rd);
    if (d < 3.15 || h < -1.15) continue;
    const a = r() * PI * 2;
    const scale = 0.46 + r() * 0.98;
    if (h > -0.22 && h < 0.22 && plantRand() < 0.34) {
      arrows.put(new V(x, h - 0.04, z), 0.78 + plantRand() * 0.82, a);
    }
    if (rd < 2.15) continue;
    if (h < -0.1) {
      if (h > -0.9 && r() < 0.25) {
        for (let j = 0; j < 6; j++) {
          padsBatch.put(
            new V(
              x + (r() - 0.5) * 2.2,
              0.02 + r() * 0.015,
              z + (r() - 0.5) * 2.2,
            ),
            0.2 + r() * 0.4,
            r() * PI * 2,
            -PI / 2,
            undefined,
            0.68 + r() * 0.52,
          );
        }
      }
      // Floating duckweed / algae mats in river edges & calm coves
      if (h > -0.95 && (rd < 7.5 || r() < 0.38) && r() < 0.32) {
        const ms = 0.75 + r() * 1.95;
        algaeBatch.put(
          new V(x, 0.012 + r() * 0.01, z),
          ms,
          r() * PI * 2,
          -PI / 2,
          ms * (0.85 + r() * 0.4),
          0.78 + r() * 0.38,
        );
      }
      continue;
    }
    if (h < 0.06 && r() < 0.68) {
      reed.put(new V(x, h - 0.08, z), scale * 1.32, a);
    } else if (r() < 0.24) {
      ferns.put(new V(x, h - 0.07, z), scale * 1.48, a);
    } else {
      grass.put(new V(x, h - 0.09, z), scale * 0.78, a, 0, scale * 1.15);
    }
  }

  // Dedicated rich algae drifts hugging the winding river & creek margins (still leaves mirror lanes!)
  for (const curve of [c.riverCurve, c.creekCurve]) {
    const steps = 110;
    for (let i = 0; i < steps; i++) {
      const u = i / steps;
      const p = curve.getPointAt(u);
      const t = curve.getTangentAt(u);
      const side = new V(-t.z, 0, t.x);
      for (const sgn of [-1, 1]) {
        if (r() > 0.76) continue;
        const off = 2.7 + r() * 2.65;
        const ax = p.x + side.x * sgn * off;
        const az = p.z + side.z * sgn * off;
        const ms = 0.95 + r() * 2.12;
        algaeBatch.put(
          new V(ax, 0.015, az),
          ms,
          r() * PI * 2,
          -PI / 2,
          ms * (0.9 + r() * 0.45),
          0.76 + r() * 0.38,
        );
      }
    }
  }

  // Trail markers, rocks & directional junction chevrons along all routes
  const post = batch(
    new T.BoxGeometry(0.11, 1.24, 0.11),
    material(4, art("post")),
  );
  const sign = batch(plane, material(4, art("sign")));

  for (const rt of c.routes) {
    const count = Math.floor(rt.length * 1.8);
    for (let i = 0; i < count; i++) {
      const u = i / Math.max(1, count - 1);
      const p = rt.curve.getPointAt(u);
      const t = rt.curve.getTangentAt(u);
      const side = new V(-t.z, 0, t.x);
      const yaw = Math.atan2(-t.x, -t.z);
      for (const dir of [-1, 1]) {
        const q = p.clone().addScaledVector(side, dir * (2.55 + r() * 2.4));
        q.y = c.height(q.x, q.z) - 0.045;
        if (r() < 0.28) ferns.put(q, 0.48 + r() * 0.88, r() * 6);
        else grass.put(q, 0.2 + r() * 0.52, r() * 6);

        const stone = p.clone().addScaledVector(side, dir * (2.35 + r() * 2.6));
        const s = 0.028 + r() ** 5 * 0.28;
        stone.y = c.height(stone.x, stone.z) - 0.028;
        rock.put(
          stone,
          s * 0.74,
          r() * 6,
          r() * 0.56,
          s * 1.24,
          0.74 + r() * 0.54,
        );

        for (let k = 0; k < 3; k++) {
          const v = p
            .clone()
            .addScaledVector(
              side,
              dir * (1.83 + extra() * 1.52 + 0.37 * sin(i * 0.24)),
            );
          v.y = c.height(v.x, v.z) - 0.03;
          grass.put(
            v,
            0.078 + extra() ** 2 * 0.32,
            extra() * 6,
            0,
            0.18 + extra() * 0.38,
            0.68 + extra() * 0.4,
          );
        }
        if (i % 36 === 19 && rt.kind !== "cutoff") {
          const stake = p.clone().addScaledVector(side, dir * 3.35);
          stake.y = c.height(stake.x, stake.z) + 0.44;
          post.put(stake, 1, yaw);
        }
      }
      if (i % 34 === 20) {
        const bend = rt.curve
          .getTangentAt(Math.min(1, u + 8 / rt.length))
          .dot(side);
        if (Math.abs(bend) > 0.22) {
          const direction = Math.sign(bend) || 1;
          const pos = p.clone().addScaledVector(side, -direction * 3.85);
          pos.y = c.height(pos.x, pos.z) + 0.58;
          post.put(pos, 1.24, yaw);
          pos.y += 0.59;
          pos.addScaledVector(t, -0.11);
          sign.put(pos, 1.06, yaw - direction * 0.37, 0, 1.06 * direction);
        }
      }
    }
  }

  // Eroded berms hold gravel, fallen brown leaflets and pockets of pioneer grass.
  const leafGeo = new T.OctahedronGeometry(1, 0).scale(0.42, 0.095, 1);
  const litter = batch(leafGeo, bark, "litter");
  for (const rt of c.routes) {
    for (const p of rt.line) {
      const q = c.query(p.x, p.z);
      for (let j = 0; j < 8; j++) {
        const d = (extra() - 0.5) * 5.6,
          offset = extra() - 0.5;
        const x = p.x + d * q.tangentZ + offset * q.tangentX,
          z = p.z - d * q.tangentX + offset * q.tangentZ;
        const y = c.height(x, z);
        if (y < 0.08) continue;
        const amt = extra(),
          size = 0.013 + 0.039 * extra();
        if (amt < 0.54) {
          rock.put(
            new V(x, y - 0.012, z),
            size * 0.62,
            extra() * 6,
            0.3 * extra(),
            size * 1.12,
            0.54 + 0.53 * extra(),
          );
        } else if (amt < 0.91) {
          litter.put(
            new V(x, y + 0.005, z),
            size,
            extra() * 6,
            0.17 * extra(),
            size,
          );
        } else if (
          (Math.abs(d) < 0.42 || Math.abs(d) > 1.6) &&
          c.noise(x * 0.69, z * 0.69) > 0.02
        ) {
          grass.put(
            new V(x, y - 0.032, z),
            0.096 + extra() * 0.12,
            extra() * 6,
            0,
            0.16 + extra() * 0.23,
          );
        }
      }
    }
  }
  // An old windthrow caught in a pair of mature trees above the western road.
  const over = c.routes[1].curve.getPointAt(0.38),
    axis = c.routes[1].curve.getTangentAt(0.38);
  const banks = [-1, 1].map(
    (sign) =>
      new V(over.x - axis.z * sign * 6.6, 0, over.z + axis.x * sign * 6.6),
  );
  if (
    banks.every(
      (b) => c.distance(b.x, b.z) > 5 && c.riverDistance(b.x, b.z) > 3,
    )
  ) {
    for (const b of banks) placeTree(b.x, b.z, 1.28, true);
    fallenAssets[0].put(
      new V(banks[0].x, 7.55, banks[0].z),
      1.18,
      Math.atan2(-axis.x, -axis.z),
    );
  }
  // EXIT 01 Gantry Beacon at the single shared destination for all split pathways
  const exitY = Math.max(0.25, c.height(c.exitPos.x, c.exitPos.z));
  const exitYaw = -0.7;
  const exitGroup = new T.Group();
  exitGroup.position.set(c.exitPos.x, exitY, c.exitPos.z);
  exitGroup.rotation.y = exitYaw;
  const gantryMat = material(1);
  const beaconMat = material(4, art("exit"));
  const pillarGeo = new T.BoxGeometry(0.65, 6.8, 0.65);
  const leftP = new T.Mesh(pillarGeo, gantryMat);
  leftP.position.set(-4.6, 3.2, 0);
  const rightP = new T.Mesh(pillarGeo, gantryMat);
  rightP.position.set(4.6, 3.2, 0);
  const beamGeo = new T.BoxGeometry(10.6, 0.85, 0.85);
  const beam = new T.Mesh(beamGeo, gantryMat);
  beam.position.set(0, 6.5, 0);
  const signBoard = new T.Mesh(new T.BoxGeometry(4.2, 1.65, 0.28), beaconMat);
  signBoard.position.set(0, 6.5, 0.52);
  const signBack = signBoard.clone();
  signBack.position.z = -0.52;
  signBack.rotation.y = Math.PI;
  exitGroup.add(leftP, rightP, beam, signBoard, signBack);
  scene.add(exitGroup);

  for (const b of [
    ...normalTrees,
    ...giantTrees,
    ...archAssets,
    ...rootAssets,
    ...fallenAssets,
    rock,
    litter,
    post,
    sign,
    canopyNormal,
    canopyGiant,
    mossNormal,
    mossGiant,
    runners,
    treeRunners,
    highRunners,
    vines,
    giantVines,
    archVines,
    archMoss,
    grass,
    ferns,
    reed,
    padsBatch,
    algaeBatch,
    arrows,
  ]) {
    b.finish();
  }

  return {
    groups,
    crownsNormal,
    crownsGiant,
    treesNormal,
    treesGiant,
    pads,
    algaeMeshes,
    fallenMeshes,
    archMeshes,
    vineMeshes,
    colliders,
  };
}

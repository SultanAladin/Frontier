import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { barTexture, cardFaceTexture, coinEdgeTexture, coinFaceTexture, floorTexture, shade } from './textures';

const disposed: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];

/** Reference bookkeeping only — the Stage disposes by scene traversal. */
export function track<T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(asset: T): T {
  disposed.push(asset);
  if (disposed.length > 4096) disposed.splice(0, disposed.length - 4096);
  return asset;
}

export function disposeTracked(): void {
  disposed.length = 0;
}

/* ------------------------------------------------------------------ */

export function buildCoin(radius = 1): THREE.Group {
  const group = new THREE.Group();
  const face = track(coinFaceTexture());
  const edge = track(coinEdgeTexture());
  const body = track(
    new THREE.CylinderGeometry(radius, radius, radius * 0.17, 64, 1, false),
  );
  const faceMat = track(new THREE.MeshStandardMaterial({ map: face, metalness: 0.85, roughness: 0.32 }));
  const edgeMat = track(new THREE.MeshStandardMaterial({ map: edge, metalness: 0.9, roughness: 0.38 }));
  const mesh = new THREE.Mesh(body, [edgeMat, faceMat, faceMat]);
  mesh.rotation.x = Math.PI / 2;
  group.add(mesh);
  return group;
}

export function buildCoinStack(count: number, radius = 1): THREE.Group {
  const group = new THREE.Group();
  const single = buildCoin(radius);
  const h = radius * 0.17;
  for (let i = 0; i < count; i++) {
    const c = single.clone();
    c.position.z = i * (h + 0.004);
    c.rotation.z = (Math.random() - 0.5) * 0.14;
    c.position.x += (Math.random() - 0.5) * 0.03;
    c.position.y += (Math.random() - 0.5) * 0.03;
    group.add(c);
  }
  group.rotation.x = -Math.PI / 2;
  return group;
}

export function buildBar(opts: { w?: number; h?: number; d?: number; color: string; hallmark: string }): THREE.Group {
  const w = opts.w ?? 1.5;
  const h = opts.h ?? 0.34;
  const d = opts.d ?? 0.9;
  const geo = track(new RoundedBoxGeometry(w, h, d, 4, Math.min(h, d) * 0.22));
  const tex = track(barTexture(opts.color, opts.hallmark));
  const mat = track(
    new THREE.MeshStandardMaterial({ map: tex, metalness: 0.92, roughness: 0.28 }),
  );
  const mesh = new THREE.Mesh(geo, mat);
  const group = new THREE.Group();
  group.add(mesh);
  return group;
}

export function buildGem(color: string, glow: string, size = 0.6): THREE.Group {
  const group = new THREE.Group();
  const geo = track(new THREE.OctahedronGeometry(size, 0));
  geo.scale(1, 1.45, 1);
  const mat = track(
    new THREE.MeshStandardMaterial({
      color,
      emissive: new THREE.Color(glow),
      emissiveIntensity: 0.35,
      metalness: 0.25,
      roughness: 0.12,
      flatShading: true,
    }),
  );
  const gem = new THREE.Mesh(geo, mat);
  group.add(gem);

  // halo
  const haloTex = track(glowSpriteTexture(glow));
  const spriteMat = track(
    new THREE.SpriteMaterial({ map: haloTex, color: new THREE.Color(glow), blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 }),
  );
  const halo = new THREE.Sprite(spriteMat);
  halo.scale.setScalar(size * 5);
  group.add(halo);
  return group;
}

function glowSpriteTexture(color: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, color);
  g.addColorStop(0.35, hexToRgba(color, 0.35));
  g.addColorStop(1, hexToRgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function hexToRgba(hex: string, a: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 0xff},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}

export function buildCard(opts: {
  from: string;
  to: string;
  ink: string;
  name: string;
  kind: string;
  last4: string;
  balance: string;
}): THREE.Group {
  const group = new THREE.Group();
  const w = 3.4;
  const h = w * 0.63;
  const bodyGeo = track(new RoundedBoxGeometry(w, h, 0.07, 4, 0.16));
  const bodyMat = track(new THREE.MeshStandardMaterial({ color: opts.from, metalness: 0.55, roughness: 0.45 }));
  group.add(new THREE.Mesh(bodyGeo, bodyMat));

  const front = track(cardFaceTexture({ ...opts }));
  const back = track(cardFaceTexture({ ...opts, back: true }));
  const planeGeo = track(new THREE.PlaneGeometry(w, h));
  const frontMat = track(new THREE.MeshStandardMaterial({ map: front, transparent: true, metalness: 0.4, roughness: 0.4 }));
  const backMat = track(new THREE.MeshStandardMaterial({ map: back, transparent: true, metalness: 0.4, roughness: 0.4 }));
  const frontMesh = new THREE.Mesh(planeGeo, frontMat);
  frontMesh.position.z = 0.037;
  const backMesh = new THREE.Mesh(planeGeo, backMat);
  backMesh.position.z = -0.037;
  backMesh.rotation.y = Math.PI;
  group.add(frontMesh, backMesh);
  return group;
}

/** Procedural low-poly car — silhouette only, painted from a hex. */
export function buildCar(paint: string, accent: string): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = track(
    new THREE.MeshStandardMaterial({ color: paint, metalness: 0.7, roughness: 0.3 }),
  );
  const darkMat = track(new THREE.MeshStandardMaterial({ color: '#14161B', metalness: 0.4, roughness: 0.6 }));
  const glassMat = track(
    new THREE.MeshStandardMaterial({ color: '#0E1620', metalness: 0.9, roughness: 0.12 }),
  );
  const accentMat = track(new THREE.MeshStandardMaterial({ color: accent, metalness: 0.6, roughness: 0.35 }));

  const chassis = track(new RoundedBoxGeometry(4.4, 0.72, 1.9, 4, 0.22));
  const lower = new THREE.Mesh(chassis, bodyMat);
  lower.position.y = 0.62;
  group.add(lower);

  const noseGeo = track(new RoundedBoxGeometry(1.1, 0.4, 1.75, 3, 0.16));
  const nose = new THREE.Mesh(noseGeo, bodyMat);
  nose.position.set(2.3, 0.5, 0);
  nose.rotation.z = -0.12;
  group.add(nose);

  const cabinGeo = track(new RoundedBoxGeometry(2.0, 0.62, 1.6, 4, 0.2));
  const cabin = new THREE.Mesh(cabinGeo, glassMat);
  cabin.position.set(-0.25, 1.18, 0);
  group.add(cabin);

  const roofGeo = track(new RoundedBoxGeometry(1.5, 0.16, 1.5, 3, 0.08));
  const roof = new THREE.Mesh(roofGeo, bodyMat);
  roof.position.set(-0.3, 1.5, 0);
  group.add(roof);

  // side skirt accent
  const skirtGeo = track(new THREE.BoxGeometry(3.4, 0.1, 0.06));
  for (const z of [0.97, -0.97]) {
    const skirt = new THREE.Mesh(skirtGeo, accentMat);
    skirt.position.set(0, 0.34, z);
    group.add(skirt);
  }

  // spoiler
  const wingGeo = track(new THREE.BoxGeometry(0.5, 0.07, 1.9));
  const wing = new THREE.Mesh(wingGeo, accentMat);
  wing.position.set(-2.15, 1.22, 0);
  group.add(wing);
  for (const z of [0.7, -0.7]) {
    const stayGeo = track(new THREE.BoxGeometry(0.1, 0.36, 0.08));
    const stay = new THREE.Mesh(stayGeo, darkMat);
    stay.position.set(-2.15, 1.0, z);
    group.add(stay);
  }

  // wheels
  const tyreGeo = track(new THREE.CylinderGeometry(0.52, 0.52, 0.36, 22));
  const rimGeo = track(new THREE.CylinderGeometry(0.3, 0.3, 0.38, 16));
  const rimMat = track(new THREE.MeshStandardMaterial({ color: '#C9CFDA', metalness: 0.95, roughness: 0.25 }));
  const wheelPos: [number, number][] = [
    [1.45, 0.98],
    [1.45, -0.98],
    [-1.45, 0.98],
    [-1.45, -0.98],
  ];
  for (const [x, z] of wheelPos) {
    const tyre = new THREE.Mesh(tyreGeo, darkMat);
    tyre.rotation.x = Math.PI / 2;
    tyre.position.set(x, 0.52, z);
    group.add(tyre);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, 0.52, z);
    group.add(rim);
  }

  // lights
  const headMat = track(new THREE.MeshStandardMaterial({ color: '#FFF7DC', emissive: '#FFE9A8', emissiveIntensity: 1.6 }));
  const tailMat = track(new THREE.MeshStandardMaterial({ color: '#FF3B4E', emissive: '#FF2438', emissiveIntensity: 1.4 }));
  const headGeo = track(new THREE.BoxGeometry(0.1, 0.16, 0.42));
  for (const z of [0.6, -0.6]) {
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.set(2.86, 0.62, z);
    group.add(head);
    const tail = new THREE.Mesh(headGeo, tailMat);
    tail.position.set(-2.24, 0.72, z);
    group.add(tail);
  }

  group.position.y = -0.75;
  return group;
}

export function buildFloor(): THREE.Mesh {
  const tex = track(floorTexture());
  const mat = track(new THREE.MeshStandardMaterial({ map: tex, metalness: 0.2, roughness: 0.85 }));
  const geo = track(new THREE.CircleGeometry(9, 48));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -1.32;
  return mesh;
}

export function buildPedestal(color = '#171A21'): THREE.Mesh {
  const geo = track(new THREE.CylinderGeometry(2.6, 2.9, 0.5, 48));
  const mat = track(new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 }));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = -1.1;
  return mesh;
}

export { shade };

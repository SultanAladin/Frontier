import * as THREE from 'three';

/**
 * Builds the classical Chinese brass square-bore cash coin from Reference Image 1 (9a64b8ea94c737b412413a04b0f7a5df.jpg)
 * Obverse: 雍正通寶 (Yongzheng Tongbao), stippled pebbled ground, raised rims.
 * Reverse: Twin coiled imperial dragons chasing the flaming pearl.
 */
export function createSquareBoreCoin(radius = 1.0, thickness = 0.12): THREE.Group {
  const group = new THREE.Group();
  const holeSize = radius * 0.32;

  // Outer circle with central square hole
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.moveTo(-holeSize, -holeSize);
  hole.lineTo(holeSize, -holeSize);
  hole.lineTo(holeSize, holeSize);
  hole.lineTo(-holeSize, holeSize);
  hole.closePath();
  shape.holes.push(hole);

  const bevel = thickness * 0.2;
  const extrudeDepth = thickness - bevel * 2;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, extrudeDepth),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 3,
    curveSegments: 48,
  });
  geo.translate(0, 0, -extrudeDepth / 2);

  // Rim material: cast antique brass
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd4af37,
    metalness: 0.88,
    roughness: 0.35,
    clearcoat: 0.2,
  });
  const bodyMesh = new THREE.Mesh(geo, brassMat);
  bodyMesh.rotation.x = -Math.PI / 2;
  group.add(bodyMesh);

  // Generate Obverse & Reverse procedural canvas textures
  const { obverseTex, obverseBump, reverseTex, reverseBump } = generateCoinTextures();

  const faceGeoF = new THREE.ShapeGeometry(shape, 48);
  // Compute planar UVs
  const pos = faceGeoF.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + radius) / (radius * 2);
    uvs[i * 2 + 1] = (pos.getY(i) + radius) / (radius * 2);
  }
  faceGeoF.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

  const faceGeoB = faceGeoF.clone();
  faceGeoB.rotateY(Math.PI);

  const obverseMat = new THREE.MeshPhysicalMaterial({
    map: obverseTex,
    bumpMap: obverseBump,
    bumpScale: 0.035,
    metalness: 0.86,
    roughness: 0.38,
  });

  const reverseMat = new THREE.MeshPhysicalMaterial({
    map: reverseTex,
    bumpMap: reverseBump,
    bumpScale: 0.035,
    metalness: 0.86,
    roughness: 0.38,
  });

  const frontFace = new THREE.Mesh(faceGeoF, obverseMat);
  frontFace.rotation.x = -Math.PI / 2;
  frontFace.position.y = thickness / 2 + 0.002;
  group.add(frontFace);

  const backFace = new THREE.Mesh(faceGeoB, reverseMat);
  backFace.rotation.x = -Math.PI / 2;
  backFace.position.y = -thickness / 2 - 0.002;
  group.add(backFace);

  return group;
}

function generateCoinTextures() {
  const S = 1024;
  const cx = S / 2;
  const cy = S / 2;

  // 1. Obverse Canvas
  const cF = document.createElement('canvas');
  cF.width = S;
  cF.height = S;
  const ctxF = cF.getContext('2d')!;

  const bF = document.createElement('canvas');
  bF.width = S;
  bF.height = S;
  const bctxF = bF.getContext('2d')!;

  // Dark brass background
  ctxF.fillStyle = '#6a521a';
  ctxF.fillRect(0, 0, S, S);
  bctxF.fillStyle = '#202020';
  bctxF.fillRect(0, 0, S, S);

  // Stippled pebbled ground (thousands of brass dots like the authentic coin in Image 1!)
  ctxF.fillStyle = '#94782b';
  bctxF.fillStyle = '#666666';
  for (let i = 0; i < 4200; i++) {
    const r = Math.random() * (cx * 0.82 - 170) + 170;
    const a = Math.random() * Math.PI * 2;
    const dotX = cx + Math.cos(a) * r;
    const dotY = cy + Math.sin(a) * r;
    const dotRad = Math.random() * 2.5 + 1.2;
    ctxF.beginPath();
    ctxF.arc(dotX, dotY, dotRad, 0, Math.PI * 2);
    ctxF.fill();
    bctxF.beginPath();
    bctxF.arc(dotX, dotY, dotRad, 0, Math.PI * 2);
    bctxF.fill();
  }

  // Raised Circular Outer Rim
  ctxF.strokeStyle = '#e6be58';
  ctxF.lineWidth = 52;
  ctxF.beginPath();
  ctxF.arc(cx, cy, cx - 42, 0, Math.PI * 2);
  ctxF.stroke();

  bctxF.strokeStyle = '#ffffff';
  bctxF.lineWidth = 52;
  bctxF.beginPath();
  bctxF.arc(cx, cy, cx - 42, 0, Math.PI * 2);
  bctxF.stroke();

  // Raised Square Inner Aperture Rim
  const sq = 328;
  ctxF.strokeStyle = '#ebd16e';
  ctxF.lineWidth = 36;
  ctxF.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  bctxF.strokeStyle = '#ffffff';
  bctxF.lineWidth = 36;
  bctxF.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  // Four Authentic Classical Characters: 雍 (Top), 正 (Bottom), 通 (Right), 寶 (Left)
  const drawChar = (char: string, x: number, y: number) => {
    ctxF.font = '900 132px "Noto Serif SC", "Songti SC", "SimSun", serif';
    ctxF.textAlign = 'center';
    ctxF.textBaseline = 'middle';
    ctxF.fillStyle = '#1c1404'; // Drop shadow
    ctxF.fillText(char, x + 3, y + 3);
    ctxF.fillStyle = '#fce28a'; // Polished brass high relief
    ctxF.fillText(char, x, y);

    bctxF.font = '900 132px "Noto Serif SC", "Songti SC", "SimSun", serif';
    bctxF.textAlign = 'center';
    bctxF.textBaseline = 'middle';
    bctxF.fillStyle = '#ffffff';
    bctxF.fillText(char, x, y);
  };

  drawChar('雍', cx, cy - 280);
  drawChar('正', cx, cy + 280);
  drawChar('通', cx + 280, cy);
  drawChar('寶', cx - 280, cy);

  // 2. Reverse Canvas: Twin Coiled Dragons chasing Flaming Pearl
  const cB = document.createElement('canvas');
  cB.width = S;
  cB.height = S;
  const ctxB = cB.getContext('2d')!;

  const bB = document.createElement('canvas');
  bB.width = S;
  bB.height = S;
  const bctxB = bB.getContext('2d')!;

  ctxB.fillStyle = '#6a521a';
  ctxB.fillRect(0, 0, S, S);
  bctxB.fillStyle = '#202020';
  bctxB.fillRect(0, 0, S, S);

  // Stippled ground on reverse
  ctxB.fillStyle = '#94782b';
  bctxB.fillStyle = '#666666';
  for (let i = 0; i < 3500; i++) {
    const r = Math.random() * (cx * 0.82 - 170) + 170;
    const a = Math.random() * Math.PI * 2;
    const dotX = cx + Math.cos(a) * r;
    const dotY = cy + Math.sin(a) * r;
    ctxB.beginPath();
    ctxB.arc(dotX, dotY, 2, 0, Math.PI * 2);
    ctxB.fill();
    bctxB.beginPath();
    bctxB.arc(dotX, dotY, 2, 0, Math.PI * 2);
    bctxB.fill();
  }

  // Raised Outer Rim & Square Rim on back
  ctxB.strokeStyle = '#e6be58';
  ctxB.lineWidth = 52;
  ctxB.beginPath();
  ctxB.arc(cx, cy, cx - 42, 0, Math.PI * 2);
  ctxB.stroke();

  bctxB.strokeStyle = '#ffffff';
  bctxB.lineWidth = 52;
  bctxB.beginPath();
  bctxB.arc(cx, cy, cx - 42, 0, Math.PI * 2);
  bctxB.stroke();

  ctxB.strokeStyle = '#ebd16e';
  ctxB.lineWidth = 36;
  ctxB.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);
  bctxB.strokeStyle = '#ffffff';
  bctxB.lineWidth = 36;
  bctxB.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  // Dragon Relief Arcs and Flaming Pearl
  const drawDragon = (baseAngle: number) => {
    ctxB.save();
    ctxB.translate(cx, cy);
    ctxB.rotate(baseAngle);

    bctxB.save();
    bctxB.translate(cx, cy);
    bctxB.rotate(baseAngle);

    // Body spine
    ctxB.strokeStyle = '#fce28a';
    ctxB.lineWidth = 28;
    ctxB.lineCap = 'round';
    ctxB.beginPath();
    ctxB.arc(0, 0, 275, -0.9, 0.9);
    ctxB.stroke();

    bctxB.strokeStyle = '#ffffff';
    bctxB.lineWidth = 28;
    bctxB.lineCap = 'round';
    bctxB.beginPath();
    bctxB.arc(0, 0, 275, -0.9, 0.9);
    bctxB.stroke();

    // Dragon claws & head crest
    for (let k = -0.7; k <= 0.7; k += 0.35) {
      const px = Math.cos(k) * 275;
      const py = Math.sin(k) * 275;
      ctxB.fillStyle = '#fce28a';
      ctxB.beginPath();
      ctxB.arc(px + 14, py, 14, 0, Math.PI * 2);
      ctxB.fill();
      bctxB.fillStyle = '#ffffff';
      bctxB.beginPath();
      bctxB.arc(px + 14, py, 14, 0, Math.PI * 2);
      bctxB.fill();
    }

    ctxB.restore();
    bctxB.restore();
  };

  drawDragon(0);
  drawDragon(Math.PI);

  // Central Flaming Pearl
  ctxF.beginPath();
  ctxB.fillStyle = '#ffeaa7';
  ctxB.beginPath();
  ctxB.arc(cx - 260, cy, 22, 0, Math.PI * 2);
  ctxB.fill();
  bctxB.fillStyle = '#ffffff';
  bctxB.beginPath();
  bctxB.arc(cx - 260, cy, 22, 0, Math.PI * 2);
  bctxB.fill();

  const obverseTex = new THREE.CanvasTexture(cF);
  obverseTex.colorSpace = THREE.SRGBColorSpace;
  const obverseBump = new THREE.CanvasTexture(bF);

  const reverseTex = new THREE.CanvasTexture(cB);
  reverseTex.colorSpace = THREE.SRGBColorSpace;
  const reverseBump = new THREE.CanvasTexture(bB);

  return { obverseTex, obverseBump, reverseTex, reverseBump };
}

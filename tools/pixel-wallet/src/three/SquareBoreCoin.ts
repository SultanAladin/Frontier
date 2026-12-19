import * as THREE from 'three';
import { drawPixelLogo } from './pixelLogo';

/**
 * Builds the classical Chinese brass square-bore cash coin from Reference Image 1 (9a64b8ea94c737b412413a04b0f7a5df.jpg)
 * Enhanced with deep tactile micro-relief, dentil borders, twin imperial dragons,
 * and the cool minimal ergonomic Pixel Logo!
 */
export function createSquareBoreCoin(radius = 1.05, thickness = 0.12): THREE.Group {
  const group = new THREE.Group();
  const holeHalf = radius * 0.28;

  // Outer circle with square hole
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.moveTo(-holeHalf, -holeHalf);
  hole.lineTo(holeHalf, -holeHalf);
  hole.lineTo(holeHalf, holeHalf);
  hole.lineTo(-holeHalf, holeHalf);
  hole.closePath();
  shape.holes.push(hole);

  const bevel = thickness * 0.18;
  const extrudeDepth = Math.max(0.01, thickness - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 3,
    curveSegments: 64,
  });
  geo.translate(0, 0, -extrudeDepth / 2);
  geo.computeVertexNormals();

  // Antique brass edge rim material
  const rimMat = new THREE.MeshPhysicalMaterial({
    color: 0xd4af37,
    metalness: 0.92,
    roughness: 0.28,
    clearcoat: 0.35,
  });
  const bodyMesh = new THREE.Mesh(geo, rimMat);
  bodyMesh.rotation.x = -Math.PI / 2;
  group.add(bodyMesh);

  // High-res obverse and reverse canvas textures
  const { obverseTex, obverseBump, obverseRough, reverseTex, reverseBump, reverseRough } = generateCoinTextures();

  // Face Geometry with explicit planar UVs
  const faceGeoF = new THREE.ShapeGeometry(shape, 64);
  const pos = faceGeoF.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + radius) / (radius * 2);
    uvs[i * 2 + 1] = (pos.getY(i) + radius) / (radius * 2);
  }
  faceGeoF.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  faceGeoF.computeVertexNormals();

  const faceGeoB = faceGeoF.clone();
  faceGeoB.rotateY(Math.PI);
  faceGeoB.computeVertexNormals();

  const obverseMat = new THREE.MeshPhysicalMaterial({
    map: obverseTex,
    bumpMap: obverseBump,
    bumpScale: 0.045,
    roughnessMap: obverseRough,
    metalness: 0.92,
    roughness: 0.32,
    clearcoat: 0.25,
    clearcoatRoughness: 0.15,
  });

  const reverseMat = new THREE.MeshPhysicalMaterial({
    map: reverseTex,
    bumpMap: reverseBump,
    bumpScale: 0.045,
    roughnessMap: reverseRough,
    metalness: 0.92,
    roughness: 0.32,
    clearcoat: 0.25,
    clearcoatRoughness: 0.15,
  });

  const frontMesh = new THREE.Mesh(faceGeoF, obverseMat);
  frontMesh.rotation.x = -Math.PI / 2;
  frontMesh.position.y = thickness / 2 + 0.003;
  group.add(frontMesh);

  const backMesh = new THREE.Mesh(faceGeoB, reverseMat);
  backMesh.rotation.x = -Math.PI / 2;
  backMesh.position.y = -thickness / 2 - 0.003;
  group.add(backMesh);

  return group;
}

function generateCoinTextures() {
  const S = 1024;
  const cx = S / 2;
  const cy = S / 2;

  // 1. OBVERSE CANVAS
  const cF = document.createElement('canvas');
  cF.width = S;
  cF.height = S;
  const ctxF = cF.getContext('2d')!;

  const bF = document.createElement('canvas');
  bF.width = S;
  bF.height = S;
  const bctxF = bF.getContext('2d')!;

  const rF = document.createElement('canvas');
  rF.width = S;
  rF.height = S;
  const rctxF = rF.getContext('2d')!;

  // Deep antique brass patina field
  ctxF.fillStyle = '#6b531b';
  ctxF.fillRect(0, 0, S, S);
  bctxF.fillStyle = '#1c1c1c';
  bctxF.fillRect(0, 0, S, S);
  rctxF.fillStyle = '#8c8c8c';
  rctxF.fillRect(0, 0, S, S);

  // Stippled pebbled ground (thousands of brass dots from Image 1)
  ctxF.fillStyle = '#a68832';
  bctxF.fillStyle = '#7a7a7a';
  for (let i = 0; i < 4800; i++) {
    const r = Math.random() * (cx * 0.82 - 160) + 160;
    const a = Math.random() * Math.PI * 2;
    const dotX = cx + Math.cos(a) * r;
    const dotY = cy + Math.sin(a) * r;
    const dotRad = Math.random() * 2.8 + 1.2;
    ctxF.beginPath();
    ctxF.arc(dotX, dotY, dotRad, 0, Math.PI * 2);
    ctxF.fill();
    bctxF.beginPath();
    bctxF.arc(dotX, dotY, dotRad, 0, Math.PI * 2);
    bctxF.fill();
  }

  // Numismatic Dentil Border (fine teeth along outer rim)
  const dentilR = cx - 52;
  const numDentils = 120;
  for (let i = 0; i < numDentils; i++) {
    const a = (i / numDentils) * Math.PI * 2;
    const dx = cx + Math.cos(a) * dentilR;
    const dy = cy + Math.sin(a) * dentilR;
    ctxF.fillStyle = '#ffd868';
    ctxF.fillRect(dx - 3, dy - 3, 6, 6);
    bctxF.fillStyle = '#ffffff';
    bctxF.fillRect(dx - 3, dy - 3, 6, 6);
  }

  // Raised Circular Outer Rim
  ctxF.strokeStyle = '#eec85a';
  ctxF.lineWidth = 44;
  ctxF.beginPath();
  ctxF.arc(cx, cy, cx - 28, 0, Math.PI * 2);
  ctxF.stroke();

  bctxF.strokeStyle = '#ffffff';
  bctxF.lineWidth = 44;
  bctxF.beginPath();
  bctxF.arc(cx, cy, cx - 28, 0, Math.PI * 2);
  bctxF.stroke();

  // Raised Square Inner Aperture Rim
  const sq = 300;
  ctxF.strokeStyle = '#fae178';
  ctxF.lineWidth = 32;
  ctxF.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  bctxF.strokeStyle = '#ffffff';
  bctxF.lineWidth = 32;
  bctxF.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  // Classical Characters: 雍 (Top), 正 (Bottom), 通 (Right), 寶 (Left)
  const drawChar = (char: string, x: number, y: number) => {
    ctxF.font = '900 132px "Noto Serif SC", "Songti SC", "SimSun", serif';
    ctxF.textAlign = 'center';
    ctxF.textBaseline = 'middle';
    ctxF.fillStyle = '#181203';
    ctxF.fillText(char, x + 3, y + 4);
    ctxF.fillStyle = '#fce28a';
    ctxF.fillText(char, x, y);

    bctxF.font = '900 132px "Noto Serif SC", "Songti SC", "SimSun", serif';
    bctxF.textAlign = 'center';
    bctxF.textBaseline = 'middle';
    bctxF.fillStyle = '#ffffff';
    bctxF.fillText(char, x, y);

    rctxF.fillStyle = '#3a3a3a';
    rctxF.fillText(char, x, y);
  };

  drawChar('雍', cx, cy - 280);
  drawChar('正', cx, cy + 280);
  drawChar('通', cx + 280, cy);
  drawChar('寶', cx - 280, cy);

  // Cool Minimal Ergonomic Pixel Logos stamped at 4 diagonal corners!
  const logoRadius = 240;
  [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].forEach((a) => {
    const lx = cx + Math.cos(a) * logoRadius;
    const ly = cy + Math.sin(a) * logoRadius;
    drawPixelLogo(ctxF, lx, ly, 46, { color: '#fae18a', shadowColor: 'rgba(24, 18, 4, 0.7)' });
    drawPixelLogo(bctxF, lx, ly, 46, { isBump: true });
  });

  // 2. REVERSE CANVAS: Coiled Twin Dragons & Large Center Pixel Emblem
  const cB = document.createElement('canvas');
  cB.width = S;
  cB.height = S;
  const ctxB = cB.getContext('2d')!;

  const bB = document.createElement('canvas');
  bB.width = S;
  bB.height = S;
  const bctxB = bB.getContext('2d')!;

  const rB = document.createElement('canvas');
  rB.width = S;
  rB.height = S;
  const rctxB = rB.getContext('2d')!;

  ctxB.fillStyle = '#6b531b';
  ctxB.fillRect(0, 0, S, S);
  bctxB.fillStyle = '#1c1c1c';
  bctxB.fillRect(0, 0, S, S);
  rctxB.fillStyle = '#8c8c8c';
  rctxB.fillRect(0, 0, S, S);

  // Stippled ground
  ctxB.fillStyle = '#a68832';
  bctxB.fillStyle = '#7a7a7a';
  for (let i = 0; i < 4000; i++) {
    const r = Math.random() * (cx * 0.82 - 160) + 160;
    const a = Math.random() * Math.PI * 2;
    const dotX = cx + Math.cos(a) * r;
    const dotY = cy + Math.sin(a) * r;
    ctxB.beginPath();
    ctxB.arc(dotX, dotY, 2.4, 0, Math.PI * 2);
    ctxB.fill();
    bctxB.beginPath();
    bctxB.arc(dotX, dotY, 2.4, 0, Math.PI * 2);
    bctxB.fill();
  }

  // Rims on back
  ctxB.strokeStyle = '#eec85a';
  ctxB.lineWidth = 44;
  ctxB.beginPath();
  ctxB.arc(cx, cy, cx - 28, 0, Math.PI * 2);
  ctxB.stroke();
  bctxB.strokeStyle = '#ffffff';
  bctxB.lineWidth = 44;
  bctxB.beginPath();
  bctxB.arc(cx, cy, cx - 28, 0, Math.PI * 2);
  bctxB.stroke();

  ctxB.strokeStyle = '#fae178';
  ctxB.lineWidth = 32;
  ctxB.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);
  bctxB.strokeStyle = '#ffffff';
  bctxB.lineWidth = 32;
  bctxB.strokeRect(cx - sq / 2, cy - sq / 2, sq, sq);

  // Twin Coiled Imperial Dragons (from Image 1)
  const drawDragon = (baseA: number) => {
    ctxB.save();
    ctxB.translate(cx, cy);
    ctxB.rotate(baseA);

    bctxB.save();
    bctxB.translate(cx, cy);
    bctxB.rotate(baseA);

    // Spine with drop shadow
    ctxB.strokeStyle = '#181203';
    ctxB.lineWidth = 32;
    ctxB.beginPath();
    ctxB.arc(0, 3, 275, -0.9, 0.9);
    ctxB.stroke();

    ctxB.strokeStyle = '#fae178';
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

    // Scales & Claws
    for (let k = -0.8; k <= 0.8; k += 0.25) {
      const px = Math.cos(k) * 275;
      const py = Math.sin(k) * 275;
      ctxB.fillStyle = '#fce28a';
      ctxB.beginPath();
      ctxB.arc(px + 14, py, 15, 0, Math.PI * 2);
      ctxB.fill();

      bctxB.fillStyle = '#ffffff';
      bctxB.beginPath();
      bctxB.arc(px + 14, py, 15, 0, Math.PI * 2);
      bctxB.fill();
    }

    ctxB.restore();
    bctxB.restore();
  };

  drawDragon(0);
  drawDragon(Math.PI);

  // Large Cool Ergonomic Pixel Logo over the Flaming Pearl on top!
  drawPixelLogo(ctxB, cx, cy - 275, 78, { color: '#fff0a8', shadowColor: 'rgba(24, 18, 4, 0.8)' });
  drawPixelLogo(bctxB, cx, cy - 275, 78, { isBump: true });

  drawPixelLogo(ctxB, cx, cy + 275, 78, { color: '#fff0a8', shadowColor: 'rgba(24, 18, 4, 0.8)' });
  drawPixelLogo(bctxB, cx, cy + 275, 78, { isBump: true });

  const obverseTex = new THREE.CanvasTexture(cF);
  obverseTex.colorSpace = THREE.SRGBColorSpace;
  obverseTex.needsUpdate = true;

  const obverseBump = new THREE.CanvasTexture(bF);
  obverseBump.needsUpdate = true;

  const obverseRough = new THREE.CanvasTexture(rF);
  obverseRough.needsUpdate = true;

  const reverseTex = new THREE.CanvasTexture(cB);
  reverseTex.colorSpace = THREE.SRGBColorSpace;
  reverseTex.needsUpdate = true;

  const reverseBump = new THREE.CanvasTexture(bB);
  reverseBump.needsUpdate = true;

  const reverseRough = new THREE.CanvasTexture(rB);
  reverseRough.needsUpdate = true;

  return { obverseTex, obverseBump, obverseRough, reverseTex, reverseBump, reverseRough };
}

import * as THREE from 'three';

/**
 * Builds the 24K Pure Gold Foil Note / Bullion Certificate
 * from Reference Image 3 (2849d4800f04ed9eed999c71bbeedbee.jpg)
 * Detailed sacred geometry, dodecahedron stars, Au 79 atomic weight 196.9 notation,
 * microtext guilloche, and high-specular metallic gold leaf shader.
 */
export function createGoldFoilNote(width = 1.25, height = 2.45, thickness = 0.025): THREE.Group {
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  const w2 = width / 2;
  const h2 = height / 2;
  const radius = 0.04;

  // Rounded rectangle
  shape.moveTo(-w2 + radius, -h2);
  shape.lineTo(w2 - radius, -h2);
  shape.quadraticCurveTo(w2, -h2, w2, -h2 + radius);
  shape.lineTo(w2, h2 - radius);
  shape.quadraticCurveTo(w2, h2, w2 - radius, h2);
  shape.lineTo(-w2 + radius, h2);
  shape.quadraticCurveTo(-w2, h2, -w2, h2 - radius);
  shape.lineTo(-w2, -h2 + radius);
  shape.quadraticCurveTo(-w2, -h2, -w2 + radius, -h2);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5c542,
    metalness: 0.98,
    roughness: 0.18,
  });
  const body = new THREE.Mesh(geo, edgeMat);
  group.add(body);

  // High-resolution procedural canvas textures for Obverse & Reverse
  const { frontTex, backTex } = generateFoilTextures();

  const pGeo = new THREE.PlaneGeometry(width * 0.98, height * 0.98);

  const frontMat = new THREE.MeshPhysicalMaterial({
    map: frontTex,
    color: 0xffffff,
    metalness: 0.96,
    roughness: 0.22,
    clearcoat: 0.6,
    clearcoatRoughness: 0.12,
  });

  const frontMesh = new THREE.Mesh(pGeo, frontMat);
  frontMesh.position.z = thickness / 2 + 0.002;
  group.add(frontMesh);

  const backMat = new THREE.MeshPhysicalMaterial({
    map: backTex,
    color: 0xffffff,
    metalness: 0.96,
    roughness: 0.22,
    clearcoat: 0.6,
    clearcoatRoughness: 0.12,
  });

  const backMesh = new THREE.Mesh(pGeo.clone(), backMat);
  backMesh.rotation.y = Math.PI;
  backMesh.position.z = -thickness / 2 - 0.002;
  group.add(backMesh);

  return group;
}

function generateFoilTextures() {
  const W = 1024;
  const H = 2048;

  // 1. FRONT CANVAS
  const cF = document.createElement('canvas');
  cF.width = W;
  cF.height = H;
  const ctxF = cF.getContext('2d')!;

  // Deep lustrous gold foil background
  const gradF = ctxF.createLinearGradient(0, 0, W, H);
  gradF.addColorStop(0, '#f2bf38');
  gradF.addColorStop(0.3, '#fce182');
  gradF.addColorStop(0.6, '#e2a820');
  gradF.addColorStop(1, '#f7cd54');
  ctxF.fillStyle = gradF;
  ctxF.fillRect(0, 0, W, H);

  // Concentric Sacred Geometry Guilloche Rays (from Image 3!)
  ctxF.strokeStyle = 'rgba(180, 115, 12, 0.45)';
  ctxF.lineWidth = 1.5;
  const cx = W / 2;
  const cy = H * 0.44;
  for (let i = 0; i < 90; i++) {
    const angle = (i / 90) * Math.PI * 2;
    ctxF.beginPath();
    ctxF.moveTo(cx, cy);
    ctxF.lineTo(cx + Math.cos(angle) * 780, cy + Math.sin(angle) * 780);
    ctxF.stroke();
  }

  // Interlocking Sacred Dodecahedron & Icosahedron Stars
  ctxF.strokeStyle = 'rgba(120, 75, 8, 0.7)';
  ctxF.lineWidth = 3;
  const drawPolygon = (rad: number, sides: number, rot = 0) => {
    ctxF.beginPath();
    for (let s = 0; s < sides; s++) {
      const a = rot + (s / sides) * Math.PI * 2;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (s === 0) ctxF.moveTo(px, py);
      else ctxF.lineTo(px, py);
    }
    ctxF.closePath();
    ctxF.stroke();
  };

  [260, 220, 180, 140, 100].forEach((r, idx) => {
    drawPolygon(r, 6, idx * 0.2);
    drawPolygon(r * 0.82, 8, -idx * 0.25);
  });

  // Central Inset Triangle with Dot
  ctxF.fillStyle = '#4a3206';
  ctxF.beginPath();
  ctxF.moveTo(cx, cy - 42);
  ctxF.lineTo(cx + 38, cy + 30);
  ctxF.lineTo(cx - 38, cy + 30);
  ctxF.closePath();
  ctxF.fill();

  ctxF.fillStyle = '#fae18a';
  ctxF.beginPath();
  ctxF.arc(cx, cy + 8, 8, 0, Math.PI * 2);
  ctxF.fill();

  // Typography & Scientific Au 79 Notations (Exact Image 3 style!)
  ctxF.fillStyle = '#3a2404';
  ctxF.font = '800 42px Inter, sans-serif';
  ctxF.textAlign = 'left';
  ctxF.fillText('MetalMark', 72, 110);

  ctxF.textAlign = 'right';
  ctxF.font = '900 68px Inter, sans-serif';
  ctxF.fillText('500', W - 72, 120);

  // Large Vertical "AURUM"
  ctxF.textAlign = 'left';
  ctxF.font = '900 110px Inter, sans-serif';
  ['A', 'U', 'R', 'U', 'M'].forEach((char, idx) => {
    ctxF.fillText(char, 72, 1120 + idx * 95);
  });

  // Atomic Notation Au 79
  ctxF.font = '700 28px monospace';
  ctxF.textAlign = 'right';
  ctxF.fillText('Au', W - 140, 1140);
  ctxF.fillText('79', W - 140, 1180);
  ctxF.fillText('196.9', W - 140, 1220);
  ctxF.fillText('24K 999 PURE', W - 140, 1260);

  // Large Bottom Denomination: 500
  ctxF.font = '900 130px Inter, sans-serif';
  ctxF.textAlign = 'left';
  ctxF.fillText('500', 72, 1720);

  ctxF.font = '800 32px Inter, sans-serif';
  ctxF.fillText('24 KARAT GOLD · 999 PURE', 72, 1780);
  ctxF.font = '600 22px Inter, sans-serif';
  ctxF.fillText('FIVE HUNDRED MILLIGRAMS SPECIE RESERVE', 72, 1820);

  // Serial Number Badge at bottom
  ctxF.fillStyle = 'rgba(74, 50, 6, 0.18)';
  ctxF.fillRect(72, 1880, W - 144, 72);
  ctxF.strokeStyle = '#4a3206';
  ctxF.lineWidth = 2;
  ctxF.strokeRect(72, 1880, W - 144, 72);
  ctxF.fillStyle = '#3a2404';
  ctxF.font = '700 26px monospace';
  ctxF.textAlign = 'center';
  ctxF.fillText('№ MM-500-AU79-2025-00428 · VERIFIED BULLION', W / 2, 1926);

  // 2. BACK CANVAS
  const cB = document.createElement('canvas');
  cB.width = W;
  cB.height = H;
  const ctxB = cB.getContext('2d')!;

  ctxB.fillStyle = gradF;
  ctxB.fillRect(0, 0, W, H);

  // Constellation geometric grid
  ctxB.strokeStyle = 'rgba(120, 75, 8, 0.35)';
  ctxB.lineWidth = 1.2;
  for (let x = 60; x < W; x += 90) {
    for (let y = 80; y < H; y += 90) {
      ctxB.strokeRect(x, y, 90, 90);
    }
  }

  // Back rosette & concentric circles
  ctxB.strokeStyle = 'rgba(80, 50, 6, 0.7)';
  ctxB.lineWidth = 2.5;
  [300, 240, 180, 120, 60].forEach((rad) => {
    ctxB.beginPath();
    ctxB.arc(W / 2, H * 0.44, rad, 0, Math.PI * 2);
    ctxB.stroke();
  });

  ctxB.fillStyle = '#3a2404';
  ctxB.font = '900 68px Inter, sans-serif';
  ctxB.textAlign = 'left';
  ctxB.fillText('500', 72, 120);
  ctxB.textAlign = 'right';
  ctxB.font = '800 42px Inter, sans-serif';
  ctxB.fillText('MetalMark', W - 72, 110);

  ctxB.font = '900 130px Inter, sans-serif';
  ctxB.textAlign = 'center';
  ctxB.fillText('500', W / 2, 1720);

  const frontTex = new THREE.CanvasTexture(cF);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  const backTex = new THREE.CanvasTexture(cB);
  backTex.colorSpace = THREE.SRGBColorSpace;

  return { frontTex, backTex };
}

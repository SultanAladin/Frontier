import * as THREE from 'three';
import { drawPixelLogo } from './pixelLogo';

/**
 * Builds the Revolut-style brushed metal cards with conical radial anisotropic grain
 * from Reference Image 7 (b55e0743309c19de781a2ee0b7f43a70.jpg)
 * Guaranteed 100% visible front faces with laser-engraved wordmarks,
 * dual frosted badges, and the cool minimal ergonomic Pixel Logo!
 */
export function createConicalMetalCardShowcase(): THREE.Group {
  const root = new THREE.Group();

  // 1. Concrete Architectural Steps (from Image 7)
  const stepMat = new THREE.MeshStandardMaterial({
    color: 0xe2ddd8,
    roughness: 0.92,
    metalness: 0.05,
  });

  for (let s = 0; s < 3; s++) {
    const stepGeo = new THREE.BoxGeometry(3.6, 0.45, 1.2);
    const stepMesh = new THREE.Mesh(stepGeo, stepMat);
    stepMesh.position.set(0, -0.6 + s * 0.45, -s * 0.7);
    root.add(stepMesh);
  }

  // 2. Three Brushed Cards: Silver (Top), Gold (Middle), Rose (Bottom)
  const cards = [
    { color: 0xd8dde2, posY: 0.58, posZ: -1.15, name: 'Milled Titanium' },
    { color: 0xe5be58, posY: 0.12, posZ: -0.45, name: 'Solar Brass' },
    { color: 0xd49b88, posY: -0.32, posZ: 0.25, name: 'Rose Specie' },
  ];

  cards.forEach((c) => {
    const cardMesh = buildSingleConicalCard(c.color, c.name);
    cardMesh.position.set(0, c.posY, c.posZ);
    cardMesh.rotation.x = -0.12; // Gently resting against step
    root.add(cardMesh);
  });

  return root;
}

function buildSingleConicalCard(colorHex: number, label: string): THREE.Group {
  const group = new THREE.Group();
  const width = 1.78;
  const height = 1.12;
  const thickness = 0.02;
  const radius = 0.055;

  const shape = new THREE.Shape();
  const w2 = width / 2;
  const h2 = height / 2;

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

  // Rim body with NO bevel
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -thickness / 2);

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    metalness: 0.98,
    roughness: 0.2,
  });
  const body = new THREE.Mesh(geo, edgeMat);
  group.add(body);

  // High-Res Albedo & Conical Anisotropic Texture with Pixel Logo
  const { faceTex, anisoTex, bumpTex } = generateConicalCardTextures(colorHex, label);

  const faceGeo = new THREE.ShapeGeometry(shape, 32);
  const pos = faceGeo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + w2) / width;
    uvs[i * 2 + 1] = (pos.getY(i) + h2) / height;
  }
  faceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  faceGeo.computeVertexNormals();

  const faceMat = new THREE.MeshPhysicalMaterial({
    map: faceTex,
    color: colorHex,
    metalness: 0.98,
    roughness: 0.22,
    roughnessMap: anisoTex,
    bumpMap: bumpTex,
    bumpScale: 0.015,
    clearcoat: 0.45,
    clearcoatRoughness: 0.08,
  });

  const frontMesh = new THREE.Mesh(faceGeo, faceMat);
  frontMesh.position.z = thickness / 2 + 0.004;
  group.add(frontMesh);

  const backMesh = new THREE.Mesh(faceGeo.clone(), faceMat);
  backMesh.rotation.y = Math.PI;
  backMesh.position.z = -thickness / 2 - 0.004;
  group.add(backMesh);

  // Left-Center EMV Chip (Image 7)
  const chipW = 0.22;
  const chipH = 0.18;
  const chipGeo = new THREE.PlaneGeometry(chipW, chipH);
  const chipCanvas = document.createElement('canvas');
  chipCanvas.width = 128;
  chipCanvas.height = 100;
  const cctx = chipCanvas.getContext('2d')!;
  cctx.fillStyle = '#f3cf68';
  cctx.fillRect(0, 0, 128, 100);
  cctx.strokeStyle = '#856414';
  cctx.lineWidth = 4;
  cctx.strokeRect(4, 4, 120, 92);
  cctx.beginPath();
  cctx.moveTo(64, 4); cctx.lineTo(64, 96);
  cctx.moveTo(4, 50); cctx.lineTo(124, 50);
  cctx.stroke();

  const chipTex = new THREE.CanvasTexture(chipCanvas);
  chipTex.needsUpdate = true;
  const chipMat = new THREE.MeshPhysicalMaterial({ map: chipTex, metalness: 0.98, roughness: 0.2 });
  const chip = new THREE.Mesh(chipGeo, chipMat);
  chip.position.set(-w2 + 0.36, 0.12, thickness / 2 + 0.008);
  group.add(chip);

  return group;
}

function generateConicalCardTextures(colorHex: number, label: string) {
  const W = 1600;
  const H = 1000;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const bcanvas = document.createElement('canvas');
  bcanvas.width = W;
  bcanvas.height = H;
  const bctx = bcanvas.getContext('2d')!;

  const colStr = `#${colorHex.toString(16).padStart(6, '0')}`;
  ctx.fillStyle = colStr;
  ctx.fillRect(0, 0, W, H);

  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, W, H);

  // Top Left: Laser-Engraved Wordmark "Pixel Reserve" (Image 7 Revolut style)
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 68px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Pixel Reserve', 90, 130);

  bctx.fillStyle = '#ffffff';
  bctx.font = '800 68px Inter, sans-serif';
  bctx.textAlign = 'left';
  bctx.fillText('Pixel Reserve', 90, 130);

  // Cool Minimal Ergonomic Pixel Logo in Center (Image 7)
  drawPixelLogo(ctx, W * 0.52, H * 0.48, 160, {
    color: 'rgba(255, 255, 255, 0.92)',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    strokeColor: 'rgba(255, 255, 255, 0.7)',
  });
  drawPixelLogo(bctx, W * 0.52, H * 0.48, 160, { isBump: true });

  // Laser-Etched Subtitle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.fillText(label.toUpperCase(), 90, H - 90);
  ctx.fillText('•••• 4190', W - 340, H - 90);

  // Bottom Right: Overlapping Dual Circles Frosted Badge (from Image 7)
  const cx1 = W - 180;
  const cx2 = W - 110;
  const cy = H - 110;
  const r = 52;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.arc(cx1, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.beginPath();
  ctx.arc(cx2, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Conical Radial Anisotropic Specular Texture
  const anisoCanvas = document.createElement('canvas');
  anisoCanvas.width = 512;
  anisoCanvas.height = 512;
  const actx = anisoCanvas.getContext('2d')!;

  const conic = actx.createConicGradient(0, 256, 256);
  conic.addColorStop(0.0, '#ffffff');
  conic.addColorStop(0.25, '#222222');
  conic.addColorStop(0.5, '#ffffff');
  conic.addColorStop(0.75, '#222222');
  conic.addColorStop(1.0, '#ffffff');
  actx.fillStyle = conic;
  actx.fillRect(0, 0, 512, 512);

  const faceTex = new THREE.CanvasTexture(canvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.needsUpdate = true;

  const bumpTex = new THREE.CanvasTexture(bcanvas);
  bumpTex.needsUpdate = true;

  const anisoTex = new THREE.CanvasTexture(anisoCanvas);
  anisoTex.wrapS = THREE.RepeatWrapping;
  anisoTex.wrapT = THREE.RepeatWrapping;
  anisoTex.needsUpdate = true;

  return { faceTex, anisoTex, bumpTex };
}

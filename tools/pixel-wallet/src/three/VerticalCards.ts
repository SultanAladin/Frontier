import * as THREE from 'three';
import { drawPixelLogo } from './pixelLogo';

/**
 * Builds the luxury vertical credit cards on dark curved stone pedestal
 * from Reference Image 4 (82447deb057ecda6b5b463ef041a2a69.jpg)
 * Detailed with high-res vertical hairline brushing, EMV chip microcircuits,
 * contactless waves, cardholder details, and the cool minimal ergonomic Pixel Logo!
 */
export function createVerticalCardShowcase(): THREE.Group {
  const root = new THREE.Group();

  // 1. Dark Curved Stone Pedestal Base (from Image 4)
  const pedestalGeo = new THREE.CylinderGeometry(1.4, 1.8, 0.48, 64);
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext('2d')!;
  sctx.fillStyle = '#181a1f';
  sctx.fillRect(0, 0, 512, 512);
  // Mineral stipples
  sctx.fillStyle = '#22262e';
  for (let i = 0; i < 3000; i++) {
    sctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  const stoneTex = new THREE.CanvasTexture(stoneCanvas);
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.88,
    metalness: 0.15,
  });
  const pedestal = new THREE.Mesh(pedestalGeo, stoneMat);
  pedestal.position.y = -0.92;
  root.add(pedestal);

  // 2. Brushed 24K Gold Vertical Card (Front-Left)
  const goldCard = buildSingleDetailedVerticalCard({ isGold: true });
  goldCard.position.set(-0.38, 0.22, 0.18);
  goldCard.rotation.y = 0.08;
  root.add(goldCard);

  // 3. Matte Architectural Black Vertical Card (Back-Right)
  const blackCard = buildSingleDetailedVerticalCard({ isGold: false });
  blackCard.position.set(0.38, 0.22, -0.08);
  blackCard.rotation.y = -0.06;
  root.add(blackCard);

  return root;
}

function buildSingleDetailedVerticalCard(opts: { isGold: boolean }): THREE.Group {
  const group = new THREE.Group();
  const width = 1.12; // 54mm equivalent
  const height = 1.78; // 85.6mm equivalent
  const thickness = 0.024;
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

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -thickness / 2);

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: opts.isGold ? 0xd4af37 : 0x1e2026,
    metalness: opts.isGold ? 0.95 : 0.6,
    roughness: opts.isGold ? 0.24 : 0.4,
  });
  const body = new THREE.Mesh(geo, edgeMat);
  group.add(body);

  // High-Resolution Card Face Texture with Vertical Hairline Brushing & Pixel Logo
  const { faceTex, bumpTex, roughTex } = generateCardTextures(opts.isGold);

  const pGeo = new THREE.PlaneGeometry(width * 0.985, height * 0.985);
  const faceMat = new THREE.MeshPhysicalMaterial({
    map: faceTex,
    bumpMap: bumpTex,
    bumpScale: 0.015,
    roughnessMap: roughTex,
    metalness: opts.isGold ? 0.95 : 0.4,
    roughness: opts.isGold ? 0.28 : 0.65,
    clearcoat: opts.isGold ? 0.5 : 0.15,
    clearcoatRoughness: 0.12,
  });

  const frontFace = new THREE.Mesh(pGeo, faceMat);
  frontFace.position.z = thickness / 2 + 0.002;
  group.add(frontFace);

  const backFace = new THREE.Mesh(pGeo.clone(), faceMat);
  backFace.rotation.y = Math.PI;
  backFace.position.z = -thickness / 2 - 0.002;
  group.add(backFace);

  // Top-Center 3D EMV Chip with Contact Grid (Exact placement from Image 4!)
  const chipW = 0.24;
  const chipH = 0.19;
  const chipGeo = new THREE.PlaneGeometry(chipW, chipH);
  const chipCanvas = document.createElement('canvas');
  chipCanvas.width = 256;
  chipCanvas.height = 200;
  const cctx = chipCanvas.getContext('2d')!;

  // Gold EMV chip background with circuit cuts
  cctx.fillStyle = opts.isGold ? '#f5cf64' : '#d1d5db';
  cctx.fillRect(0, 0, 256, 200);
  cctx.strokeStyle = '#856414';
  cctx.lineWidth = 4;
  cctx.strokeRect(6, 6, 244, 188);

  // Internal smart card contact isolation channels
  cctx.beginPath();
  cctx.moveTo(128, 6); cctx.lineTo(128, 194);
  cctx.moveTo(6, 100); cctx.lineTo(128, 100);
  cctx.moveTo(128, 70); cctx.lineTo(250, 70);
  cctx.moveTo(128, 130); cctx.lineTo(250, 130);
  cctx.stroke();

  const chipTex = new THREE.CanvasTexture(chipCanvas);
  chipTex.needsUpdate = true;

  const chipMat = new THREE.MeshPhysicalMaterial({
    map: chipTex,
    metalness: 0.98,
    roughness: 0.2,
  });
  const chip = new THREE.Mesh(chipGeo, chipMat);
  chip.position.set(0, 0.48, thickness / 2 + 0.004);
  group.add(chip);

  return group;
}

function generateCardTextures(isGold: boolean) {
  const W = 1024;
  const H = 1628;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const bcanvas = document.createElement('canvas');
  bcanvas.width = W;
  bcanvas.height = H;
  const bctx = bcanvas.getContext('2d')!;

  const rcanvas = document.createElement('canvas');
  rcanvas.width = W;
  rcanvas.height = H;
  const rctx = rcanvas.getContext('2d')!;

  if (isGold) {
    // 24K Warm Gold Base with Vertical Hairline Brushing (Image 4)
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#f2ca52');
    grad.addColorStop(0.35, '#fad878');
    grad.addColorStop(0.7, '#e2b23a');
    grad.addColorStop(1, '#f7d264');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Fine vertical brushed hairline striations
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let x = 0; x < W; x += 3) {
      if (Math.random() > 0.4) {
        ctx.fillRect(x, 0, 1.2, H);
      }
    }
    ctx.fillStyle = 'rgba(120, 80, 10, 0.08)';
    for (let x = 0; x < W; x += 4) {
      if (Math.random() > 0.5) {
        ctx.fillRect(x, 0, 1.2, H);
      }
    }

    bctx.fillStyle = '#404040';
    bctx.fillRect(0, 0, W, H);

    rctx.fillStyle = '#555555';
    rctx.fillRect(0, 0, W, H);
  } else {
    // Matte Onyx Black with Subtle Satin Grain (Image 4)
    ctx.fillStyle = '#111317';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for (let x = 0; x < W; x += 3) {
      if (Math.random() > 0.4) {
        ctx.fillRect(x, 0, 1, H);
      }
    }

    bctx.fillStyle = '#1a1a1a';
    bctx.fillRect(0, 0, W, H);

    rctx.fillStyle = '#a0a0a0';
    rctx.fillRect(0, 0, W, H);
  }

  // Top-Left Chevron Emblem (from Image 4)
  const drawChevron = (x: number, y: number, sz: number, fillCol: string) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fillCol;
    ctx.beginPath();
    ctx.moveTo(0, sz * 0.7);
    ctx.lineTo(sz * 0.75, -sz * 0.6);
    ctx.lineTo(sz * 0.5, -sz * 0.6);
    ctx.lineTo(0, sz * 0.15);
    ctx.lineTo(-sz * 0.5, -sz * 0.6);
    ctx.lineTo(-sz * 0.75, -sz * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    bctx.save();
    bctx.translate(x, y);
    bctx.fillStyle = '#ffffff';
    bctx.beginPath();
    bctx.moveTo(0, sz * 0.7);
    bctx.lineTo(sz * 0.75, -sz * 0.6);
    bctx.lineTo(sz * 0.5, -sz * 0.6);
    bctx.lineTo(0, sz * 0.15);
    bctx.lineTo(-sz * 0.5, -sz * 0.6);
    bctx.lineTo(-sz * 0.75, -sz * 0.6);
    bctx.closePath();
    bctx.fill();
    bctx.restore();
  };

  const chevronCol = isGold ? '#684a08' : '#eab308';
  drawChevron(120, 130, 48, chevronCol);

  // Prominent Cool Minimal Ergonomic Pixel Logo in Center (Above chevron)
  drawPixelLogo(ctx, W / 2, H * 0.62, 140, {
    color: isGold ? '#4a3204' : '#e2e8f0',
    shadowColor: isGold ? 'rgba(255, 240, 180, 0.4)' : 'rgba(0, 0, 0, 0.8)',
    strokeColor: isGold ? '#fce28a' : '#94a3b8',
  });
  drawPixelLogo(bctx, W / 2, H * 0.62, 140, { isBump: true });

  // Bottom Center Chevron Logo (from Image 4)
  drawChevron(W / 2, H - 160, 72, chevronCol);

  // Bottom Left: "VISA" or "RESERVE" Wordmark (from Image 4)
  ctx.save();
  ctx.translate(120, H - 150);
  ctx.font = 'italic 900 48px Inter, sans-serif';
  ctx.fillStyle = isGold ? '#684a08' : '#e2e8f0';
  ctx.fillText('VISA', 0, 0);

  bctx.save();
  bctx.translate(120, H - 150);
  bctx.font = 'italic 900 48px Inter, sans-serif';
  bctx.fillStyle = '#ffffff';
  bctx.fillText('VISA', 0, 0);
  bctx.restore();
  ctx.restore();

  // Laser-Engraved Cardholder Info & Last 4 Digits
  ctx.fillStyle = isGold ? 'rgba(74, 50, 6, 0.75)' : 'rgba(255, 255, 255, 0.65)';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('••••  ••••  ••••  8421', W / 2, H * 0.78);
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText('PIXEL RESERVE · AURUM VERTICAL', W / 2, H * 0.82);

  // Contactless waves icon
  const drawContactless = (x: number, y: number) => {
    ctx.strokeStyle = isGold ? '#684a08' : '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    [18, 28, 38].forEach((r) => {
      ctx.beginPath();
      ctx.arc(x, y, r, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.stroke();
    });
  };
  drawContactless(W - 120, 130);

  const faceTex = new THREE.CanvasTexture(canvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.needsUpdate = true;

  const bumpTex = new THREE.CanvasTexture(bcanvas);
  bumpTex.needsUpdate = true;

  const roughTex = new THREE.CanvasTexture(rcanvas);
  roughTex.needsUpdate = true;

  return { faceTex, bumpTex, roughTex };
}

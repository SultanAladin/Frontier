import * as THREE from 'three';
import { drawPixelLogo } from './pixelLogo';

/**
 * Builds the Mirror Proof Coins:
 * 1. AzerGold 999.9 20g 2025 Proof Coin from Reference Image 8 (e8308d0328788c65f2fa1edf3a5c10be.jpg)
 * 2. Holographic Iridescent Proof Coin from Reference Image 5 (5127115f74fa18c6e2e237a191210acf.jpg)
 * Enhanced with the cool minimal ergonomic Pixel Logo!
 */
export function createProofCoinShowcase(variant: 'azergold' | 'holographic' = 'azergold'): THREE.Group {
  const group = new THREE.Group();
  const radius = 1.05;
  const thickness = 0.16;

  // 1. Reeded Edge Cylinder (Image 5 & 8)
  const cylGeo = new THREE.CylinderGeometry(radius, radius, thickness, 72, 1, true);
  const reedingCanvas = document.createElement('canvas');
  reedingCanvas.width = 512;
  reedingCanvas.height = 64;
  const rctx = reedingCanvas.getContext('2d')!;
  rctx.fillStyle = '#808080';
  rctx.fillRect(0, 0, 512, 64);
  rctx.fillStyle = '#ffffff';
  for (let x = 0; x < 512; x += 6) {
    rctx.fillRect(x, 0, 3, 64);
  }
  const reedingBump = new THREE.CanvasTexture(reedingCanvas);
  reedingBump.wrapS = THREE.RepeatWrapping;
  reedingBump.repeat.set(16, 1);
  reedingBump.needsUpdate = true;

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5c542,
    metalness: 0.98,
    roughness: 0.22,
    bumpMap: reedingBump,
    bumpScale: 0.024,
  });
  group.add(new THREE.Mesh(cylGeo, edgeMat));

  // 2. Stepped Bevel Torus Rims
  const torusGeo = new THREE.TorusGeometry(radius - 0.02, 0.024, 12, 72);
  const rimMat = new THREE.MeshPhysicalMaterial({
    color: 0xffdf78,
    metalness: 0.98,
    roughness: 0.08,
  });
  const tTop = new THREE.Mesh(torusGeo, rimMat);
  tTop.rotation.x = Math.PI / 2;
  tTop.position.y = thickness / 2;
  group.add(tTop);

  const tBot = tTop.clone();
  tBot.position.y = -thickness / 2;
  group.add(tBot);

  // 3. Face Discs
  const discGeo = new THREE.CircleGeometry(radius - 0.01, 72);

  if (variant === 'azergold') {
    // AzerGold 999.9 Proof Canvas (from Image 8)
    const { faceTex, bumpTex } = generateAzerGoldTextures();
    const faceMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3cc56,
      map: faceTex,
      bumpMap: bumpTex,
      bumpScale: 0.03,
      metalness: 0.98,
      roughness: 0.12, // Deep mirror field!
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });

    const top = new THREE.Mesh(discGeo, faceMat);
    top.rotation.x = -Math.PI / 2;
    top.position.y = thickness / 2 + 0.001;
    group.add(top);

    const bot = new THREE.Mesh(discGeo.clone(), faceMat);
    bot.rotation.x = Math.PI / 2;
    bot.position.y = -thickness / 2 - 0.001;
    group.add(bot);
  } else {
    // Holographic Rainbow Proof (from Image 5)
    const holoTex = generateHolographicTexture();
    const faceMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: holoTex,
      metalness: 0.94,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      iridescence: 1.0,
      iridescenceIOR: 1.48,
      iridescenceThicknessRange: [200, 780],
    });

    const top = new THREE.Mesh(discGeo, faceMat);
    top.rotation.x = -Math.PI / 2;
    top.position.y = thickness / 2 + 0.001;
    group.add(top);

    const bot = new THREE.Mesh(discGeo.clone(), faceMat);
    bot.rotation.x = Math.PI / 2;
    bot.position.y = -thickness / 2 - 0.001;
    group.add(bot);
  }

  return group;
}

function generateAzerGoldTextures() {
  const S = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;

  const bcanvas = document.createElement('canvas');
  bcanvas.width = S;
  bcanvas.height = S;
  const bctx = bcanvas.getContext('2d')!;

  const cx = S / 2;
  const cy = S / 2;

  // Mirror gold field
  ctx.fillStyle = '#d4a82b';
  ctx.fillRect(0, 0, S, S);
  bctx.fillStyle = '#1a1a1a';
  bctx.fillRect(0, 0, S, S);

  // Stepped concentric inset ring (from Image 8)
  ctx.strokeStyle = '#f8de84';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 110, 0, Math.PI * 2);
  ctx.stroke();

  bctx.strokeStyle = '#ffffff';
  bctx.lineWidth = 14;
  bctx.beginPath();
  bctx.arc(cx, cy, cx - 110, 0, Math.PI * 2);
  bctx.stroke();

  // Top Arc Inscription: "AZERBAIJAN FINE GOLD 999.9" (Image 8)
  ctx.save();
  ctx.translate(cx, cy);
  bctx.save();
  bctx.translate(cx, cy);

  ctx.font = '800 38px Inter, sans-serif';
  ctx.fillStyle = '#fae492';
  ctx.textAlign = 'center';

  bctx.font = '800 38px Inter, sans-serif';
  bctx.fillStyle = '#ffffff';
  bctx.textAlign = 'center';

  const str = 'AZERBAIJAN FINE GOLD 999.9';
  const arcR = cx - 62;
  const angleSpan = 1.6;
  const step = angleSpan / str.length;
  const startA = -Math.PI / 2 - angleSpan / 2;

  for (let i = 0; i < str.length; i++) {
    const a = startA + i * step;
    ctx.save();
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(str[i], 0, -arcR);
    ctx.restore();

    bctx.save();
    bctx.rotate(a + Math.PI / 2);
    bctx.fillText(str[i], 0, -arcR);
    bctx.restore();
  }

  // Central Frosted Geometric Logo + Cool Minimal Pixel Logo (from Image 8 & user prompt!)
  drawPixelLogo(ctx, 0, -85, 110, { color: '#fae492', shadowColor: 'rgba(28, 20, 4, 0.7)' });
  drawPixelLogo(bctx, 0, -85, 110, { isBump: true });

  // Brand and Denominations (Image 8)
  ctx.font = '800 52px Inter, sans-serif';
  ctx.fillText('AzerGold', 0, 15);
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText('№ AG0001', 0, 56);
  ctx.font = '800 62px Inter, sans-serif';
  ctx.fillText('20g', 0, 130);

  bctx.font = '800 52px Inter, sans-serif';
  bctx.fillText('AzerGold', 0, 15);
  bctx.font = '600 24px Inter, sans-serif';
  bctx.fillText('№ AG0001', 0, 56);
  bctx.font = '800 62px Inter, sans-serif';
  bctx.fillText('20g', 0, 130);

  // Year at bottom: 2025
  ctx.font = '800 48px Inter, sans-serif';
  ctx.fillText('2025', 0, arcR - 20);
  bctx.font = '800 48px Inter, sans-serif';
  bctx.fillText('2025', 0, arcR - 20);

  ctx.restore();
  bctx.restore();

  const faceTex = new THREE.CanvasTexture(canvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.needsUpdate = true;

  const bumpTex = new THREE.CanvasTexture(bcanvas);
  bumpTex.needsUpdate = true;

  return { faceTex, bumpTex };
}

function generateHolographicTexture(): THREE.Texture {
  const S = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;

  const cx = S / 2;
  const cy = S / 2;

  // Spectral rainbow thin-film gradient (Image 5)
  const rainbow = ctx.createConicGradient(0.2, cx, cy);
  rainbow.addColorStop(0.0, '#e879f9');
  rainbow.addColorStop(0.2, '#38bdf8');
  rainbow.addColorStop(0.4, '#4ade80');
  rainbow.addColorStop(0.6, '#fde047');
  rainbow.addColorStop(0.8, '#fb923c');
  rainbow.addColorStop(1.0, '#e879f9');

  ctx.fillStyle = rainbow;
  ctx.fillRect(0, 0, S, S);

  // Center gold emblem & typography ("PORTO Cartier Bank", Image 5)
  ctx.strokeStyle = '#f3cf68';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 80, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fce28a';
  ctx.textAlign = 'center';
  ctx.font = '800 46px Inter, sans-serif';
  ctx.fillText('P O R T O', cx, 140);

  // Prominent Cool Ergonomic Pixel Logo in Center of Rainbow Ring!
  drawPixelLogo(ctx, cx, cy - 10, 160, { color: '#fce28a', shadowColor: 'rgba(0, 0, 0, 0.4)' });

  ctx.font = 'italic 700 58px "Playfair Display", serif';
  ctx.fillText('Cartier', cx, cy + 175);
  ctx.font = '700 32px Inter, sans-serif';
  ctx.fillText('B A N K', cx, cy + 225);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

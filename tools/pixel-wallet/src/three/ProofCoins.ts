import * as THREE from 'three';

/**
 * Builds the Mirror Proof Coins:
 * 1. AzerGold 999.9 20g 2025 Proof Coin from Reference Image 8 (e8308d0328788c65f2fa1edf3a5c10be.jpg)
 * 2. Holographic Iridescent Proof Coin from Reference Image 5 (5127115f74fa18c6e2e237a191210acf.jpg)
 */
export function createProofCoinShowcase(variant: 'azergold' | 'holographic' = 'azergold'): THREE.Group {
  const group = new THREE.Group();
  const radius = 1.0;
  const thickness = 0.16;

  // 1. Reeded Edge Cylinder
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
  reedingBump.repeat.set(12, 1);

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5c542,
    metalness: 0.98,
    roughness: 0.22,
    bumpMap: reedingBump,
    bumpScale: 0.02,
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
    // AzerGold 999.9 Proof Canvas (from Image 8!)
    const { faceTex, bumpTex } = generateAzerGoldTextures();
    const faceMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3cc56,
      map: faceTex,
      bumpMap: bumpTex,
      bumpScale: 0.025,
      metalness: 0.98,
      roughness: 0.12, // Deep mirror field!
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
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
    // Holographic Rainbow Proof (from Image 5!)
    const holoTex = generateHolographicTexture();
    const faceMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: holoTex,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      iridescence: 1.0,
      iridescenceIOR: 1.45,
      iridescenceThicknessRange: [200, 750],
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
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, S, S);

  // Stepped concentric inset ring (from Image 8!)
  ctx.strokeStyle = '#f8de84';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 110, 0, Math.PI * 2);
  ctx.stroke();

  bctx.strokeStyle = '#ffffff';
  bctx.lineWidth = 12;
  bctx.beginPath();
  bctx.arc(cx, cy, cx - 110, 0, Math.PI * 2);
  bctx.stroke();

  // Top Arc Inscription: "AZERBAIJAN FINE GOLD 999.9"
  ctx.save();
  ctx.translate(cx, cy);
  bctx.save();
  bctx.translate(cx, cy);

  ctx.font = '700 38px Inter, sans-serif';
  ctx.fillStyle = '#fae492';
  ctx.textAlign = 'center';

  bctx.font = '700 38px Inter, sans-serif';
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

  // Central Frosted Geometric Logo (from Image 8!)
  ctx.fillStyle = '#fae492';
  bctx.fillStyle = '#ffffff';

  // Stylized chevron blocks
  ctx.fillRect(-65, -90, 48, 48);
  ctx.fillRect(15, -90, 48, 48);
  ctx.fillRect(-25, -130, 48, 48);

  bctx.fillRect(-65, -90, 48, 48);
  bctx.fillRect(15, -90, 48, 48);
  bctx.fillRect(-25, -130, 48, 48);

  // Brand and Denominations (from Image 8!)
  ctx.font = '800 52px Inter, sans-serif';
  ctx.fillText('AzerGold', 0, 10);
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText('№ AG0001', 0, 52);
  ctx.font = '800 62px Inter, sans-serif';
  ctx.fillText('20g', 0, 128);

  bctx.font = '800 52px Inter, sans-serif';
  bctx.fillText('AzerGold', 0, 10);
  bctx.font = '600 24px Inter, sans-serif';
  bctx.fillText('№ AG0001', 0, 52);
  bctx.font = '800 62px Inter, sans-serif';
  bctx.fillText('20g', 0, 128);

  // Year at bottom: 2025
  ctx.font = '800 48px Inter, sans-serif';
  ctx.fillText('2025', 0, arcR - 20);
  bctx.font = '800 48px Inter, sans-serif';
  bctx.fillText('2025', 0, arcR - 20);

  ctx.restore();
  bctx.restore();

  const faceTex = new THREE.CanvasTexture(canvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  const bumpTex = new THREE.CanvasTexture(bcanvas);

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

  // Spectral rainbow thin-film gradient (from Image 5!)
  const rainbow = ctx.createConicGradient(0.2, cx, cy);
  rainbow.addColorStop(0.0, '#e879f9');
  rainbow.addColorStop(0.2, '#38bdf8');
  rainbow.addColorStop(0.4, '#4ade80');
  rainbow.addColorStop(0.6, '#fde047');
  rainbow.addColorStop(0.8, '#fb923c');
  rainbow.addColorStop(1.0, '#e879f9');

  ctx.fillStyle = rainbow;
  ctx.fillRect(0, 0, S, S);

  // Center gold emblem & typography ("PORTO Cartier Bank")
  ctx.strokeStyle = '#f3cf68';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 80, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fce28a';
  ctx.textAlign = 'center';
  ctx.font = '800 46px Inter, sans-serif';
  ctx.fillText('P O R T O', cx, 140);

  // Stylized hexagonal faceted 'C' logo in center
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.arc(cx, cy - 20, 120, -Math.PI * 0.75, Math.PI * 0.75);
  ctx.stroke();

  ctx.font = 'italic 700 58px "Playfair Display", serif';
  ctx.fillText('Cartier', cx, cy + 170);
  ctx.font = '700 32px Inter, sans-serif';
  ctx.fillText('B A N K', cx, cy + 220);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

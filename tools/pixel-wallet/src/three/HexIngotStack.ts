import * as THREE from 'three';
import { drawPixelLogo } from './pixelLogo';

/**
 * Builds the stacked elongated chamfered hexagonal sci-fi credit ingots
 * from Reference Image 2 (70aec7cae632591432759410d0515cf1.jpg)
 * Detailed with hairline brushing, "NU17K" insignia, the stylized geometric pillar logo,
 * and the cool minimal ergonomic Pixel Logo!
 */
export function createHexIngotStack(): THREE.Group {
  const root = new THREE.Group();

  const metals = [
    { name: 'Copper', color: 0xc97c63, rough: 0.28, metal: 0.98, posX: -1.45 },
    { name: 'Titanium', color: 0xc8ced6, rough: 0.24, metal: 0.98, posX: 0 },
    { name: 'Gold', color: 0xd9b563, rough: 0.22, metal: 0.98, posX: 1.45 },
  ];

  metals.forEach((m) => {
    const stackGroup = new THREE.Group();
    stackGroup.position.x = m.posX;

    // Stack of 8 ingots per pile (Image 2 style)
    const count = 8;
    for (let layer = 0; layer < count; layer++) {
      const isTop = layer === count - 1;
      const ingot = createSingleHexIngot(m.color, m.rough, m.metal, isTop, m.name);
      ingot.position.y = layer * 0.082;
      ingot.rotation.y = (Math.random() - 0.5) * 0.035;
      ingot.position.x += (Math.random() - 0.5) * 0.015;
      ingot.position.z += (Math.random() - 0.5) * 0.015;
      stackGroup.add(ingot);
    }

    root.add(stackGroup);
  });

  return root;
}

function createSingleHexIngot(
  colorHex: number,
  roughness: number,
  metalness: number,
  withEngraving: boolean,
  metalName: string
): THREE.Group {
  const group = new THREE.Group();
  const width = 0.98;
  const height = 1.62;
  const thickness = 0.08;

  // Build elongated hexagon shape
  const shape = new THREE.Shape();
  const w2 = width / 2;
  const h2 = height / 2;
  const chamfer = 0.28;

  shape.moveTo(-w2 + chamfer, -h2);
  shape.lineTo(w2 - chamfer, -h2);
  shape.lineTo(w2, -h2 + chamfer);
  shape.lineTo(w2, h2 - chamfer);
  shape.lineTo(w2 - chamfer, h2);
  shape.lineTo(-w2 + chamfer, h2);
  shape.lineTo(-w2, h2 - chamfer);
  shape.lineTo(-w2, -h2 + chamfer);
  shape.closePath();

  const bev = 0.016;
  const extrudeDepth = thickness - bev * 2;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, extrudeDepth),
    bevelEnabled: true,
    bevelThickness: bev,
    bevelSize: bev,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -extrudeDepth / 2);
  geo.computeVertexNormals();

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    metalness,
    roughness,
    clearcoat: 0.35,
    clearcoatRoughness: 0.12,
  });

  const body = new THREE.Mesh(geo, edgeMat);
  body.rotation.x = -Math.PI / 2;
  group.add(body);

  if (withEngraving) {
    // Generate engraved top face matching Image 2 ("NU17K", pillar logo, border lines) + Pixel Logo
    const topCanvas = document.createElement('canvas');
    topCanvas.width = 512;
    topCanvas.height = 1024;
    const ctx = topCanvas.getContext('2d')!;

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 512;
    bumpCanvas.height = 1024;
    const bctx = bumpCanvas.getContext('2d')!;

    // Base color matching metal
    const colStr = `#${colorHex.toString(16).padStart(6, '0')}`;
    ctx.fillStyle = colStr;
    ctx.fillRect(0, 0, 512, 1024);
    bctx.fillStyle = '#282828';
    bctx.fillRect(0, 0, 512, 1024);

    // Fine brushed horizontal hairline striations
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let y = 0; y < 1024; y += 4) {
      if (Math.random() > 0.4) {
        ctx.fillRect(0, y, 512, 1.2);
      }
    }

    // Inset border bevel
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 14;
    ctx.strokeRect(32, 32, 448, 960);
    bctx.strokeStyle = '#ffffff';
    bctx.lineWidth = 14;
    bctx.strokeRect(32, 32, 448, 960);

    // Header stamp: "NU17K" (Image 2)
    ctx.font = '900 48px Inter, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText('NU17K', 256, 110);

    bctx.font = '900 48px Inter, sans-serif';
    bctx.fillStyle = '#ffffff';
    bctx.textAlign = 'center';
    bctx.fillText('NU17K', 256, 110);

    // Cool Minimal Ergonomic Pixel Logo in Center
    drawPixelLogo(ctx, 256, 230, 80, { color: '#ffffff', shadowColor: 'rgba(0, 0, 0, 0.5)' });
    drawPixelLogo(bctx, 256, 230, 80, { isBump: true });

    // Stylized Architectural Pillar Logo (from Image 2)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    bctx.strokeStyle = '#ffffff';
    bctx.lineWidth = 18;
    bctx.lineCap = 'round';

    [180, 256, 332].forEach((px, idx) => {
      const topY = 360 + idx * 50;
      ctx.beginPath();
      ctx.moveTo(px, 740);
      ctx.lineTo(px, topY);
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(px, 740);
      bctx.lineTo(px, topY);
      bctx.stroke();
    });

    // Ring loop around bottom
    ctx.beginPath();
    ctx.arc(256, 750, 64, 0, Math.PI * 2);
    ctx.stroke();
    bctx.beginPath();
    bctx.arc(256, 750, 64, 0, Math.PI * 2);
    bctx.stroke();

    // Side alphanumeric stamp: "ONE" (Image 2)
    ctx.font = '800 34px monospace';
    ctx.fillText('O N E', 256, 880);
    bctx.font = '800 34px monospace';
    bctx.fillText('O N E', 256, 880);

    const faceTex = new THREE.CanvasTexture(topCanvas);
    faceTex.colorSpace = THREE.SRGBColorSpace;
    faceTex.needsUpdate = true;

    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.needsUpdate = true;

    const pGeo = new THREE.PlaneGeometry(width * 0.94, height * 0.94);
    const topMat = new THREE.MeshPhysicalMaterial({
      color: colorHex,
      metalness,
      roughness,
      map: faceTex,
      bumpMap: bumpTex,
      bumpScale: 0.024,
      clearcoat: 0.3,
      clearcoatRoughness: 0.12,
    });

    const topMesh = new THREE.Mesh(pGeo, topMat);
    topMesh.rotation.x = -Math.PI / 2;
    topMesh.position.y = thickness / 2 + 0.002;
    group.add(topMesh);
  }

  return group;
}

import * as THREE from 'three';

/**
 * Builds the Revolut-style brushed metal cards with conical radial anisotropic grain
 * from Reference Image 7 (b55e0743309c19de781a2ee0b7f43a70.jpg)
 * Colors: Titanium Silver, Solar Gold, Rose Specie.
 * Displayed on architectural concrete steps!
 */
export function createConicalMetalCardShowcase(): THREE.Group {
  const root = new THREE.Group();

  // 1. Concrete Architectural Steps (from Image 7!)
  const stepMat = new THREE.MeshStandardMaterial({
    color: 0xe2ddd8,
    roughness: 0.9,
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
    { color: 0xd6dade, posY: 0.58, posZ: -1.2, name: 'Titanium' },
    { color: 0xe2be58, posY: 0.12, posZ: -0.5, name: 'Solar Gold' },
    { color: 0xd49b88, posY: -0.32, posZ: 0.2, name: 'Rose Specie' },
  ];

  cards.forEach((c) => {
    const cardMesh = buildSingleConicalCard(c.color, c.name);
    cardMesh.position.set(0, c.posY, c.posZ);
    cardMesh.rotation.x = -0.18; // Lean gently against step
    root.add(cardMesh);
  });

  return root;
}

function buildSingleConicalCard(colorHex: number, label: string): THREE.Group {
  const group = new THREE.Group();
  const width = 1.78;
  const height = 1.12;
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
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);

  // Conical radial anisotropic canvas texture (creates the bow-tie reflection in Image 7!)
  const anisoTex = generateConicalBrushingMap();

  const cardMat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    metalness: 0.98,
    roughness: 0.25,
    roughnessMap: anisoTex,
    clearcoat: 0.35,
    clearcoatRoughness: 0.1,
  });

  const body = new THREE.Mesh(geo, cardMat);
  group.add(body);

  // Left-Center EMV Chip (from Image 7!)
  const chipGeo = new THREE.PlaneGeometry(0.22, 0.18);
  const chipMat = new THREE.MeshPhysicalMaterial({
    color: 0xf3cf68,
    metalness: 0.95,
    roughness: 0.2,
  });
  const chip = new THREE.Mesh(chipGeo, chipMat);
  chip.position.set(-w2 + 0.36, 0.12, thickness / 2 + 0.002);
  group.add(chip);

  // Minimal Overlapping Circles Badge at Bottom Right (from Image 7!)
  const c1Geo = new THREE.CircleGeometry(0.09, 32);
  const cMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
  const c1 = new THREE.Mesh(c1Geo, cMat1);
  c1.position.set(w2 - 0.34, -h2 + 0.22, thickness / 2 + 0.002);
  group.add(c1);

  const c2 = new THREE.Mesh(c1Geo, cMat1);
  c2.position.set(w2 - 0.22, -h2 + 0.22, thickness / 2 + 0.003);
  group.add(c2);

  return group;
}

function generateConicalBrushingMap(): THREE.Texture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;

  const cx = S / 2;
  const cy = S / 2;

  // Radial brushed grain emanating from center
  const conic = ctx.createConicGradient(0, cx, cy);
  conic.addColorStop(0.0, '#ffffff');
  conic.addColorStop(0.25, '#404040');
  conic.addColorStop(0.5, '#ffffff');
  conic.addColorStop(0.75, '#404040');
  conic.addColorStop(1.0, '#ffffff');

  ctx.fillStyle = conic;
  ctx.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

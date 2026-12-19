import * as THREE from 'three';

/**
 * Builds the luxury vertical credit cards on dark stone pedestal
 * from Reference Image 4 (82447deb057ecda6b5b463ef041a2a69.jpg)
 * Card 1: Warm brushed 24K gold with top-center EMV chip and minimal chevron logo.
 * Card 2: Deep matte black with EMV chip and chevron logo.
 * Displayed on an architectural dark curved stone pedestal!
 */
export function createVerticalCardShowcase(): THREE.Group {
  const root = new THREE.Group();

  // 1. Dark Curved Stone Pedestal Base (from Image 4!)
  const pedestalGeo = new THREE.CylinderGeometry(1.4, 1.8, 0.45, 48);
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x181a1f,
    roughness: 0.82,
    metalness: 0.1,
  });
  const pedestal = new THREE.Mesh(pedestalGeo, stoneMat);
  pedestal.position.y = -0.92;
  root.add(pedestal);

  // 2. Gold Vertical Card (Front-Left)
  const goldCard = buildSingleVerticalCard({
    color: 0xd4af37,
    isGold: true,
  });
  goldCard.position.set(-0.38, 0.22, 0.18);
  goldCard.rotation.y = 0.08;
  root.add(goldCard);

  // 3. Matte Black Vertical Card (Back-Right)
  const blackCard = buildSingleVerticalCard({
    color: 0x111317,
    isGold: false,
  });
  blackCard.position.set(0.38, 0.22, -0.08);
  blackCard.rotation.y = -0.06;
  root.add(blackCard);

  return root;
}

function buildSingleVerticalCard(opts: { color: number; isGold: boolean }): THREE.Group {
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
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);

  const cardMat = new THREE.MeshPhysicalMaterial({
    color: opts.color,
    metalness: opts.isGold ? 0.94 : 0.25,
    roughness: opts.isGold ? 0.28 : 0.72,
    clearcoat: opts.isGold ? 0.4 : 0.1,
  });
  const body = new THREE.Mesh(geo, cardMat);
  group.add(body);

  // Top-Center Gold EMV Chip (Exact placement from Image 4!)
  const chipW = 0.22;
  const chipH = 0.18;
  const chipGeo = new THREE.PlaneGeometry(chipW, chipH);
  const chipMat = new THREE.MeshPhysicalMaterial({
    color: 0xf3cf68,
    metalness: 0.96,
    roughness: 0.22,
  });
  const chip = new THREE.Mesh(chipGeo, chipMat);
  chip.position.set(0, 0.48, thickness / 2 + 0.002);
  group.add(chip);

  // Chip contact grid lines
  const gridMat = new THREE.LineBasicMaterial({ color: 0x9a7b28 });
  const gridPts = [
    new THREE.Vector3(-chipW / 2, 0, 0.001),
    new THREE.Vector3(chipW / 2, 0, 0.001),
    new THREE.Vector3(0, -chipH / 2, 0.001),
    new THREE.Vector3(0, chipH / 2, 0.001),
  ];
  const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPts);
  const grid = new THREE.LineSegments(gridGeo, gridMat);
  chip.add(grid);

  // Minimal Chevron Logo at Bottom Center (Exact Image 4 style!)
  const chevronShape = new THREE.Shape();
  chevronShape.moveTo(0, 0.06);
  chevronShape.lineTo(0.065, -0.05);
  chevronShape.lineTo(0.045, -0.05);
  chevronShape.lineTo(0, 0.015);
  chevronShape.lineTo(-0.045, -0.05);
  chevronShape.lineTo(-0.065, -0.05);
  chevronShape.closePath();

  const chevronGeo = new THREE.ShapeGeometry(chevronShape);
  const chevronMat = new THREE.MeshPhysicalMaterial({
    color: opts.isGold ? 0x6e4e08 : 0xe5a932,
    metalness: 0.9,
    roughness: 0.2,
  });
  const chevron = new THREE.Mesh(chevronGeo, chevronMat);
  chevron.position.set(0, -0.58, thickness / 2 + 0.002);
  group.add(chevron);

  // Top-Left corner small chevron
  const topChevron = chevron.clone();
  topChevron.scale.set(0.65, 0.65, 0.65);
  topChevron.position.set(-w2 + 0.12, h2 - 0.14, thickness / 2 + 0.002);
  group.add(topChevron);

  return group;
}

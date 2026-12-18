import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildBar, buildCar, buildCard, buildCoinStack, buildFloor, buildGem, buildPedestal } from './objects';
import { getGem, getMint } from '../data/economy';

export type StageKind = 'hero' | 'vault' | 'card' | 'car';

export type StageProps = {
  kind: StageKind;
  className?: string;
  vault?: { pxd: number; gems: Record<string, number>; mints: Record<string, number> };
  card?: { from: string; to: string; ink: string; name: string; kind: string; last4: string; balance: string };
  paint?: string;
  accent?: string;
  /** bump to flip the card */
  flip?: number;
  label?: string;
};

type SceneContent = {
  group: THREE.Group;
  update: (t: number, dt: number, pointer: { x: number; y: number }, drag: { y: number; x: number }) => void;
};

const GEM_ORDER = ['amber', 'amethyst', 'jade', 'opal', 'topaz', 'sapphire', 'ruby', 'emerald', 'diamond'];

function makeHero(): SceneContent {
  const group = new THREE.Group();

  const coinStack = buildCoinStack(1, 1.35);
  coinStack.position.set(0, -0.1, 0);
  group.add(coinStack);

  const floaters: THREE.Object3D[] = [];
  GEM_ORDER.slice(0, 4).forEach((id, i) => {
    const gem = getGem(id);
    const g = buildGem(gem.color, gem.glow, 0.34);
    const a = (i / 4) * Math.PI * 2;
    g.position.set(Math.cos(a) * 2.6, 0.5 + (i % 2) * 0.7, Math.sin(a) * 2.6);
    group.add(g);
    floaters.push(g);
  });

  const gold = buildBar({ color: '#F2C14E', hallmark: 'GLD' });
  gold.position.set(-2.9, -0.7, -0.6);
  gold.rotation.set(0.2, 0.5, -0.15);
  group.add(gold);

  const silver = buildBar({ color: '#D8DEE9', hallmark: 'SLV' });
  silver.position.set(2.9, -0.75, -0.4);
  silver.rotation.set(-0.15, -0.6, 0.12);
  group.add(silver);

  // drifting motes
  const count = 90;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = Math.random() * 5 - 1.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xE9B949,
    size: 0.045,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(pGeo, pMat);
  group.add(points);

  group.add(buildFloor());
  group.add(buildPedestal());

  return {
    group,
    update: (t, dt, pointer, drag) => {
      coinStack.rotation.z = Math.sin(t * 0.5) * 0.06;
      coinStack.position.y = -0.1 + Math.sin(t * 0.9) * 0.07;
      floaters.forEach((f, i) => {
        f.rotation.y += dt * (0.6 + i * 0.12);
        f.position.y += Math.sin(t * 1.1 + i * 1.7) * dt * 0.25;
      });
      gold.rotation.y += dt * 0.25;
      silver.rotation.y -= dt * 0.22;
      points.rotation.y = t * 0.02;
      group.rotation.y = drag.y + pointer.x * 0.18;
      group.rotation.x = THREE.MathUtils.clamp(drag.x + pointer.y * 0.08, -0.35, 0.35);
    },
  };
}

function makeVault(vault: { pxd: number; gems: Record<string, number>; mints: Record<string, number> }): SceneContent {
  const group = new THREE.Group();
  const spinners: THREE.Object3D[] = [];

  // coin stacks — one stack per 250 PXD, capped for readability
  const coinStacks = Math.max(1, Math.min(7, Math.ceil(vault.pxd / 250)));
  for (let i = 0; i < coinStacks; i++) {
    const s = buildCoinStack(4, 0.55);
    s.position.set(-2.4 + i * 0.62, -0.6, 0.9 + (i % 2) * 0.24);
    s.rotation.z = (Math.random() - 0.5) * 0.1;
    group.add(s);
    spinners.push(s);
  }

  // mint bars — bronze, silver, gold
  const mintIds = ['bronze', 'silver', 'gold'] as const;
  mintIds.forEach((id, i) => {
    const held = vault.mints[id] ?? 0;
    if (held <= 0) return;
    const mint = getMint(id);
    const rows = Math.min(5, held);
    for (let r = 0; r < rows; r++) {
      const bar = buildBar({ color: mint.color, hallmark: mint.short, w: 1.35, h: 0.24, d: 0.8 });
      bar.position.set(-1.5 + i * 1.6, -0.75 + r * 0.26, -1.4);
      bar.rotation.y = 0.35 - i * 0.1;
      group.add(bar);
      spinners.push(bar);
    }
  });

  // gemstone row
  const heldGems = GEM_ORDER.filter((id) => (vault.gems[id] ?? 0) > 0);
  heldGems.forEach((id, i) => {
    const gem = getGem(id);
    const n = Math.min(4, vault.gems[id] ?? 0);
    for (let k = 0; k < n; k++) {
      const g = buildGem(gem.color, gem.glow, 0.26);
      g.position.set(-2.2 + i * 0.9 + k * 0.24, -0.45 + (k % 2) * 0.42, 2.1);
      group.add(g);
      spinners.push(g);
    }
  });

  group.add(buildFloor());
  group.add(buildPedestal('#12151C'));

  return {
    group,
    update: (t, dt, pointer, drag) => {
      spinners.forEach((s, i) => {
        s.rotation.y += dt * (0.15 + (i % 3) * 0.05);
      });
      group.position.y = Math.sin(t * 0.6) * 0.05;
      group.rotation.y = drag.y + t * 0.12 + pointer.x * 0.2;
      group.rotation.x = THREE.MathUtils.clamp(drag.x + pointer.y * 0.1, -0.4, 0.3);
    },
  };
}

function makeCard(card: NonNullable<StageProps['card']>): SceneContent {
  const group = new THREE.Group();
  const holder = new THREE.Group();
  const mesh = buildCard(card);
  holder.add(mesh);
  holder.rotation.x = -0.12;
  group.add(holder);
  group.add(buildFloor());

  return {
    group,
    update: (t, _dt, pointer, drag) => {
      holder.rotation.y = THREE.MathUtils.damp(holder.rotation.y, drag.y + pointer.x * 0.55, 6, 0.016);
      holder.rotation.x = THREE.MathUtils.damp(holder.rotation.x, -0.12 + drag.x + pointer.y * 0.3, 6, 0.016);
      holder.position.y = Math.sin(t * 1.1) * 0.08;
      mesh.position.y = 0;
    },
  };
}

function makeCar(paint: string, accent: string): SceneContent {
  const group = new THREE.Group();
  const car = buildCar(paint, accent);
  const turntable = new THREE.Group();
  turntable.add(car);
  group.add(turntable);
  group.add(buildFloor());

  return {
    group,
    update: (t, dt, pointer, drag) => {
      turntable.rotation.y = drag.y + t * 0.35 + pointer.x * 0.4;
      turntable.position.y = Math.sin(t * 1.4) * 0.04;
      group.rotation.x = THREE.MathUtils.clamp(drag.x * 0.6 + pointer.y * 0.06, -0.2, 0.25);
      void dt;
    },
  };
}

function disposeScene(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = (mesh as THREE.Mesh).material;
    if (Array.isArray(mat)) mat.forEach((m) => disposeMaterial(m));
    else if (mat) disposeMaterial(mat);
  });
}

function disposeMaterial(m: THREE.Material) {
  const anyM = m as THREE.MeshStandardMaterial;
  anyM.map?.dispose();
  anyM.normalMap?.dispose();
  anyM.roughnessMap?.dispose();
  anyM.metalnessMap?.dispose();
  anyM.emissiveMap?.dispose();
  m.dispose();
}

export function Stage(props: StageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const p = propsRef.current;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth || 480, host.clientHeight || 360);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(36, (host.clientWidth || 480) / (host.clientHeight || 360), 0.1, 100);
    const camPos = p.kind === 'card' ? new THREE.Vector3(0, 0.4, 6.4) : p.kind === 'car' ? new THREE.Vector3(0, 1.5, 8.2) : new THREE.Vector3(0, 1.7, 8.6);
    camera.position.copy(camPos);
    camera.lookAt(0, p.kind === 'car' ? 0 : 0.1, 0);

    scene.add(new THREE.HemisphereLight(0x9FB6FF, 0x0A0C10, 0.7));
    const key = new THREE.DirectionalLight(0xFFF3DC, 2.4);
    key.position.set(4, 6, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x8FB4FF, 0.8);
    fill.position.set(-5, 2.5, -3);
    scene.add(fill);
    const rim = new THREE.PointLight(0xE9B949, 18, 30);
    rim.position.set(0, 2.5, -5);
    scene.add(rim);

    let content: SceneContent;
    if (p.kind === 'hero') content = makeHero();
    else if (p.kind === 'vault') content = makeVault(p.vault ?? { pxd: 0, gems: {}, mints: {} });
    else if (p.kind === 'card' && p.card) content = makeCard(p.card);
    else if (p.kind === 'car') content = makeCar(p.paint ?? '#DDE3EA', p.accent ?? '#F2C14E');
    else content = makeHero();
    scene.add(content.group);

    // pointer / drag
    const pointer = { x: 0, y: 0 };
    const drag = { y: 0, x: 0 };
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let spin = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      drag.y += dx * 0.008;
      drag.x = THREE.MathUtils.clamp(drag.x + dy * 0.005, -0.5, 0.5);
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = () => {
      dragging = false;
      pointer.x = 0;
      pointer.y = 0;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    // double-click flips the card
    const onDbl = () => {
      if (propsRef.current.kind === 'card') spin += Math.PI;
    };
    renderer.domElement.addEventListener('dblclick', onDbl);

    const ro = new ResizeObserver(() => {
      const w = host.clientWidth || 480;
      const h = host.clientHeight || 360;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(host);

    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const t = now / 1000;
      // idle auto-spin blended into drag
      if (!dragging) drag.y += dt * (propsRef.current.kind === 'card' ? 0 : 0.18);
      if (propsRef.current.kind === 'card') {
        // ease toward flip target
        drag.y += (spin - drag.y) * Math.min(1, dt * 6);
      }
      content.update(t, dt, pointer, drag);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('dblclick', onDbl);
      scene.remove(content.group);
      disposeScene(content.group);
      pmrem.dispose();
      scene.environment?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [props.kind, props.flip, props.paint, props.accent, JSON.stringify(props.vault), JSON.stringify(props.card)]);

  return <div ref={hostRef} className={`stage ${props.className ?? ''}`} aria-label={props.label ?? '3D view'} />;
}

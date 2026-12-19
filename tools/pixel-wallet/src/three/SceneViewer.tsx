import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Model3DTarget } from '../types';
import { createConicalMetalCardShowcase } from './ConicalMetalCards';
import { createGoldFoilNote } from './GoldFoilNote';
import { createHexIngotStack } from './HexIngotStack';
import { createProofCoinShowcase } from './ProofCoins';
import { createSquareBoreCoin } from './SquareBoreCoin';
import { createStudioEnvironment } from './studioEnv';
import { createVerticalCardShowcase } from './VerticalCards';

interface SceneViewerProps {
  target: Model3DTarget;
  onSelectTarget: (target: Model3DTarget) => void;
}

export const SceneViewer: React.FC<SceneViewerProps> = ({ target, onSelectTarget }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [proofSubVariant, setProofSubVariant] = useState<'azergold' | 'holographic'>('azergold');
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Renderer setup with ACESFilmic tone mapping
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 50);
    camera.position.set(0, 0.35, 3.8);

    // Apply Procedural Studio Environment Map (Enables true PBR reflections!)
    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv;

    // Studio Directional & Rim Lighting
    const keyLight = new THREE.DirectionalLight(0xfff6e6, 2.8);
    keyLight.position.set(3.5, 4.5, 4.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xaad4ff, 1.4);
    fillLight.position.set(-3.5, 2.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffe099, 2.2);
    rimLight.position.set(0, 4.5, -4.5);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    // Soft Luxury Contact Shadow Ground Plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext('2d')!;
    const shadowGrad = sctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    shadowGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.25)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sctx.fillStyle = shadowGrad;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);

    const floorGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const floorMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.8 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -1.05;
    scene.add(floorMesh);

    // Dynamic Model Pivot
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Instantiate model based on target
    let activeMesh: THREE.Group;
    if (target === 'square-coin') {
      activeMesh = createSquareBoreCoin(1.05, 0.12);
    } else if (target === 'hex-ingots') {
      activeMesh = createHexIngotStack();
    } else if (target === 'gold-foil') {
      activeMesh = createGoldFoilNote();
    } else if (target === 'vertical-cards') {
      activeMesh = createVerticalCardShowcase();
    } else if (target === 'radial-cards') {
      activeMesh = createConicalMetalCardShowcase();
    } else {
      activeMesh = createProofCoinShowcase(proofSubVariant);
    }
    pivot.add(activeMesh);

    // Mouse / Touch Drag Orbit
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      pivot.rotation.y += deltaX * 0.008;
      pivot.rotation.x += deltaY * 0.008;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Render loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (isRotating && !isDragging) {
        pivot.rotation.y += delta * 0.42;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      studioEnv.dispose();
      renderer.dispose();
    };
  }, [target, proofSubVariant, isRotating]);

  return (
    <div className="scene-viewer-wrapper" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />

      {/* Model Selector Bar on Top */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 6,
          background: 'rgba(10, 11, 14, 0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '4px 6px',
          borderRadius: 30,
          zIndex: 10,
          maxWidth: '92%',
          overflowX: 'auto',
        }}
      >
        <button
          type="button"
          className={`pill-tab ${target === 'square-coin' ? 'active' : ''}`}
          onClick={() => onSelectTarget('square-coin')}
        >
          Square-Bore Coin
        </button>
        <button
          type="button"
          className={`pill-tab ${target === 'hex-ingots' ? 'active' : ''}`}
          onClick={() => onSelectTarget('hex-ingots')}
        >
          Hex Credit Ingots
        </button>
        <button
          type="button"
          className={`pill-tab ${target === 'gold-foil' ? 'active' : ''}`}
          onClick={() => onSelectTarget('gold-foil')}
        >
          24K Gold Foil
        </button>
        <button
          type="button"
          className={`pill-tab ${target === 'vertical-cards' ? 'active' : ''}`}
          onClick={() => onSelectTarget('vertical-cards')}
        >
          Vertical Cards
        </button>
        <button
          type="button"
          className={`pill-tab ${target === 'radial-cards' ? 'active' : ''}`}
          onClick={() => onSelectTarget('radial-cards')}
        >
          Radial Metal Cards
        </button>
        <button
          type="button"
          className={`pill-tab ${target === 'proof-coin' ? 'active' : ''}`}
          onClick={() => onSelectTarget('proof-coin')}
        >
          Proof Coins
        </button>
      </div>

      {/* Proof Coin Sub-toggle */}
      {target === 'proof-coin' && (
        <div
          style={{
            position: 'absolute',
            top: 62,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 8,
            zIndex: 10,
          }}
        >
          <button
            type="button"
            className={`pill-subtab ${proofSubVariant === 'azergold' ? 'active' : ''}`}
            onClick={() => setProofSubVariant('azergold')}
          >
            AzerGold 999.9 Proof
          </button>
          <button
            type="button"
            className={`pill-subtab ${proofSubVariant === 'holographic' ? 'active' : ''}`}
            onClick={() => setProofSubVariant('holographic')}
          >
            Holographic Rainbow Proof
          </button>
        </div>
      )}

      {/* Auto-rotate toggle */}
      <button
        type="button"
        style={{
          position: 'absolute',
          bottom: 14,
          right: 14,
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 20,
          color: '#ffffff',
          fontSize: 11,
          padding: '5px 12px',
          cursor: 'pointer',
          zIndex: 10,
        }}
        onClick={() => setIsRotating((r) => !r)}
      >
        {isRotating ? 'Pause Auto-Spin' : 'Resume Auto-Spin'}
      </button>
    </div>
  );
};

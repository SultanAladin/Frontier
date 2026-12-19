import * as THREE from 'three';

/**
 * Generates an ultra-clean procedural studio lighting environment map using PMREMGenerator.
 * Provides rich softbox highlights, warm rim illumination, and specular reflections
 * that make metals (gold, brass, titanium, copper, proof mirror) gleam with realistic depth.
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Neutral dark luxury studio background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#1c1f26');
  bgGrad.addColorStop(0.4, '#0f1115');
  bgGrad.addColorStop(0.6, '#08090c');
  bgGrad.addColorStop(1, '#020304');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Top Key Studio Softbox (Large warm-white overhead light)
  const topSoftbox = ctx.createRadialGradient(W * 0.5, H * 0.18, 10, W * 0.5, H * 0.18, 220);
  topSoftbox.addColorStop(0, 'rgba(255, 250, 240, 1.0)');
  topSoftbox.addColorStop(0.4, 'rgba(255, 235, 200, 0.7)');
  topSoftbox.addColorStop(1, 'rgba(255, 215, 160, 0)');
  ctx.fillStyle = topSoftbox;
  ctx.fillRect(0, 0, W, H * 0.45);

  // Left Softbox Strip (Cool metallic rim highlight)
  const leftStrip = ctx.createLinearGradient(W * 0.12, 0, W * 0.22, 0);
  leftStrip.addColorStop(0, 'rgba(200, 225, 255, 0)');
  leftStrip.addColorStop(0.5, 'rgba(220, 240, 255, 0.85)');
  leftStrip.addColorStop(1, 'rgba(200, 225, 255, 0)');
  ctx.fillStyle = leftStrip;
  ctx.fillRect(W * 0.12, H * 0.1, W * 0.12, H * 0.7);

  // Right Softbox Strip (Warm golden specular edge)
  const rightStrip = ctx.createLinearGradient(W * 0.78, 0, W * 0.88, 0);
  rightStrip.addColorStop(0, 'rgba(255, 215, 140, 0)');
  rightStrip.addColorStop(0.5, 'rgba(255, 225, 160, 0.9)');
  rightStrip.addColorStop(1, 'rgba(255, 215, 140, 0)');
  ctx.fillStyle = rightStrip;
  ctx.fillRect(W * 0.78, H * 0.1, W * 0.12, H * 0.7);

  // Bottom subtle floor bounce
  const floorBounce = ctx.createLinearGradient(0, H * 0.82, 0, H);
  floorBounce.addColorStop(0, 'rgba(40, 45, 55, 0)');
  floorBounce.addColorStop(1, 'rgba(80, 90, 110, 0.4)');
  ctx.fillStyle = floorBounce;
  ctx.fillRect(0, H * 0.82, W, H * 0.18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envMap = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();

  return envMap;
}

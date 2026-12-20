import * as T from "three";
import type { Course } from "./course";
import { random } from "./course";

// Local 2.5D wave height field (48m x 48m sliding grid at 30 Hz fixed step).
// Supports both camera/player interaction AND multiple off-road car wheel impulses.
export function rippleField(c: Course) {
  const n = 192;
  const size = 48;
  const step = size / n;
  const terrain = new Float32Array(n * n);
  const velocity = new Float32Array(n * n);
  const level = new Float32Array(n * n);
  const origin = new T.Vector2(-24, -24);
  const r = random(767);
  const bytes = new Uint8Array(n * n).fill(128);
  const tex = new T.DataTexture(bytes, n, n, T.RedFormat);
  tex.minFilter = tex.magFilter = T.LinearFilter;

  let acc = 0;
  let last = new T.Vector3();
  let started = false;
  const pendingImpulses: { x: number; z: number; strength: number; radius: number }[] = [];

  function center(p: T.Vector3) {
    const x = 8 * Math.round(p.x / 8) - size / 2;
    const z = 8 * Math.round(p.z / 8) - size / 2;
    const nx = Math.round((x - origin.x) / step);
    const nz = Math.round((z - origin.y) / step);
    const old = level.slice();
    const history = velocity.slice();
    const ground = terrain.slice();
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const k = i + n * j;
        const prev = k + nx + nz * n;
        const keep =
          started && i + nx >= 0 && i + nx < n && j + nz >= 0 && j + nz < n;
        terrain[k] = keep
          ? ground[prev]
          : c.height(x + (i + 0.5) * step, z + (j + 0.5) * step);
        level[k] = keep ? old[prev] : 0;
        velocity[k] = keep ? history[prev] : 0;
      }
    }
    started = true;
    origin.set(x, z);
  }

  function splash(x: number, z: number, strength = 0.045, radius = 1) {
    pendingImpulses.push({ x, z, strength, radius });
  }

  function applyImpulse(x: number, z: number, strength: number, radius: number, tide: number) {
    const cx = Math.floor((x - origin.x) / step);
    const cz = Math.floor((z - origin.y) / step);
    const rad = Math.max(0, Math.min(4, Math.round(radius)));
    for (let dz = -rad; dz <= rad; dz++) {
      for (let dx = -rad; dx <= rad; dx++) {
        const ix = cx + dx;
        const iz = cz + dz;
        if (ix <= 0 || ix >= n - 1 || iz <= 0 || iz >= n - 1) continue;
        const d2 = dx * dx + dz * dz;
        if (d2 > rad * rad + 0.5) continue;
        const k = ix + iz * n;
        if (terrain[k] < tide) {
          velocity[k] -= strength * (1 - d2 / (rad * rad + 1.5));
        }
      }
    }
  }

  function update(dt: number, p: T.Vector3, tide: number) {
    if (
      !started ||
      Math.abs(p.x - origin.x - 24) > 8 ||
      Math.abs(p.z - origin.y - 24) > 8
    ) {
      center(p);
    }
    acc += dt;
    while (acc >= 1 / 30) {
      acc -= 1 / 30;
      // Gentle random raindrop / insect surface break
      const drop = Math.floor(r() * n * n);
      if (terrain[drop] < tide) velocity[drop] -= 0.009;

      // Camera skim ripple
      if (p.y - tide < 0.92 && last.distanceToSquared(p) > 0.0001) {
        applyImpulse(p.x, p.z, 0.036, 1, tide);
      }

      // Apply vehicle wheel / bow wave splashes
      for (let i = 0; i < pendingImpulses.length; i++) {
        const imp = pendingImpulses[i];
        applyImpulse(imp.x, imp.z, imp.strength, imp.radius, tide);
      }
      pendingImpulses.length = 0;

      for (let k = n + 1; k < n * n - n - 1; k++) {
        const d = tide - terrain[k];
        if (d <= 0 || k % n === 0 || k % n === n - 1) {
          level[k] = velocity[k] = 0;
          continue;
        }
        const curvature =
          level[k - 1] +
          level[k + 1] +
          level[k - n] +
          level[k + n] -
          4 * level[k];
        velocity[k] =
          (velocity[k] + Math.min(0.36, 0.045 + d * 0.8) * curvature) * 0.972;
      }
      for (let k = 0; k < n * n; k++) {
        level[k] += velocity[k];
        bytes[k] = Math.max(0, Math.min(255, 128 + level[k] * 1500));
      }
      tex.needsUpdate = true;
      last.copy(p);
    }
  }

  return { tex, origin, splash, update };
}

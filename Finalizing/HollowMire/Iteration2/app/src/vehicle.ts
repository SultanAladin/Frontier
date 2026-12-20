import * as T from "three";
import type { Course } from "./course";
import type { Collider } from "./plants";

export type VehicleTelemetry = {
  speedKph: number;
  rpm: number;
  mud: number;
  waterDepth: number;
  surface: "DRY TRAIL" | "SOFT MUD" | "DEEP MUD" | "WATER FORD" | "OFF-ROAD";
};

// Optional drivable Frontier 4x4 Off-Road Test Buggy.
// Samples exact terrain + crawlable root bumps at all 4 wheels, computes pitch/roll/suspension,
// viscous mud drag & slip, water ford wakes, trunk collision sliding, and mud/water spray particles.
export function createOffRoadCar(c: Course, colliders: Collider[]) {
  const root = new T.Group();
  root.name = "offroad-4x4";

  // Chassis group pitches/rolls independently on suspension springs
  const chassis = new T.Group();
  root.add(chassis);

  const bodyMat = new T.MeshStandardMaterial({
    color: 0xcfac66,
    roughness: 0.42,
    metalness: 0.35,
  });
  const accentMat = new T.MeshStandardMaterial({
    color: 0xc0fc58,
    roughness: 0.32,
    metalness: 0.15,
  });
  const metalMat = new T.MeshStandardMaterial({
    color: 0x666663,
    roughness: 0.52,
    metalness: 0.78,
  });
  const tireMat = new T.MeshStandardMaterial({
    color: 0x42423c,
    roughness: 0.92,
    metalness: 0.05,
  });
  const lightMat = new T.MeshBasicMaterial({ color: 0xfff3c4 });
  const tailMat = new T.MeshBasicMaterial({ color: 0xff3b30 });

  // Lower tub / skidplate
  const tub = new T.Mesh(new T.BoxGeometry(1.78, 0.52, 3.85), bodyMat);
  tub.position.y = 0.58;
  chassis.add(tub);

  // Sloped hood & cab
  const hood = new T.Mesh(new T.BoxGeometry(1.62, 0.32, 1.38), accentMat);
  hood.position.set(0, 0.89, -1.16);
  hood.rotation.x = 0.12;
  chassis.add(hood);

  const cab = new T.Mesh(new T.BoxGeometry(1.64, 0.72, 1.72), bodyMat);
  cab.position.set(0, 1.18, 0.18);
  chassis.add(cab);

  // Windshield visor
  const glass = new T.Mesh(
    new T.BoxGeometry(1.48, 0.52, 0.08),
    new T.MeshStandardMaterial({
      color: 0x31515a,
      roughness: 0.22,
      metalness: 0.18,
    }),
  );
  glass.position.set(0, 1.24, -0.68);
  glass.rotation.x = -0.32;
  chassis.add(glass);

  // Roof rack + LED light bar
  const lightBar = new T.Mesh(new T.BoxGeometry(1.36, 0.11, 0.12), lightMat);
  lightBar.position.set(0, 1.62, -0.45);
  chassis.add(lightBar);

  // Dual headlights & glowing LED brake bar
  for (const sx of [-0.62, 0.62]) {
    const hl = new T.Mesh(new T.BoxGeometry(0.28, 0.14, 0.08), lightMat);
    hl.position.set(sx, 0.72, -1.94);
    chassis.add(hl);
    const tl = new T.Mesh(new T.BoxGeometry(0.36, 0.1, 0.08), tailMat);
    tl.position.set(sx, 0.76, 1.94);
    chassis.add(tl);
  }

  // Tubular front bullbar & rear spare tire
  const bullbar = new T.Mesh(new T.BoxGeometry(1.88, 0.16, 0.18), metalMat);
  bullbar.position.set(0, 0.58, -2.02);
  chassis.add(bullbar);

  const spare = new T.Mesh(
    new T.CylinderGeometry(0.38, 0.38, 0.24, 14),
    tireMat,
  );
  spare.rotation.x = Math.PI / 2;
  spare.position.set(0, 1.05, 1.98);
  chassis.add(spare);

  const trim = (
    width: number,
    height: number,
    depth: number,
    x: number,
    y: number,
    z: number,
    m: T.Material,
  ) => {
    const part = new T.Mesh(new T.BoxGeometry(width, height, depth), m);
    part.position.set(x, y, z);
    chassis.add(part);
  };
  trim(1.48, 0.45, 0.08, 0, 1.25, 1.05, glass.material);
  trim(1.92, 0.14, 0.2, 0, 0.43, 2, metalMat);
  trim(1.72, 0.095, 1.83, 0, 1.56, 0.18, metalMat);
  trim(1.43, 0.045, 0.05, 0, 1.51, 1.1, tailMat);
  for (const side of [-1, 1]) {
    trim(0.09, 0.45, 1.39, 0.796 * side, 1.25, 0.18, glass.material);
    trim(0.1, 0.49, 0.08, 0.8 * side, 1.25, 0.06, bodyMat);
    trim(0.12, 0.08, 1.86, 0.91 * side, 0.33, 0, metalMat);
    trim(0.07, 0.085, 1.8, 0.68 * side, 1.68, 0.18, metalMat);
    trim(0.13, 0.18, 0.24, 0.96 * side, 1.25, -0.52, metalMat);
    trim(0.25, 0.05, 2.86, 0.9 * side, 0.93, 0.21, bodyMat);
  }
  const hub = new T.Mesh(
    new T.CylinderGeometry(0.205, 0.205, 0.08, 12),
    bodyMat,
  );
  hub.rotation.x = Math.PI / 2;
  hub.position.set(0, 1.05, 2.096);
  chassis.add(hub);
  for (let k = 0; k < 20; k++) {
    const a = (k * Math.PI) / 10;
    const tread = new T.Mesh(new T.BoxGeometry(0.105, 0.056, 0.265), tireMat);
    tread.position.set(-0.38 * Math.sin(a), 1.05 + 0.38 * Math.cos(a), 1.98);
    tread.rotation.z = a;
    chassis.add(tread);
  }
  // 4 independent knobby off-road wheels with steering pivots
  const wheelOffsets: [number, number, boolean][] = [
    [-0.98, -1.32, true],
    [0.98, -1.32, true],
    [-0.98, 1.32, false],
    [0.98, 1.32, false],
  ];
  const wheelGeo = new T.CylinderGeometry(0.46, 0.46, 0.38, 18);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new T.CylinderGeometry(0.24, 0.24, 0.4, 8);
  rimGeo.rotateZ(Math.PI / 2);

  const wheels = wheelOffsets.map(([wx, wz, steer]) => {
    const pivot = new T.Group();
    pivot.position.set(wx, 0.46, wz);
    const spin = new T.Group();
    const tire = new T.Mesh(wheelGeo, tireMat);
    const rim = new T.Mesh(rimGeo, accentMat);
    spin.add(tire, rim);
    for (let i = 0; i < 22; i++) {
      const a = (i * Math.PI) / 11;
      const tread = new T.Mesh(new T.BoxGeometry(0.405, 0.052, 0.092), tireMat);
      tread.rotation.x = a;
      tread.position.set(0, 0.46 * Math.cos(a), 0.46 * Math.sin(a));
      spin.add(tread);
    }
    pivot.add(spin);
    root.add(pivot);
    return { wx, wz, steer, pivot, spin, comp: 0, worldX: wx, worldZ: wz };
  });

  // Real subtle headlight pool illuminating mud & hanging vines ahead
  const headlight = new T.SpotLight(0xfff0c8, 18, 34, 0.58, 0.62, 1.35);
  headlight.position.set(0, 1.55, -0.55);
  headlight.target.position.set(0, 0.1, -14);
  chassis.add(headlight, headlight.target);

  // The swamp pipeline grades display-referred textures in the final pass. Match
  // standard PBR parts to that working space before the offscreen composite.
  for (const m of [tireMat, bodyMat, glass.material, accentMat, metalMat]) {
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
        outgoingLight=pow(max(outgoingLight+diffuseColor.rgb*.095,vec3(.0)),vec3(.51));
        #include <opaque_fragment>
      `,
      );
    };
  }
  // Mud spray & water splash particle pool
  const P_COUNT = 120;
  const pPos = new Float32Array(P_COUNT * 3);
  const pVel = new Float32Array(P_COUNT * 3);
  const pLife = new Float32Array(P_COUNT);
  const pGeo = new T.BufferGeometry();
  pGeo.setAttribute("position", new T.BufferAttribute(pPos, 3));
  const pMat = new T.PointsMaterial({
    color: 0x8d8f62,
    size: 0.22,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const spray = new T.Points(pGeo, pMat);
  spray.frustumCulled = false;
  let pCursor = 0;

  const spawnSpray = (
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    isWater: boolean,
  ) => {
    const i = pCursor % P_COUNT;
    pCursor++;
    pPos[i * 3] = x;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = z;
    pVel[i * 3] = vx;
    pVel[i * 3 + 1] = vy;
    pVel[i * 3 + 2] = vz;
    pLife[i] = 0.55 + Math.random() * 0.35;
    pMat.color.setHex(isWater ? 0xb7d4cb : 0x5c462c);
  };

  // Physics state
  const pos = new T.Vector3(
    c.startPos.x,
    c.height(c.startPos.x, c.startPos.z) + 0.1,
    c.startPos.z,
  );
  let heading = -0.08;
  let forwardSpeed = 0;
  let steerAngle = 0;
  let wheelSpinAngle = 0;
  const vel = new T.Vector3();

  const reset = () => {
    pos.set(
      c.startPos.x,
      c.height(c.startPos.x, c.startPos.z) + 0.1,
      c.startPos.z,
    );
    heading = -0.08;
    forwardSpeed = 0;
    steerAngle = 0;
    vel.set(0, 0, 0);
  };

  const resetToNearestRoute = () => {
    let best = c.startPos.clone();
    let bestD = Infinity;
    let bestYaw = 0;
    for (const rt of c.routes) {
      for (let i = 0; i < rt.line.length - 1; i++) {
        const p = rt.line[i];
        const d = Math.hypot(p.x - pos.x, p.z - pos.z);
        if (d < bestD) {
          bestD = d;
          best = p.clone();
          const n = rt.line[i + 1];
          bestYaw = Math.atan2(-(n.x - p.x), -(n.z - p.z));
        }
      }
    }
    pos.set(best.x, c.height(best.x, best.z) + 0.2, best.z);
    heading = bestYaw;
    forwardSpeed = 0;
  };

  const update = (
    dt: number,
    throttle: number,
    steerInput: number,
    brake: boolean,
    boost: boolean,
    tide: number,
    active: boolean,
    splash: (x: number, z: number, strength: number, radius: number) => void,
    onWaterHit: (intensity: number) => void,
    onRoot: (power: number) => void,
  ): VehicleTelemetry => {
    tailMat.color.setHex(brake || throttle < 0 ? 0xff6552 : 0xb52a21);
    const info = c.muddiness(pos.x, pos.z, tide);
    const mudDrag = info.mud * 0.58;
    const waterDrag = Math.min(0.68, info.waterDepth * 0.85);

    if (active) {
      // Steering with heavier response in deep mud
      const maxSteer = 0.56 - 0.14 * info.mud;
      const targetSteer = steerInput * maxSteer;
      steerAngle = T.MathUtils.lerp(
        steerAngle,
        targetSteer,
        Math.min(1, dt * 8.5),
      );

      const accel =
        (boost ? 17.5 : 11.8) * (1 - 0.34 * mudDrag - 0.3 * waterDrag);
      const maxSpd =
        (boost ? 20 : 14) * (1 - 0.42 * info.mud - 0.38 * waterDrag);

      if (throttle > 0) {
        forwardSpeed += throttle * accel * dt;
      } else if (throttle < 0) {
        forwardSpeed += throttle * 8.5 * dt;
      } else {
        forwardSpeed *= Math.exp(-(1.9 + mudDrag * 2.4 + waterDrag * 2.2) * dt);
      }
      if (brake) {
        forwardSpeed *= Math.exp(-6.5 * dt);
      }
      forwardSpeed = T.MathUtils.clamp(forwardSpeed, -6.5, maxSpd);

      // Bicycle turning + subtle sideways mud slip
      const turnRate = (forwardSpeed / 2.95) * Math.tan(steerAngle);
      const slipFactor = 1 - info.mud * 0.28;
      heading += turnRate * slipFactor * dt;

      const fx = -Math.sin(heading);
      const fz = -Math.cos(heading);
      const grip = 1 - Math.exp(-dt * (19 - 15 * info.mud));
      vel.x += (fx * forwardSpeed - vel.x) * grip;
      vel.z += (fz * forwardSpeed - vel.z) * grip;
      pos.x += vel.x * dt;
      pos.z += vel.z * dt;

      // Clamp to playable swamp basin
      pos.x = T.MathUtils.clamp(pos.x, -56, 152);
      pos.z = T.MathUtils.clamp(pos.z, -154, 54);

      // Smooth slide collision against standing cypress trunks (never traps car!)
      for (let i = 0; i < colliders.length; i++) {
        const col = colliders[i];
        const dx = pos.x - col.x;
        const dz = pos.z - col.z;
        const minR = col.r + 1.05;
        const d2 = dx * dx + dz * dz;
        if (d2 < minR * minR && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          pos.x = col.x + (dx / d) * minR;
          pos.z = col.z + (dz / d) * minR;
          forwardSpeed *= 0.72;
        }
      }
    } else {
      forwardSpeed *= Math.exp(-4.5 * dt);
      vel.set(0, 0, 0);
    }

    // Sample all 4 wheel contact heights (including crawlable road roots!)
    const cosH = Math.cos(heading);
    const sinH = Math.sin(heading);
    let avgH = 0;
    const wh: number[] = [];
    for (const w of wheels) {
      w.worldX = pos.x + w.wx * cosH + w.wz * sinH;
      w.worldZ = pos.z - w.wx * sinH + w.wz * cosH;
      const groundH = c.vehicleHeight(w.worldX, w.worldZ);
      if (
        active &&
        Math.abs(forwardSpeed) > 1 &&
        groundH - c.height(w.worldX, w.worldZ) > 0.067
      )
        onRoot(Math.min(1, Math.abs(forwardSpeed) * 0.13));
      // Slight tire sink into soft wet mud
      const sink = info.mud * 0.085;
      wh.push(groundH - sink);
      avgH += groundH - sink;
    }
    avgH *= 0.25;

    // Suspension pitch & roll from the 4 contact points
    const frontH = (wh[0] + wh[1]) * 0.5;
    const rearH = (wh[2] + wh[3]) * 0.5;
    const leftH = (wh[0] + wh[2]) * 0.5;
    const rightH = (wh[1] + wh[3]) * 0.5;
    const targetPitch = Math.atan2(frontH - rearH, 2.64);
    const targetRoll = Math.atan2(rightH - leftH, 1.96);

    pos.y = T.MathUtils.lerp(pos.y, avgH, Math.min(1, dt * 11));
    root.position.copy(pos);
    root.rotation.set(0, heading, 0);

    // Subtle engine vibration & body bounce in mud
    const bumpBounce =
      Math.abs(forwardSpeed) > 0.5
        ? Math.sin(wheelSpinAngle * 2.1) * 0.025 * info.mud
        : 0;
    chassis.rotation.x = T.MathUtils.lerp(
      chassis.rotation.x,
      targetPitch + (active && throttle > 0 ? 0.03 : 0),
      Math.min(1, dt * 9),
    );
    chassis.rotation.z = T.MathUtils.lerp(
      chassis.rotation.z,
      targetRoll,
      Math.min(1, dt * 9),
    );
    chassis.position.y = bumpBounce;

    wheelSpinAngle += (forwardSpeed / 0.46) * dt;
    let splashed = false;
    wheels.forEach((w, idx) => {
      const localGround = wh[idx] - pos.y;
      w.pivot.position.y = T.MathUtils.lerp(
        w.pivot.position.y,
        Math.max(0.28, Math.min(0.68, 0.46 + localGround)),
        Math.min(1, dt * 14),
      );
      if (w.steer) w.pivot.rotation.y = steerAngle;
      w.spin.rotation.x = -wheelSpinAngle;

      // Real water wakes & mud/water spray droplets at moving wheels
      if (active && Math.abs(forwardSpeed) > 1.2) {
        const wDepth = tide - wh[idx];
        if (wDepth > 0.02) {
          splash(
            w.worldX,
            w.worldZ,
            Math.min(0.085, 0.028 + Math.abs(forwardSpeed) * 0.005),
            1.5,
          );
          splashed = true;
          if (Math.random() < 0.65) {
            spawnSpray(
              w.worldX,
              tide + 0.08,
              w.worldZ,
              (Math.random() - 0.5) * 2.4,
              1.4 + Math.abs(forwardSpeed) * 0.16,
              (Math.random() - 0.5) * 2.4,
              true,
            );
          }
        } else if (info.mud > 0.4 && Math.random() < 0.45) {
          spawnSpray(
            w.worldX,
            wh[idx] + 0.12,
            w.worldZ,
            (Math.random() - 0.5) * 2.1,
            1.1 + Math.abs(forwardSpeed) * 0.12,
            (Math.random() - 0.5) * 2.1,
            false,
          );
        }
      }
    });
    if (active && info.waterDepth > 0.29 && Math.abs(forwardSpeed) > 1)
      splash(pos.x, pos.z, 0.065, 3);
    if (splashed && Math.abs(forwardSpeed) > 2.2) {
      onWaterHit(Math.min(1, Math.abs(forwardSpeed) / 10));
    }

    // Update spray particles
    for (let i = 0; i < P_COUNT; i++) {
      if (pLife[i] <= 0) {
        pPos[i * 3 + 1] = -999;
        continue;
      }
      pLife[i] -= dt;
      pVel[i * 3 + 1] -= 9.2 * dt;
      pPos[i * 3] += pVel[i * 3] * dt;
      pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt;
      pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
    }
    pGeo.attributes.position.needsUpdate = true;

    let surface: VehicleTelemetry["surface"] = "DRY TRAIL";
    if (info.waterDepth > 0.06) surface = "WATER FORD";
    else if (info.mud > 0.7) surface = "DEEP MUD";
    else if (info.mud > 0.36) surface = "SOFT MUD";
    else if (info.onTrail < 0.35) surface = "OFF-ROAD";

    const rpm = T.MathUtils.clamp(
      0.18 + Math.abs(forwardSpeed) / 16 + (throttle > 0 ? 0.18 : 0),
      0.15,
      1,
    );

    return {
      speedKph: Math.abs(forwardSpeed) * 3.6,
      rpm,
      mud: info.mud,
      waterDepth: info.waterDepth,
      surface,
    };
  };

  return {
    root,
    spray,
    pos,
    vel,
    getHeading: () => heading,
    getSpeed: () => forwardSpeed,
    reset,
    resetToNearestRoute,
    update,
    dispose() {
      wheelGeo.dispose();
      rimGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      bodyMat.dispose();
      accentMat.dispose();
      metalMat.dispose();
      tireMat.dispose();
      lightMat.dispose();
      tailMat.dispose();
    },
  };
}

import * as T from "three";
import { course, random } from "./course";
import { populate } from "./plants";
import { fragment, vertex, post, postVertex } from "./shaders";
import { rippleField } from "./ripples";
import { Soundscape } from "./audio";
import { buildSplineOverlay } from "./splines";
import { createOffRoadCar, type VehicleTelemetry } from "./vehicle";

export type Settings = {
  tide: number;
  haze: number;
  beams: number;
  season: number;
  leaves: boolean;
  speed: number;
  audio: boolean;
  quality: number;
  colossal: boolean;
  splines: boolean;
  algae: boolean;
  fallen: boolean;
  arches: boolean;
  vines: boolean;
  wind: number;
  direction: number;
  driving: boolean;
};

const V = T.Vector3;

export function createWorld(
  canvas: HTMLCanvasElement,
  map: HTMLCanvasElement,
  compass: HTMLDivElement,
  seed: number,
  options: Settings,
  ready: () => void,
  onTelemetry?: (t: VehicleTelemetry | null) => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(66, 1, 0.08, 165);
  const mirrorCam = cam.clone();

  const gl = renderer.getContext();
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    !!debug &&
    /swiftshader|llvmpipe/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );

  const c = course(seed);
  const shadowCam = new T.OrthographicCamera(-66, 66, 66, -66, 1, 240);

  function target(w: number, h: number) {
    const rt = new T.WebGLRenderTarget(w, h);
    rt.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType);
    return rt;
  }

  const depth = software ? target(1280, 1280) : target(2048, 2048);
  const main = target(1, 1);
  const reflection = new T.WebGLRenderTarget(1, 1);

  const manager = new T.LoadingManager();
  const loader = new T.TextureLoader(manager);
  const textures = new Set<T.Texture>();

  function repeat(t: T.Texture) {
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.magFilter = T.LinearFilter;
    t.minFilter = T.LinearFilter;
    textures.add(t);
    return t;
  }
  function load(file: string) {
    const t = repeat(loader.load("./" + file + ".jpg"));
    t.minFilter = T.LinearMipmapLinearFilter;
    t.anisotropy = 4;
    return t;
  }

  const r = random(seed);
  const data = Uint8Array.from({ length: 65536 }, () => r() * 256);
  const grain = repeat(new T.DataTexture(data, 256, 256, T.RedFormat));
  grain.needsUpdate = true;

  // Height, protected trail corridor, and local river direction share a filtered atlas.
  const atlas = new Uint8Array(512 * 512 * 4);
  const streams = [c.riverLine, c.creekLine];
  for (let i = 0; i < 512 * 512; i++) {
    const x = (((i % 512) + 0.5) * 240) / 512 - 72,
      z = ((Math.floor(i / 512) + 0.5) * 240) / 512 - 170;
    const q = c.query(x, z);
    const h = c.height(x, z, q.distance, q.riverDistance);
    const lane =
      z > 10 && z < 26
        ? Math.min(q.distance, Math.abs(x + 0.08 * (z - 12)))
        : q.distance;
    atlas[4 * i] = T.MathUtils.clamp((h + 2) * 63.75, 0, 255);
    atlas[4 * i + 1] = Math.min(255, lane * 22);
    let flow = 0.0;
    if (q.riverDistance < 9) {
      let nearest = 100;
      for (const line of streams)
        for (let k = 1; k < line.length; k += 3) {
          const v = line[k],
            d = (v.x - x) ** 2 + (v.z - z) ** 2;
          if (d < nearest) {
            nearest = d;
            flow = Math.atan2(v.z - line[k - 1].z, v.x - line[k - 1].x);
          }
        }
    }
    atlas[4 * i + 2] = 128 + flow * 77;
    atlas[4 * i + 3] =
      255 * (1 - T.MathUtils.smoothstep(q.riverDistance, 3, 9));
  }
  const bed = new T.DataTexture(atlas, 512, 512, T.RGBAFormat);
  bed.magFilter = bed.minFilter = T.LinearFilter;
  bed.needsUpdate = true;
  textures.add(bed);

  const sun = new V(0.48, 0.42, -1).normalize();
  const matrix = () => ({ value: new T.Matrix4() });
  const field = rippleField(c);
  textures.add(field.tex);

  const actorPos = new V();
  const actorVel = new V();
  const windDir = new T.Vector2(0.84, 0.54).normalize();

  const trail = Array.from({ length: 5 }, () => new V(1e4, 0, 1e4));
  let lastTrail = -1;
  const uniforms = {
    trail: { value: trail },
    chase: { value: false },
    ripples: { value: field.tex },
    fieldOrigin: { value: field.origin },
    sun: { value: sun },
    clock: { value: 0 },
    tide: { value: 0 },
    haze: { value: 1 },
    beams: { value: 1 },
    season: { value: 1 },
    leaves: { value: 1 },
    windStrength: { value: 1 },
    windDir: { value: windDir },
    actorPos: { value: actorPos },
    actorVel: { value: actorVel },
    actorRadius: { value: 3.4 },
    depthPass: { value: false },
    reflectPass: { value: false },
    lightVP: matrix(),
    mirrorVP: matrix(),
    inverseVP: matrix(),
    eye: { value: cam.position },
    shade: { value: null as T.Texture | null },
    grain: { value: grain },
    bed: { value: bed },
    mirror: { value: reflection.texture as T.Texture | null },
    bark: { value: load("bark_brown_02_diff") },
    barkN: { value: load("bark_brown_02_nor_gl") },
    mud: { value: load("brown_mud_03_diff") },
    mudN: { value: load("brown_mud_03_nor_gl") },
    floorMap: { value: load("forest_ground_04_diff") },
    floorN: { value: load("forest_ground_04_nor_gl") },
    image: { value: main.texture },
    zbuf: { value: main.depthTexture },
  };

  function mat(kind: number, art?: T.Texture, crown = false) {
    if (art) textures.add(art);
    return new T.ShaderMaterial({
      uniforms: { ...uniforms, art: { value: art || grain } },
      defines: { KIND: kind, ...(crown ? { CROWN: 1 } : {}) },
      vertexShader: vertex,
      fragmentShader: fragment,
      side: kind === 0 ? T.FrontSide : T.DoubleSide,
    });
  }

  const ground = mat(0);
  const tiles = c.terrain.map((g) => new T.Mesh(g, ground));
  scene.add(...tiles);

  const water = new T.Mesh(
    new T.PlaneGeometry(180, 180, 248, 248).rotateX(-Math.PI / 2),
    mat(3),
  );
  scene.add(water);

  const world = populate(scene, c, mat);
  const splineOverlay = buildSplineOverlay(c);
  scene.add(splineOverlay.group);

  // Add optional drivable off-road 4x4 test car (lit by gentle ambient hemisphere + key light)
  const carLight = new T.DirectionalLight(0xffe7b8, 1.8);
  carLight.position.set(16, 26, -24);
  const carHemi = new T.HemisphereLight(0x88b4b0, 0x263228, 1.15);
  scene.add(carLight, carHemi);

  const car = createOffRoadCar(c, world.colliders);
  scene.add(car.root, car.spray);

  const final = new T.Scene();
  const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  final.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms,
        vertexShader: postVertex,
        fragmentShader: post,
      }),
    ),
  );

  const keys = new Set<string>();
  const tapped = new Set<string>();
  let yaw = 0;
  let pitch = 0;
  let drag = false;
  let fly = 0;
  let strafe = 0;
  let sound: Soundscape | undefined;
  let frame = 0;
  let prev = performance.now();
  let time = 0;
  let dirty = true;
  let lastLeaf = true;
  let lastColossal = false;
  let lastArches = true;
  let lastFallen = true;
  let lastTide = -1;
  let quality = 0;
  let chaseYawOffset = 0;
  let telemetryTimer = 0;
  const shadowOrigin = new V(1e3, 0, 1e3);
  const prevCamPos = new V();

  function reset() {
    cam.position.set(c.startPos.x - 0.36, 2.06, c.startPos.z + 0.4);
    yaw = -0.092;
    pitch = -0.084;
    chaseYawOffset = 0;
    car.reset();
    dirty = true;
  }
  reset();

  function resize() {
    quality = options.quality;
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const scale = Math.min(
      1.5,
      (quality * (software ? 1160 : 1536)) / w,
      (quality * (software ? 730 : 950)) / h,
    );
    main.setSize(Math.ceil(w * scale), Math.ceil(h * scale));
    reflection.setSize(
      Math.ceil(w * scale * (software ? 0.49 : 0.69)),
      Math.ceil(h * scale * (software ? 0.49 : 0.69)),
    );
    dirty = true;
  }
  resize();

  const events = new AbortController();
  const on = { signal: events.signal };
  window.addEventListener("resize", resize, on);
  window.addEventListener(
    "keydown",
    (e) => {
      if ((e.target as HTMLElement)?.matches("input,select")) return;
      keys.add(e.code);
      tapped.add(e.code);
      if (e.code === "Home") reset();
      if (e.code === "KeyF" && options.driving) car.resetToNearestRoute();
    },
    on,
  );
  window.addEventListener("keyup", (e) => keys.delete(e.code), on);
  window.addEventListener(
    "blur",
    () => {
      keys.clear();
      tapped.clear();
      drag = false;
    },
    on,
  );
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = true;
      canvas.focus();
    },
    on,
  );
  canvas.addEventListener("pointerup", () => (drag = false), on);
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!drag && document.pointerLockElement !== canvas) return;
      if (options.driving) {
        chaseYawOffset -= e.movementX * 0.004;
      } else {
        yaw -= e.movementX * 0.003;
      }
      pitch = T.MathUtils.clamp(pitch - e.movementY * 0.003, -1.52, 1.48);
      dirty = true;
    },
    on,
  );
  canvas.addEventListener(
    "dblclick",
    () => canvas.requestPointerLock?.()?.catch(() => {}),
    on,
  );

  // Build topo radar background showing contour lines
  const ctx = map.getContext("2d")!;
  const topo = document.createElement("canvas");
  topo.width = topo.height = 1200;
  const g = topo.getContext("2d")!;
  g.fillStyle = "#0b1617";
  g.fillRect(0, 0, 1200, 1200);
  for (let x = 0; x < 1200; x += 2) {
    for (let y = 0; y < 1200; y += 2) {
      const v =
        c.noise(x * 0.006, y * 0.006) * 4 + c.noise(x * 0.016, y * 0.016) * 1.5;
      if (Math.abs(v - Math.round(v)) < 0.07) {
        g.fillStyle = "#263632";
        g.fillRect(x, y, 2, 2);
      }
    }
  }

  function drawMap() {
    const p = options.driving ? car.pos : cam.position;
    const mapYaw = options.driving ? car.getHeading() + chaseYawOffset : yaw;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 400, 400);
    ctx.translate(200, 200);
    ctx.save();
    ctx.rotate(mapYaw);
    ctx.translate(-p.x * 2.1, -p.z * 2.1);
    ctx.drawImage(topo, -320, -480, 900, 900);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Draw river channel
    ctx.beginPath();
    c.riverLine.forEach((v, i) =>
      i === 0
        ? ctx.moveTo(v.x * 2.1, v.z * 2.1)
        : ctx.lineTo(v.x * 2.1, v.z * 2.1),
    );
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 11;
    ctx.stroke();

    // Draw secondary creek
    ctx.beginPath();
    c.creekLine.forEach((v, i) =>
      i === 0
        ? ctx.moveTo(v.x * 2.1, v.z * 2.1)
        : ctx.lineTo(v.x * 2.1, v.z * 2.1),
    );
    ctx.strokeStyle = "#288ba3";
    ctx.lineWidth = 7;
    ctx.stroke();

    // Draw all split road routes converging on 1 exit!
    for (const rt of c.routes) {
      ctx.beginPath();
      rt.line.forEach((v, i) =>
        i === 0
          ? ctx.moveTo(v.x * 2.1, v.z * 2.1)
          : ctx.lineTo(v.x * 2.1, v.z * 2.1),
      );
      ctx.strokeStyle = "#111a16";
      ctx.lineWidth = rt.kind === "cutoff" ? 8 : 11;
      ctx.stroke();
      ctx.strokeStyle = rt.color;
      ctx.lineWidth = rt.kind === "cutoff" ? 4.2 : 6;
      ctx.stroke();
    }

    // Start & Exit dots
    ctx.fillStyle = "#4ade80";
    ctx.beginPath();
    ctx.arc(c.startPos.x * 2.1, c.startPos.z * 2.1, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffb347";
    ctx.beginPath();
    ctx.arc(c.exitPos.x * 2.1, c.exitPos.z * 2.1, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
    const dx = c.exitPos.x - p.x,
      dz = c.exitPos.z - p.z;
    if (Math.hypot(dx, dz) > 86) {
      const a = Math.atan2(dz, dx) + mapYaw;
      ctx.beginPath();
      ctx.arc(177 * Math.cos(a), 177 * Math.sin(a), 10, 0, Math.PI * 2);
      ctx.fillStyle = "#ffb347";
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.rotate(options.driving ? chaseYawOffset : 0);
    // Player / 4x4 arrow
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(14, 14);
    ctx.lineTo(0, 8);
    ctx.lineTo(-14, 14);
    ctx.closePath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#111";
    ctx.stroke();
    ctx.fillStyle = options.driving ? "#c0fc58" : "#fff";
    ctx.fill();

    compass.style.transform = `translateX(${-((((((-mapYaw * 180) / Math.PI) % 360) + 540) % 360) - 180) * 3.4}px)`;
  }

  const vp = (m: T.Matrix4, camera: T.Camera) => {
    camera.updateMatrixWorld();
    m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  };

  let wasDriving = false;
  let enteredWater = false;
  let lastFeatures = "";
  let lastConfig = "";
  let pending: WebGLSync | null = null;

  function tick(now: number) {
    if (software) {
      const g = gl as WebGL2RenderingContext;
      if (pending && g.clientWaitSync(pending, 0, 0) === g.TIMEOUT_EXPIRED) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (pending) {
        g.deleteSync(pending);
        pending = null;
      }
      const config = JSON.stringify(options);
      if (
        !dirty &&
        !keys.size &&
        !tapped.size &&
        !fly &&
        !strafe &&
        config === lastConfig &&
        !options.driving &&
        now - prev < 900
      ) {
        frame = requestAnimationFrame(tick);
        return;
      }
      lastConfig = config;
    }

    const dt = Math.min(0.08, (now - prev) * 0.001);
    prev = now;
    time += dt;
    const p = cam.position;
    const opt = options;
    const features = [opt.vines, opt.algae, opt.season].join();
    if (features !== lastFeatures) {
      dirty = true;
      shadowOrigin.x = 1000;
      lastFeatures = features;
    }
    if (wasDriving !== opt.driving) {
      dirty = true;
      wasDriving = opt.driving;
    }
    car.root.visible = car.spray.visible = opt.driving;
    uniforms.chase.value = opt.driving;
    windDir.set(
      Math.cos((opt.direction * Math.PI) / 180),
      Math.sin((opt.direction * Math.PI) / 180),
    );
    if (opt.quality !== quality) resize();

    const key = (s: string) => +(keys.has(s) || tapped.has(s));

    // Update optional off-road 4x4 vehicle
    const throttle = opt.driving ? key("KeyW") - key("KeyS") + fly : 0;
    const steerIn = opt.driving ? key("KeyA") - key("KeyD") - strafe : 0;
    const brake = opt.driving && !!key("Space");
    const boost = opt.driving && (!!key("ShiftLeft") || !!key("ShiftRight"));
    const tel = car.update(
      dt,
      throttle,
      steerIn,
      brake,
      boost,
      opt.tide,
      opt.driving,
      field.splash,
      (intensity) => {
        if (sound && opt.audio) sound.triggerSplash(intensity);
      },
      (power) => {
        if (opt.audio) sound?.thump(power);
      },
    );

    // Move camera (either Free WASD flight or smooth 4x4 chase camera)
    const move = new V();
    if (opt.driving) {
      const targetYaw = car.getHeading() + chaseYawOffset;
      yaw = T.MathUtils.lerp(yaw, targetYaw, Math.min(1, dt * 6.5));
      const backX = Math.sin(yaw);
      const backZ = Math.cos(yaw);
      const desiredX = car.pos.x + backX * 7.6;
      const desiredZ = car.pos.z + backZ * 7.6;
      const desiredY = Math.max(
        car.pos.y +
          3.15 +
          Math.sin(T.MathUtils.clamp(-pitch, -0.4, 0.34)) * 2.4,
        c.height(desiredX, desiredZ) + 0.9,
        opt.tide + 0.85,
      );
      p.x = T.MathUtils.lerp(p.x, desiredX, Math.min(1, dt * 8));
      p.y = T.MathUtils.lerp(p.y, desiredY, Math.min(1, dt * 8));
      p.z = T.MathUtils.lerp(p.z, desiredZ, Math.min(1, dt * 8));
      cam.lookAt(car.pos.x, car.pos.y + 1.15, car.pos.z);

      actorPos.copy(car.pos);
      actorPos.y += 0.65;
      actorVel.copy(car.vel);
      uniforms.actorRadius.value = 4.6;
    } else {
      prevCamPos.copy(p);
      const speed = opt.speed * (key("ShiftLeft") || key("ShiftRight") ? 3 : 1);
      move.set(
        key("KeyD") - key("KeyA") + strafe,
        0,
        key("KeyS") - key("KeyW") - fly,
      );
      yaw += (key("ArrowLeft") - key("ArrowRight")) * dt * 1.48;
      pitch = T.MathUtils.clamp(
        pitch + (key("ArrowUp") - key("ArrowDown")) * dt,
        -1.52,
        1.52,
      );
      cam.rotation.set(pitch, yaw, 0, "YXZ");
      move.applyQuaternion(cam.quaternion);
      move.y += key("KeyE") - key("KeyQ");
      p.addScaledVector(move, dt * speed);
      p.x = T.MathUtils.clamp(p.x, -56, 152);
      p.z = T.MathUtils.clamp(p.z, -154, 54);
      p.y = T.MathUtils.clamp(
        p.y,
        Math.max(opt.tide + 0.18, c.height(p.x, p.z) + 0.24),
        68,
      );

      actorPos.copy(p);
      if (dt > 0.001) {
        actorVel.copy(p).sub(prevCamPos).divideScalar(dt);
      }
      uniforms.actorRadius.value = 3.2;
    }

    const wading =
      actorPos.y - opt.tide < 0.65 &&
      c.height(actorPos.x, actorPos.z) < opt.tide;
    if (wading && !enteredWater && !opt.driving) {
      field.splash(actorPos.x, actorPos.z, 0.058, 2);
      if (opt.audio) sound?.triggerSplash(0.55);
    }
    enteredWater = wading;
    // Subtle interactive foliage brush rustle sound when moving close to plants/ground
    if (sound && opt.audio) {
      const spd = opt.driving ? Math.abs(car.getSpeed()) : actorVel.length();
      if (
        spd > 1.8 &&
        c.distance(actorPos.x, actorPos.z) > 2 &&
        actorPos.y - c.height(actorPos.x, actorPos.z) < 2.2
      ) {
        if (Math.random() < dt * 3.5) {
          sound.triggerRustle(Math.min(1, spd / 10));
        }
      }
    }

    if (time - lastTrail > 0.115) {
      for (let i = 4; i > 0; i--) trail[i].copy(trail[i - 1]);
      trail[0].copy(actorPos);
      lastTrail = time;
    }
    // Telemetry callback throttled ~12 Hz for sleek zero-jank UI
    telemetryTimer += dt;
    if (onTelemetry && telemetryTimer >= 0.08) {
      telemetryTimer = 0;
      onTelemetry(opt.driving ? tel : null);
    }

    // Update 2.5D ripple field centered around the active actor (car or camera)
    const rippleCenter = opt.driving ? car.pos : p;
    field.update(dt + 0.0001, rippleCenter, opt.tide);
    water.position.set(Math.round(p.x), 0, Math.round(p.z));

    for (const m of tiles) {
      m.visible =
        Math.hypot(
          m.geometry.boundingSphere!.center.x - p.x,
          m.geometry.boundingSphere!.center.z - p.z,
        ) < (software ? 72 : 124);
    }

    // Update AAA layered spatialized soundscape
    if (sound && opt.audio) {
      let wet = 0;
      let pan = 0;
      const probeP = opt.driving ? car.pos : p;
      for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6 - yaw;
        if (
          c.height(probeP.x + Math.cos(a) * 5.5, probeP.z + Math.sin(a) * 5.5) <
          opt.tide
        ) {
          wet += 0.16;
          pan += Math.cos(a + yaw) * 0.24;
        }
      }
      const phase =
        (probeP.x * windDir.x + probeP.z * windDir.y) * 0.24 -
        time * (1.45 + opt.wind * 0.75);
      sound.update(
        wet / (1 + probeP.y * 0.16),
        pan,
        opt.driving ? Math.abs(car.getSpeed()) : actorVel.length(),
        probeP.y,
        opt.season,
        opt.wind,
        opt.driving,
        tel.rpm,
        tel.mud,
        tel.waterDepth,
        Math.cos((opt.direction * Math.PI) / 180 + yaw),
        0.5 +
          0.5 * Math.sin(phase) +
          0.28 * Math.sin(phase * 2.31 + probeP.x * 0.17),
      );
    }

    // Refresh shadow map when foliage/tree scale/arches/fallen toggles change
    if (
      opt.leaves !== lastLeaf ||
      opt.colossal !== lastColossal ||
      opt.arches !== lastArches ||
      opt.fallen !== lastFallen
    ) {
      shadowOrigin.x = 1000;
      lastLeaf = opt.leaves;
      lastColossal = opt.colossal;
      lastArches = opt.arches;
      lastFallen = opt.fallen;
      dirty = true;
    }
    if (lastTide !== opt.tide) {
      dirty = true;
      lastTide = opt.tide;
    }

    uniforms.clock.value = time;
    uniforms.tide.value = opt.tide;
    uniforms.season.value = opt.season;
    uniforms.haze.value = opt.haze;
    uniforms.beams.value = opt.beams;
    uniforms.windStrength.value = opt.wind;

    // Update editor-style splines overlay
    splineOverlay.update(time, opt.splines);

    const update = shadowOrigin.distanceTo(p) > 22;
    if (update) {
      shadowOrigin.copy(p);
      shadowCam.position.copy(p).addScaledVector(sun, 112);
      shadowCam.lookAt(p);
      vp(uniforms.lightVP.value, shadowCam);
    }

    const cull = (range: number) => {
      for (const { mesh, cent, tag } of world.groups) {
        const dist = Math.hypot(cent.x - p.x, cent.z - p.z);
        const maxD =
          tag === "tree" ||
          tag === "tree-giant" ||
          tag === "crown" ||
          tag === "crown-giant" ||
          tag === "arch" ||
          tag === "fallen"
            ? range
            : tag === "fern"
              ? 36
              : tag === "algae"
                ? 76
                : 46;
        mesh.visible = dist < maxD;
        if (
          software &&
          (tag === "algae" || tag.startsWith("vine") || tag === "pad")
        )
          mesh.visible &&= dist < 36;
        if (tag === "litter") mesh.visible &&= dist < 32;
        if (tag.startsWith("vine-"))
          mesh.visible &&=
            opt.vines &&
            (tag === "vine-arch"
              ? opt.arches
              : tag === "vine-giant"
                ? opt.colossal
                : !opt.colossal);
      }

      // Instant Normal <-> Giant Colossal cypress toggle
      for (const m of world.treesNormal) m.visible = m.visible && !opt.colossal;
      for (const m of world.crownsNormal)
        m.visible = m.visible && !opt.colossal && opt.leaves;
      for (const m of world.treesGiant) m.visible = m.visible && opt.colossal;
      for (const m of world.crownsGiant)
        m.visible = m.visible && opt.colossal && opt.leaves;

      if (!opt.arches) for (const m of world.archMeshes) m.visible = false;
      if (!opt.fallen) for (const m of world.fallenMeshes) m.visible = false;
      if (!opt.vines) for (const m of world.vineMeshes) m.visible = false;
      if (!opt.algae || opt.tide < -0.18) {
        for (const m of world.algaeMeshes) m.visible = false;
      }
      if (opt.tide < -0.08) {
        for (const m of world.pads) m.visible = false;
      }
    };

    cull(update ? (software ? 58 : 104) : software ? 54 : 78);
    water.visible = false;
    splineOverlay.group.visible = false;

    if (update) {
      if (software)
        for (const g of world.groups)
          if (
            g.tag.startsWith("vine") ||
            g.tag === "algae" ||
            g.tag === "pad" ||
            g.tag === "litter"
          )
            g.mesh.visible = false;
      car.root.visible = car.spray.visible = false;
      uniforms.depthPass.value = true;
      uniforms.shade.value = null;
      renderer.setRenderTarget(depth);
      renderer.render(scene, shadowCam);
      uniforms.shade.value = depth.depthTexture;
      uniforms.depthPass.value = false;
      car.root.visible = car.spray.visible = opt.driving;
    }

    if (
      dirty ||
      opt.driving ||
      move.lengthSq() > 0 ||
      keys.size ||
      tapped.size ||
      (!software && time % 0.9 < dt)
    ) {
      if (software) cull(36);
      mirrorCam.copy(cam);
      mirrorCam.position.y = 2 * opt.tide - p.y;
      const dir = cam.getWorldDirection(new V());
      dir.y *= -1;
      mirrorCam.up.set(0, -1, 0);
      mirrorCam.lookAt(dir.add(mirrorCam.position));
      vp(uniforms.mirrorVP.value, mirrorCam);
      uniforms.reflectPass.value = true;
      uniforms.mirror.value = null;
      renderer.setRenderTarget(reflection);
      renderer.setClearColor(0xb4d2c9);
      renderer.render(scene, mirrorCam);
      uniforms.reflectPass.value = false;
      uniforms.mirror.value = reflection.texture;
      drawMap();
      dirty = false;
      tapped.clear();
    }

    if (software) cull(74);
    water.visible = true;
    splineOverlay.group.visible = opt.splines;
    renderer.setRenderTarget(main);
    renderer.render(scene, cam);
    vp(uniforms.inverseVP.value, cam);
    uniforms.inverseVP.value.invert();
    renderer.setRenderTarget(null);
    renderer.render(final, ortho);

    if (software) {
      const g = gl as WebGL2RenderingContext;
      pending = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
      g.flush();
    }
    frame = requestAnimationFrame(tick);
  }

  manager.onLoad = () => {
    frame = requestAnimationFrame((now) => {
      tick(now);
      ready();
    });
  };

  return {
    routes: c.routes.map(({ id, name, color, kind, length }) => ({
      id,
      name,
      color,
      kind,
      length,
    })),
    reset,
    resetCar: () => car.resetToNearestRoute(),
    audio(enable: boolean) {
      if (enable) {
        sound ??= new Soundscape();
        sound.ctx.resume();
      } else {
        sound?.ctx.suspend();
      }
    },
    stick(x: number, y: number) {
      fly = y;
      strafe = x;
    },
    destroy() {
      manager.onLoad = () => {};
      cancelAnimationFrame(frame);
      events.abort();
      sound?.dispose();
      splineOverlay.dispose();
      car.dispose();
      for (const root of [scene, final]) {
        root.traverse((o) => {
          if (o instanceof T.Mesh) {
            o.geometry.dispose();
            if (Array.isArray(o.material))
              o.material.forEach((m) => m.dispose());
            else o.material.dispose();
            if (o instanceof T.InstancedMesh) o.dispose();
          }
        });
      }
      textures.forEach((t) => t.dispose());
      depth.dispose();
      main.dispose();
      reflection.dispose();
      renderer.dispose();
    },
  };
}

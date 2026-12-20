import * as T from "three";
import type { Course } from "./course";

// Editor-style 3D spline visualizer showing the multi-route split network converging on 1 exit,
// plus the winding river spline, control-point handles, drop ticks, and animated directional chevrons.
export function buildSplineOverlay(c: Course) {
  const root = new T.Group();
  root.name = "editor-splines";
  const disposables: { dispose: () => void }[] = [];

  const track = <X extends { dispose: () => void }>(item: X): X => {
    disposables.push(item);
    return item;
  };

  type FlowArrow = {
    mesh: T.Mesh;
    curve: T.CatmullRomCurve3;
    offset: number;
    speed: number;
    yLift: number;
  };
  const arrows: FlowArrow[] = [];

  const addSpline = (
    curve: T.CatmullRomCurve3,
    controlPoints: T.Vector3[],
    colorHex: string,
    tubeRadius: number,
    yLift: number,
    arrowCount: number,
    flowSpeed: number,
    showHandles: boolean,
  ) => {
    const color = new T.Color(colorHex);
    const sampleCount = Math.max(48, Math.round(curve.getLength() * 0.65));
    const raisedPts: T.Vector3[] = [];
    for (let i = 0; i <= sampleCount; i++) {
      const p = curve.getPointAt(i / sampleCount);
      const y = Math.max(0.22, c.height(p.x, p.z)) + yLift;
      raisedPts.push(new T.Vector3(p.x, y, p.z));
    }
    const raisedCurve = new T.CatmullRomCurve3(raisedPts, false, "centripetal");

    // Primary glowing editor tube
    const tubeGeo = track(
      new T.TubeGeometry(
        raisedCurve,
        Math.min(240, sampleCount * 2),
        tubeRadius,
        6,
        false,
      ),
    );
    const tubeMat = track(
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      }),
    );
    const tube = new T.Mesh(tubeGeo, tubeMat);
    tube.renderOrder = 10;
    root.add(tube);

    // Subtle crisp dark outline ribbon underneath for daytime readability
    const railPts = raisedPts.map((p) => new T.Vector3(p.x, p.y - 0.06, p.z));
    const railGeo = track(new T.BufferGeometry().setFromPoints(railPts));
    const railMat = track(
      new T.LineBasicMaterial({
        color: 0x061010,
        transparent: true,
        opacity: 0.65,
      }),
    );
    root.add(new T.Line(railGeo, railMat));

    if (showHandles) {
      const nodeGeo = track(new T.OctahedronGeometry(0.48, 0));
      const nodeMat = track(
        new T.MeshBasicMaterial({
          color: 0xffffff,
          depthWrite: false,
        }),
      );
      const ringGeo = track(new T.RingGeometry(0.58, 0.78, 16));
      const ringMat = track(
        new T.MeshBasicMaterial({
          color,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        }),
      );
      const tickPts: number[] = [];
      for (const cp of controlPoints) {
        const gh = c.height(cp.x, cp.z);
        const topY = Math.max(0.22, gh) + yLift;
        const node = new T.Mesh(nodeGeo, nodeMat);
        node.position.set(cp.x, topY, cp.z);
        node.renderOrder = 12;
        root.add(node);

        const halo = new T.Mesh(ringGeo, ringMat);
        halo.position.set(cp.x, topY + 0.01, cp.z);
        halo.rotation.x = -Math.PI / 2;
        halo.renderOrder = 11;
        root.add(halo);

        tickPts.push(cp.x, gh, cp.z, cp.x, topY, cp.z);
        const tangent = curve.getTangent(
          controlPoints.indexOf(cp) / (controlPoints.length - 1),
        );
        tickPts.push(
          cp.x - tangent.x * 1.35,
          topY,
          cp.z - tangent.z * 1.35,
          cp.x + tangent.x * 1.35,
          topY,
          cp.z + tangent.z * 1.35,
        );
      }
      const tickGeo = track(new T.BufferGeometry());
      tickGeo.setAttribute(
        "position",
        new T.Float32BufferAttribute(tickPts, 3),
      );
      const tickMat = track(
        new T.LineDashedMaterial({
          color,
          dashSize: 0.25,
          gapSize: 0.15,
          transparent: true,
          opacity: 0.65,
        }),
      );
      const ticks = new T.LineSegments(tickGeo, tickMat);
      ticks.computeLineDistances();
      root.add(ticks);
    }

    // Animated directional chevron cones pointing downstream / toward EXIT
    const coneGeo = track(
      new T.ConeGeometry(tubeRadius * 4.2, tubeRadius * 11, 4),
    );
    coneGeo.rotateX(Math.PI / 2);
    const coneMat = track(
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      }),
    );
    for (let i = 0; i < arrowCount; i++) {
      const mesh = new T.Mesh(coneGeo, coneMat);
      mesh.renderOrder = 13;
      root.add(mesh);
      arrows.push({
        mesh,
        curve: raisedCurve,
        offset: i / arrowCount,
        speed: flowSpeed,
        yLift: 0.14,
      });
    }
  };

  for (const rt of c.routes) {
    addSpline(
      rt.curve,
      rt.controlPoints,
      rt.color,
      rt.kind === "main" ? 0.12 : rt.kind === "cutoff" ? 0.08 : 0.1,
      rt.kind === "cutoff" ? 0.75 : 0.89,
      Math.max(4, Math.round(rt.length / 26)),
      0.032 / Math.max(0.5, rt.length / 180),
      true,
    );
  }

  // Winding river spline in cyan-teal
  addSpline(
    c.riverCurve,
    c.riverCurve.points,
    "#22d3ee",
    0.1,
    0.9,
    7,
    0.025,
    true,
  );

  // START ring & vertical guide pole
  const startY = Math.max(0.25, c.height(c.startPos.x, c.startPos.z));
  const startRingGeo = track(new T.TorusGeometry(3.4, 0.14, 8, 32));
  const startRingMat = track(new T.MeshBasicMaterial({ color: 0x4ade80 }));
  const startRing = new T.Mesh(startRingGeo, startRingMat);
  startRing.rotation.x = Math.PI / 2;
  startRing.position.set(c.startPos.x, startY + 0.4, c.startPos.z);
  root.add(startRing);

  // EXIT beacon pillar + pulsing ring (single convergence point for all routes!)
  const exitY = Math.max(0.25, c.height(c.exitPos.x, c.exitPos.z));
  const exitRingGeo = track(new T.TorusGeometry(4.6, 0.2, 8, 36));
  const exitRingMat = track(new T.MeshBasicMaterial({ color: 0xffb347 }));
  const exitRing = new T.Mesh(exitRingGeo, exitRingMat);
  exitRing.rotation.x = Math.PI / 2;
  exitRing.position.set(c.exitPos.x, exitY + 0.5, c.exitPos.z);
  root.add(exitRing);

  const beaconGeo = track(new T.CylinderGeometry(0.28, 0.52, 42, 12, 1, true));
  const beaconMat = track(
    new T.MeshBasicMaterial({
      color: 0xffb347,
      transparent: true,
      opacity: 0.22,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  );
  const beacon = new T.Mesh(beaconGeo, beaconMat);
  beacon.position.set(c.exitPos.x, exitY + 21, c.exitPos.z);
  root.add(beacon);

  const pole = new T.Mesh(
    beaconGeo,
    track(
      new T.MeshBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.21,
        depthWrite: false,
      }),
    ),
  );
  pole.position.set(c.startPos.x - 3.4, startY + 10.5, c.startPos.z);
  pole.scale.set(0.5, 0.5, 0.5);
  root.add(pole);
  for (const [label, pt] of [
    ["START", c.startPos],
    ["EXIT", c.exitPos],
  ] as const) {
    const board = document.createElement("canvas");
    board.width = 256;
    board.height = 72;
    const ctx = board.getContext("2d")!;
    ctx.fillStyle = "#0d191e";
    ctx.fillRect(0, 0, 256, 72);
    ctx.fillStyle = label === "START" ? "#4ade80" : "#ffb347";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, 128, 53);
    const sign = new T.Sprite(
      track(new T.SpriteMaterial({ map: track(new T.CanvasTexture(board)) })),
    );
    sign.position.set(
      pt.x - (label === "START" ? 3.4 : 0),
      label === "START" ? 2.95 : 9,
      pt.z,
    );
    sign.scale.set(2.1, 0.59, 1);
    root.add(sign);
  }
  const lookTmp = new T.Vector3();
  const update = (time: number, visible: boolean) => {
    root.visible = visible;
    if (!visible) return;
    for (const a of arrows) {
      const u = (a.offset + time * a.speed) % 1;
      const p = a.curve.getPointAt(u);
      const t = a.curve.getTangentAt(u);
      a.mesh.position.set(p.x, p.y + a.yLift, p.z);
      lookTmp.copy(a.mesh.position).add(t);
      a.mesh.lookAt(lookTmp);
    }
    const pulse = 1 + 0.08 * Math.sin(time * 3.2);
    exitRing.scale.set(pulse, pulse, 1);
  };

  const dispose = () => {
    for (const d of disposables) d.dispose();
  };

  return { group: root, update, dispose };
}

import { marks, metals, type Design } from "./design";
const pi = Math.PI,
  tau = pi * 2;
function canvas(n: number) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  return c;
}
function die(d: Design, n: number) {
  const c = canvas(n),
    g = c.getContext("2d", { willReadFrequently: true })!;
  g.scale(n / 1000, n / 1000);
  g.translate(500, 500);
  g.fillStyle = g.strokeStyle = "#fff";
  g.textBaseline = "middle";
  g.textAlign = "center";
  function ring(r: number, w: number, a = 0, b = tau) {
    g.beginPath();
    g.arc(0, 0, r, a, b);
    g.lineWidth = w;
    g.stroke();
  }
  function dot(x: number, y: number, r: number) {
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    g.fill();
  }
  if (d.border !== "None") {
    ring(374, 5);
    if (d.border === "Double ring") ring(385, 2.8);
    if (d.border === "Beaded")
      for (let i = 0; i < 144; i++)
        dot(
          386 * Math.cos((i * tau) / 144),
          386 * Math.sin((i * tau) / 144),
          4,
        );
  }
  function type(
    str: string,
    y: number,
    size: number,
    spacing: number,
    width: number,
    arc = 0,
    weight = 600,
  ) {
    if (!str) return;
    const family =
      d.font === "Classic"
        ? "Georgia,serif"
        : d.font === "Technical"
          ? "monospace"
          : "Arial,sans-serif";
    g.font = `${weight} ${size}px ${family}`;
    const chars = Array.from(str);
    const widths = chars.map((l) => g.measureText(l).width);
    const len =
        widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1),
      s = Math.min(1, width / len);
    let x = -len / 2;
    chars.forEach((l, i) => {
      g.save();
      const pos = (x + widths[i] / 2) * s;
      if (arc) {
        g.rotate(pos / arc);
        g.translate(0, -arc);
      } else g.translate(pos, y);
      g.scale(s, s);
      g.fillText(l, 0, size * 0.035);
      g.restore();
      x += widths[i] + spacing;
    });
  }
  type(d.top, 0, 62, 24, 1000, 433);
  type(d.bottom, 0, 49, 10, 1080, -433);
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side, 1);
    g.translate(433, 0);
    if (d.accent === "Star")
      g.fill(
        new Path2D("M0 -30 Q4 -6 25 0 Q4 5 0 30 Q-4 5 -25 0 Q-4 -6 0 -30Z"),
      );
    if (d.accent === "Diamond") g.fill(new Path2D("M0 -22L18 0 0 22 -18 0Z"));
    if (d.accent === "Dot") dot(0, 0, 11);
    if (d.accent !== "None") {
      dot(-3, 52, 4.5);
      dot(-3, -52, 4.5);
    }
    g.restore();
    if (d.lines) {
      const a = side === 1 ? 0 : pi;
      ring(433, 3, a - 0.34, a - 0.178);
      ring(433, 3, a + 0.178, a + 0.34);
      if (d.year) {
        const x = Math.max(87, Math.min(160, d.year.length * 20));
        g.fillRect(side * x, 239, side * 65, 3);
      }
    }
  }
  type(d.center, 154, 79, 13, 490, 0, 700);
  type(d.year, 241, 40, 7, 265);
  const scale = d.size * 0.032;
  g.save();
  g.translate(0, d.center ? -82 : d.year ? -50 : 0);
  g.scale(scale, scale);
  g.translate(-50, -50);
  g.fill(new Path2D(marks[d.mark]));
  g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const sharp = g.getImageData(0, 0, n, n).data;
  const temp = canvas(n).getContext("2d", { willReadFrequently: true })!;
  function blur(r: number) {
    temp.clearRect(0, 0, n, n);
    temp.filter = `blur(${(r * n) / 1000}px)`;
    temp.drawImage(c, 0, 0);
    return temp.getImageData(0, 0, n, n).data;
  }
  return { sharp, soft: blur(1.65), shadow: blur(4) };
}
function palette(index: number) {
  const colors = metals[index].colors.map((h) =>
    [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)),
  );
  return Array.from({ length: 1024 }, (_, i) => {
    const v = (i / 1024) * 7,
      a = Math.floor(v);
    return colors[a].map((c, k) => c + (colors[a + 1][k] - c) * (v - a));
  });
}
const clamp = (x: number) => Math.max(0, Math.min(1023, (x * 1023) | 0));
let cache:
  { design: Design; size: number; maps: ReturnType<typeof die> } | undefined;
function surface(d: Design, n: number, angle: number, tilt: number) {
  if (!cache || cache.design !== d || cache.size !== n)
    cache = { design: d, size: n, maps: die(d, n) };
  const { sharp, soft, shadow } = cache.maps,
    c = canvas(n),
    g = c.getContext("2d", { willReadFrequently: true })!,
    image = g.createImageData(n, n),
    data = image.data,
    pal = palette(d.metal),
    k = n / 1000,
    raised = d.style === "Raised" ? 1 : -1;
  const grain =
      d.finish === "Polished" ? 0.27 : d.finish === "Matte" ? 1.35 : 1,
    shine = d.finish === "Matte" ? 0.57 : d.finish === "Polished" ? 1.24 : 1;
  const light = angle * 0.67 + tilt * 0.5 - 0.17,
    co = Math.cos(light),
    si = Math.sin(light),
    step = Math.max(1, Math.round(k)),
    off = (Math.round(k * 4) * (n + 0.55)) | 0;
  let seed = 1234;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    return seed / 4294967296;
  }
  const brush = Float32Array.from(
    { length: 4000 },
    () => rand() * 0.058 * grain,
  );
  // Studio reflections change slowly across the surface; interpolate them independently of the fine die relief.
  const grid = 161,
    plane = grid * grid,
    lights = new Float32Array(plane * 3);
  for (let j = 0; j < grid; j++)
    for (let i = 0; i < grid; i++) {
      const x = (i - 80) / 80,
        y = (j - 80) / 80,
        u = x * co - y * si,
        v = y * co + x * si,
        t = Math.atan2(v, u),
        rad = Math.sqrt(x * x + y * y),
        q = j * grid + i;
      lights[q] =
        0.47 +
        shine *
          (0.155 * Math.sin(u * 5.5 + v * 2.7 - 0.52) +
            0.065 * u -
            0.064 * v +
            0.12 * Math.cos(2 * t + 1.32) * rad +
            0.064 * Math.cos(4 * t - 1.4) * rad +
            0.056 * Math.sin(11 * u + 4 * v));
      lights[q + plane] =
        0.522 +
        shine *
          (0.19 * Math.cos(2 * t + 1.15) +
            0.095 * Math.sin(t * 3 + 0.6) -
            0.105 * Math.sin(t) +
            0.042 * Math.sin(7 * t));
      lights[q + 2 * plane] =
        0.698 +
        shine *
          (0.092 * Math.sin(6 * u + 3 * v + 0.3) -
            0.105 * v +
            0.068 * Math.cos(3 * u - 4 * v) +
            0.045 * Math.sin(t * 5) * rad);
    }
  function lightAt(q: number, tx: number, ty: number) {
    return (
      (lights[q] * (1 - tx) + lights[q + 1] * tx) * (1 - ty) +
      (lights[q + grid] * (1 - tx) + lights[q + grid + 1] * tx) * ty
    );
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) / k - 500,
        y = (j + 0.5) / k - 500,
        r = Math.sqrt(x * x + y * y);
      if (r > 500) continue;
      const idx = (j * n + i) * 4 + 3,
        rim = r > 380 && d.border !== "None";
      const gx = ((i + 0.5) * 160) / n,
        gy = ((j + 0.5) * 160) / n,
        tx = gx - (gx | 0),
        ty = gy - (gy | 0),
        q = (gy | 0) * grid + (gx | 0);
      let b = lightAt(q + (rim ? plane : 0), tx, ty);
      const noise =
        (rand() + rand()) * 0.075 * grain +
        brush[(r * 6) | 0] * (d.finish === "Brushed" ? 1 : 0.15);
      b += noise;
      if (r > 473) {
        const t = Math.atan2(y, x) + light,
          l = Math.sin(t + 0.78);
        b =
          r < 478
            ? b - (r - 473) * 0.046
            : r < 481
              ? 0.42 + 0.4 * l
              : r < 484
                ? 0.21 + 0.13 * l
                : r < 490
                  ? 0.57 - 0.44 * l
                  : r < 495
                    ? 0.71 + 0.16 * Math.sin(4 * t) + noise
                    : r < 498
                      ? 0.62 + 0.35 * l
                      : 0.31 - 0.24 * l;
      } else if (r > 357 && r < 374 && d.border !== "None")
        b -= (r - 357) * 0.009;
      const h = sharp[idx] / 255;
      if (soft[idx] || shadow[idx] || h || shadow[idx - 4 * off]) {
        const dx = (soft[idx + 4 * step] - soft[idx - 4 * step]) / 255,
          dy = (soft[idx + 4 * n * step] - soft[idx - 4 * n * step]) / 255;
        const slope = (dx * 0.79 + dy * 1.07) * raised,
          grad = Math.sqrt(dx * dx + dy * dy);
        const face = lightAt(q + 2 * plane, tx, ty) + noise * 0.66;
        const shade =
          ((shadow[idx - 4 * off] || 0) * 0.27 + shadow[idx] * 0.26) / 255;
        b =
          b * (1 - h) +
          h * (raised > 0 ? face : face - 0.27) -
          (1 - h) * shade * (raised > 0 ? 1 : 0.45);
        if (grad > 0.018) {
          const m = Math.min(1, grad * 4);
          b =
            b * (1 - m) +
            m * (0.46 + slope * 1.4 + 0.12 * Math.sin(14 * grad) + noise);
        }
      }
      const rgb = pal[clamp(b)];
      data[idx - 3] = rgb[0];
      data[idx - 2] = rgb[1];
      data[idx - 1] = rgb[2];
      data[idx] = Math.min(255, (500 - r) * k * 255);
    }
  g.putImageData(image, 0, 0);
  return c;
}
export type Pose = { angle: number; tilt: number; zoom: number };
export const start: Pose = { angle: 0.32, tilt: 0.14, zoom: 100 };
export function render(
  c: HTMLCanvasElement,
  d: Design,
  p: Pose,
  quality: number,
  exporting = false,
) {
  const { angle, tilt } = p,
    z = Math.cos(angle) * Math.cos(tilt),
    ax = Math.sin(angle),
    ay = -Math.sin(tilt) * Math.cos(angle),
    length = Math.hypot(ax, ay),
    a = Math.atan2(ay, ax),
    depth = length * 86;
  const n = quality;
  c.width = c.height = n;
  const g = c.getContext("2d", { willReadFrequently: true })!,
    s = n / (exporting ? 1110 : 1210);
  g.translate(n / 2, n / 2);
  g.scale(s, s);
  g.rotate(a);
  const pal = palette(d.metal);
  const side = (t: number, w: number) =>
    [Math.abs(z) * 500 * Math.cos(t) + w, 500 * Math.sin(t)] as const;
  const count = quality < 800 ? 620 : 1760;
  for (let i = 0; i < count; i++) {
    const t = pi / 2 + (i * pi) / count,
      t2 = t + (pi / count) * 1.7,
      w = depth / 2;
    const wave = Math.sin((t + a) * 208),
      rib =
        d.edge === "Reeded"
          ? wave > 0.68
            ? 0.23
            : wave < -0.18
              ? -0.21
              : 0.012
          : d.edge === "Faceted"
            ? 0.14 * Math.sin((t + a) * 44)
            : 0;
    const light =
      0.37 + 0.135 * Math.cos(6 * t + 2 * a) + 0.1 * Math.sin(3 * t) + rib;
    g.beginPath();
    g.moveTo(...side(t, -w));
    g.lineTo(...side(t, w + 1));
    g.lineTo(...side(t2, w + 1));
    g.lineTo(...side(t2, -w));
    g.fillStyle = `rgb(${pal[clamp(light)].join(",")})`;
    g.fill();
  }
  g.translate(depth / 2, 0);
  g.scale(Math.abs(z), 1);
  g.rotate(-a);
  const face = surface(d, quality, angle, tilt);
  g.imageSmoothingQuality = "high";
  g.drawImage(face, -500, -500, 1000, 1000);
}

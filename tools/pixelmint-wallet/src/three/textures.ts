import * as THREE from 'three';

/* All artwork in PIXELMINT is drawn procedurally at runtime — no image assets. */

function canvas(size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void): THREE.CanvasTexture {
  return canvasRect(size, size, (ctx, w, h) => draw(ctx, Math.min(w, h)));
}

function canvasRect(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** 8×8 pixel-grid "P" glyph, centred on the canvas. */
function pixelP(ctx: CanvasRenderingContext2D, s: number, px: number, color: string) {
  const rows = ['01110', '10001', '10001', '11110', '10000', '10000', '10000', '10000'];
  const w = rows[0].length;
  const h = rows.length;
  const cell = px;
  const ox = s / 2 - (w * cell) / 2;
  const oy = s / 2 - (h * cell) / 2;
  ctx.fillStyle = color;
  rows.forEach((row, y) => {
    row.split('').forEach((v, x) => {
      if (v === '1') ctx.fillRect(ox + x * cell, oy + y * cell, cell - Math.max(1, cell * 0.12), cell - Math.max(1, cell * 0.12));
    });
  });
}

function arcText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, r: number, start: number, end: number, size: number, color: string) {
  ctx.fillStyle = color;
  ctx.font = `600 ${size}px "DejaVu Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = [...text];
  const span = end - start;
  chars.forEach((ch, i) => {
    const a = start + (span * i) / Math.max(1, chars.length - 1);
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
}

/** Obverse face of the Pixel Coin. */
export function coinFaceTexture(tint = '#E9B949'): THREE.CanvasTexture {
  return canvas(512, (ctx, s) => {
    const g = ctx.createRadialGradient(s * 0.38, s * 0.34, s * 0.05, s / 2, s / 2, s / 2);
    g.addColorStop(0, '#FBE7B4');
    g.addColorStop(0.45, tint);
    g.addColorStop(1, '#8A6520');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    // brushed rings
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    for (let r = s * 0.12; r < s * 0.5; r += 7) {
      ctx.beginPath();
      ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // rim
    ctx.strokeStyle = 'rgba(60,40,8,0.75)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, s * 0.46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,244,214,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, s * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    // tick marks
    ctx.fillStyle = 'rgba(58,40,8,0.6)';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const r1 = s * 0.435;
      const len = i % 5 === 0 ? 16 : 8;
      ctx.save();
      ctx.translate(s / 2, s / 2);
      ctx.rotate(a);
      ctx.fillRect(r1, -1.5, len, 3);
      ctx.restore();
    }

    // pixel P
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 10;
    pixelP(ctx, s, 22, '#2B1E06');
    ctx.restore();

    arcText(ctx, 'PIXEL COIN', s / 2, s / 2, s * 0.34, Math.PI * 1.22, Math.PI * 1.78, 26, '#31230A');
    arcText(ctx, '100 CORN', s / 2, s / 2, s * 0.34, Math.PI * 0.22, Math.PI * 0.78, 26, '#31230A');
  });
}

/** Reeded edge strip for coin sides. */
export function coinEdgeTexture(): THREE.CanvasTexture {
  const tex = canvas(256, (ctx, s) => {
    ctx.fillStyle = '#C79A3C';
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 6) {
      ctx.fillStyle = x % 12 === 0 ? 'rgba(60,40,8,0.55)' : 'rgba(255,240,200,0.35)';
      ctx.fillRect(x, 0, 3, s);
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
  return tex;
}

/** Brushed metal for mint bars, engraved with the hallmark. */
export function barTexture(base: string, hallmark: string, accent = '#1B1509'): THREE.CanvasTexture {
  return canvas(512, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, shade(base, 26));
    g.addColorStop(0.5, base);
    g.addColorStop(1, shade(base, -22));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    // brushed streaks
    for (let i = 0; i < 420; i++) {
      const y = Math.random() * s;
      ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.07})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(s, y + (Math.random() - 0.5) * 6);
      ctx.stroke();
    }

    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, s - 36, s - 36);

    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.font = '700 64px "DejaVu Sans", sans-serif';
    ctx.fillText(hallmark, s / 2, s / 2 + 6);
    ctx.font = '600 30px "DejaVu Sans", sans-serif';
    ctx.fillText('PX MINT · 999', s / 2, s / 2 + 58);
    ctx.font = '500 24px "DejaVu Sans", sans-serif';
    ctx.fillText('PIXELMINT', s / 2, s - 54);
  });
}

/** Payment card face, drawn from the card definition. */
export function cardFaceTexture(opts: {
  from: string;
  to: string;
  ink: string;
  name: string;
  kind: string;
  last4: string;
  balance: string;
  back?: boolean;
}): THREE.CanvasTexture {
  const tex = canvasRect(1024, 645, (ctx, w, h) => {
    (() => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, opts.from);
    g.addColorStop(1, opts.to);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // diagonal sheen
    const sheen = ctx.createLinearGradient(0, h, w, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.48, 'rgba(255,255,255,0.10)');
    sheen.addColorStop(0.52, 'rgba(255,255,255,0.02)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // faint pixel grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    if (opts.back) {
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(0, h * 0.2, w, h * 0.24);
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fillRect(w * 0.07, h * 0.5, w * 0.6, h * 0.09);
      ctx.fillStyle = opts.ink;
      ctx.font = '600 34px "DejaVu Sans", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('CVV •••', w * 0.93, h * 0.575);
      ctx.textAlign = 'left';
      ctx.font = '500 26px "DejaVu Sans", sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillText('PIXELMINT · ACCEPTED ACROSS THE CIRCUIT', w * 0.07, h * 0.82);
      return;
    }

    // chip
    const cx = w * 0.08;
    const cy = h * 0.36;
    const cw = w * 0.13;
    const ch = h * 0.19;
    const chip = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
    chip.addColorStop(0, '#F4D98B');
    chip.addColorStop(0.5, '#C9A64B');
    chip.addColorStop(1, '#8C6D28');
    ctx.fillStyle = chip;
    roundRect(ctx, cx, cy, cw, ch, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,30,5,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + cw * 0.35, cy);
    ctx.lineTo(cx + cw * 0.35, cy + ch);
    ctx.moveTo(cx + cw * 0.68, cy);
    ctx.lineTo(cx + cw * 0.68, cy + ch);
    ctx.moveTo(cx, cy + ch * 0.5);
    ctx.lineTo(cx + cw, cy + ch * 0.5);
    ctx.stroke();

    // contactless arcs
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 5;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(cx + cw + 26, cy + ch / 2, 14 * i, -Math.PI * 0.36, Math.PI * 0.36);
      ctx.stroke();
    }

    // brand
    ctx.fillStyle = opts.ink;
    ctx.font = '700 46px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('PIXELMINT', w - 56, 96);

    // number
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = '600 58px "DejaVu Sans", sans-serif';
    ctx.fillText(`••••  ••••  ••••  ${opts.last4}`, w * 0.08, h * 0.78);

    // holder + balance
    ctx.font = '500 30px "DejaVu Sans", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText(opts.name.toUpperCase(), w * 0.08, h * 0.93);
    ctx.textAlign = 'right';
    ctx.fillStyle = opts.ink;
    ctx.font = '700 36px "DejaVu Sans", sans-serif';
    ctx.fillText(opts.balance, w - 56, h * 0.93);
    })();
    // round the card corners into transparency
    ctx.globalCompositeOperation = 'destination-in';
    roundRect(ctx, 6, 6, w - 12, h - 12, 46);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  });
  return tex;
}

/** Soft studio floor with a faint grid. */
export function floorTexture(): THREE.CanvasTexture {
  const tex = canvas(512, (ctx, s) => {
    ctx.fillStyle = '#0A0C10';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(120,150,200,0.10)';
    ctx.lineWidth = 2;
    const step = s / 8;
    for (let i = 0; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * step);
      ctx.lineTo(s, i * step);
      ctx.stroke();
    }
    const glow = ctx.createRadialGradient(s / 2, s / 2, s * 0.05, s / 2, s / 2, s * 0.62);
    glow.addColorStop(0, 'rgba(233,185,73,0.16)');
    glow.addColorStop(1, 'rgba(233,185,73,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, s, s);
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function shade(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + amt);
  const g = clamp(((n >> 8) & 0xff) + amt);
  const b = clamp((n & 0xff) + amt);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

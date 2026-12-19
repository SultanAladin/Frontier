/**
 * Cool Minimal Ergonomic Pixel Logo renderer.
 * Draws an iconic isometric stepped pixel monogram 'P' with an internal diamond square cutout.
 * Used on the Square-Bore Coins, Hex Credit Ingots, Bullion Notes, and Luxury Metal Cards.
 */
export function drawPixelLogo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  opts: {
    color?: string;
    shadowColor?: string;
    strokeColor?: string;
    isBump?: boolean;
  } = {}
) {
  const s = size / 100; // Normalized to 100x100
  const color = opts.isBump ? '#ffffff' : (opts.color || '#fce28a');
  const shadow = opts.isBump ? '#111111' : (opts.shadowColor || 'rgba(28, 20, 4, 0.6)');
  const stroke = opts.isBump ? '#ffffff' : (opts.strokeColor || '#d4af37');

  ctx.save();
  ctx.translate(cx, cy);

  // Pixel grid unit (each square block is 16x16 units)
  const u = 16 * s;
  const halfU = u / 2;

  // Pixel grid coordinate map for the ergonomic 'P' symbol:
  // [col, row] in [-2..2, -2.5..2.5]
  const pixelBlocks: [number, number][] = [
    // Left vertical stem (3 stepped pixels)
    [-1.5, -2],
    [-1.5, -1],
    [-1.5, 0],
    [-1.5, 1],
    [-1.5, 2],
    // Top horizontal bar
    [-0.5, -2],
    [0.5, -2],
    [1.5, -2],
    // Right curved cap
    [1.5, -1],
    [1.5, 0],
    // Middle crossbar closing the 'P'
    [0.5, 0],
    [-0.5, 0],
    // Stepped ergonomic accent dot inside the loop
    [0, -1],
  ];

  // 1. Draw subtle drop shadow first if not bump
  if (!opts.isBump && opts.shadowColor) {
    ctx.fillStyle = shadow;
    for (const [col, row] of pixelBlocks) {
      const x = col * u - halfU + 2 * s;
      const y = row * u - halfU + 3 * s;
      ctx.fillRect(x, y, u - 1 * s, u - 1 * s);
    }
  }

  // 2. Draw solid pixel blocks
  ctx.fillStyle = color;
  for (const [col, row] of pixelBlocks) {
    const x = col * u - halfU;
    const y = row * u - halfU;
    ctx.fillRect(x, y, u - 1.2 * s, u - 1.2 * s);
  }

  // 3. Draw high-precision micro-chamfer / bevel stroke
  if (!opts.isBump) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2 * s;
    for (const [col, row] of pixelBlocks) {
      const x = col * u - halfU;
      const y = row * u - halfU;
      ctx.strokeRect(x, y, u - 1.2 * s, u - 1.2 * s);
    }

    // Specular corner glint on top-left pixel
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-1.5 * u - halfU + 1, -2 * u - halfU + 1, 3 * s, 3 * s);
  }

  ctx.restore();
}

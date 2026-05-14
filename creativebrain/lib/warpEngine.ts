export interface WarpStar {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: [number, number, number];
}

export function initWarpStars(count: number): WarpStar[] {
  return Array.from({ length: count }, () => createWarpStar());
}

function createWarpStar(): WarpStar {
  const r = Math.random();
  const colors: [number, number, number][] = [
    [124, 111, 245],
    [45, 212, 160],
    [255, 255, 255],
  ];
  const color = colors[Math.floor(Math.random() * 3)] ?? colors[0]!;
  return {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: 0.2 + r * 0.8,
    pz: 0.2 + r * 0.8,
    color,
  };
}

export function getWarpSpeed(prog: number): number {
  if (prog < 0.12) return prog / 0.12;
  if (prog < 0.75) return 1.0;
  return 1 - (prog - 0.75) / 0.25;
}

export function drawWarp(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  stars: WarpStar[],
  speed: number,
  _prog: number
) {
  const FOV = Math.min(W, H) * 0.55;
  const cx = W / 2;
  const cy = H / 2;
  const motionAlpha = 0.35 + speed * 0.45;

  ctx.fillStyle = `rgba(4,5,14,${motionAlpha})`;
  ctx.fillRect(0, 0, W, H);

  const ZSTEP = speed * 0.022 + 0.001;

  for (const s of stars) {
    s.pz = s.z;
    s.z -= ZSTEP;
    if (s.z <= 0) {
      Object.assign(s, createWarpStar());
      continue;
    }

    const sx = (s.x / s.z) * FOV + cx;
    const sy = (s.y / s.z) * FOV + cy;
    const px = (s.x / s.pz) * FOV + cx;
    const py = (s.y / s.pz) * FOV + cy;
    const [r, g, b] = s.color;
    const alpha = Math.min(1, (1 - s.z) * 1.5);

    const trail = ctx.createLinearGradient(px, py, sx, sy);
    trail.addColorStop(0, `rgba(${r},${g},${b},0)`);
    trail.addColorStop(1, `rgba(${r},${g},${b},${alpha * 0.8})`);
    ctx.strokeStyle = trail;
    ctx.lineWidth = Math.max(0.5, (1 - s.z) * 2.5);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    if (s.z < 0.35) {
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chromatic aberration
    if (speed > 0.5) {
      const ca = alpha * 0.25;
      ctx.strokeStyle = `rgba(255,60,120,${ca})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(px + 2, py);
      ctx.lineTo(sx + 2, sy);
      ctx.stroke();
      ctx.strokeStyle = `rgba(60,210,255,${ca})`;
      ctx.beginPath();
      ctx.moveTo(px - 2, py);
      ctx.lineTo(sx - 2, sy);
      ctx.stroke();
    }
  }

  // Grid lines
  if (speed > 0.1) {
    const lineCount = 8;
    for (let i = 0; i < lineCount; i++) {
      const angle = (i / lineCount) * Math.PI * 2;
      ctx.strokeStyle = `rgba(45,212,160,${speed * 0.18})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * Math.max(W, H), cy + Math.sin(angle) * Math.max(W, H));
      ctx.stroke();
    }
  }

}

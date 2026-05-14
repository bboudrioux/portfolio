export interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

export interface Nebula {
  x: number;
  y: number;
  r: number;
  color: string;
  dx: number;
  dy: number;
}

export interface CircuitNode {
  x: number;
  y: number;
  dx: number;
  dy: number;
}

export interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

export function initStars(W: number, H: number, count: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.3 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    speed: 0.002 + Math.random() * 0.004,
  }));
}

export function initNebulas(W: number, H: number): Nebula[] {
  const colors = [
    'rgba(124,111,245,0.06)',
    'rgba(45,212,160,0.05)',
    'rgba(124,111,245,0.04)',
    'rgba(45,212,160,0.04)',
    'rgba(80,60,200,0.05)',
  ];
  return Array.from({ length: 5 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 120 + Math.random() * 180,
    color: colors[i] ?? colors[0]!,
    dx: (Math.random() - 0.5) * 0.06,
    dy: (Math.random() - 0.5) * 0.06,
  }));
}

export function initCircuitNodes(W: number, H: number): CircuitNode[] {
  return Array.from({ length: 18 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
  }));
}

export function initMeteors(W: number, H: number): Meteor[] {
  return Array.from({ length: 3 }, () => spawnMeteor(W, H));
}

export function spawnMeteor(W: number, _H: number): Meteor {
  const angle = -0.4 + Math.random() * 0.3;
  const speed = 3 + Math.random() * 4;
  return {
    x: -50 + Math.random() * (W + 100),
    y: -80,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed + speed * 0.8,
    len: 60 + Math.random() * 80,
    alpha: 0.5 + Math.random() * 0.4,
  };
}

export function drawSpace(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  stars: Star[],
  nebulas: Nebula[],
  nodes: CircuitNode[],
  meteors: Meteor[]
) {
  ctx.clearRect(0, 0, W, H);

  // Nebulas
  for (const n of nebulas) {
    const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    grad.addColorStop(0, n.color);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();

    n.x += n.dx;
    n.y += n.dy;
    if (n.x < -n.r || n.x > W + n.r) n.dx *= -1;
    if (n.y < -n.r || n.y > H + n.r) n.dy *= -1;
  }

  // Circuit nodes connections
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]!;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]!;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) {
        const alpha = (1 - d / 110) * 0.15;
        const color = d < 100 ? `rgba(124,111,245,${alpha})` : `rgba(45,212,160,${alpha})`;
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(124,111,245,0.4)';
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.2, 0, Math.PI * 2);
    ctx.fill();
    a.x += a.dx;
    a.y += a.dy;
    if (a.x < 0 || a.x > W) a.dx *= -1;
    if (a.y < 0 || a.y > H) a.dy *= -1;
  }

  // Stars
  for (const s of stars) {
    const glow = 0.4 + 0.6 * Math.sin(t * s.speed + s.phase);
    ctx.globalAlpha = 0.3 + glow * 0.7;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.r > 1.4) {
      ctx.globalAlpha = glow * 0.3;
      ctx.strokeStyle = 'rgba(200,200,255,0.6)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(s.x - s.r * 3, s.y);
      ctx.lineTo(s.x + s.r * 3, s.y);
      ctx.moveTo(s.x, s.y - s.r * 3);
      ctx.lineTo(s.x, s.y + s.r * 3);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Meteors
  for (const m of meteors) {
    const grad = ctx.createLinearGradient(
      m.x - m.vx * m.len, m.y - m.vy * m.len,
      m.x, m.y
    );
    grad.addColorStop(0, 'rgba(200,190,255,0)');
    grad.addColorStop(1, `rgba(220,210,255,${m.alpha})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(m.x - m.vx * m.len * 0.1, m.y - m.vy * m.len * 0.1);
    ctx.lineTo(m.x, m.y);
    ctx.stroke();
    m.x += m.vx;
    m.y += m.vy;
  }
}

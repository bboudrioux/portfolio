'use client';

import { useEffect, useRef } from 'react';
import { useLang } from '@/hooks/useLang';

const CARDS = [
  {
    title: 'DevOps & Orchestration',
    icon: '⚙️',
    color: 'var(--pl)',
    colorRgb: '168,156,247',
    span: 2,
    pills: ['Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'CI/CD', 'GitLab'],
  },
  {
    title: 'Cloud Computing',
    icon: '☁️',
    color: 'var(--teal)',
    colorRgb: '45,212,160',
    span: 1,
    pills: ['AWS', 'OVH Cloud', 'IAM / Security', 'VPC / Networking'],
  },
  {
    title: 'Observabilité & Outils',
    icon: '📊',
    color: 'var(--amber)',
    colorRgb: '239,159,39',
    span: 2,
    pills: ['Elasticsearch', 'SonarQube', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Linux', 'Git'],
  },
  {
    title: 'Développement',
    icon: '💻',
    color: 'var(--pl)',
    colorRgb: '168,156,247',
    span: 1,
    pills: ['React JS', 'Next.js', 'TypeScript', 'NestJS', 'Node.js'],
  },
] as const;

const RADAR_WORDS = [
  'Kubernetes', 'Docker', 'AWS', 'React', 'TypeScript',
  'NestJS', 'Terraform', 'Helm', 'Prometheus', 'Grafana',
  'Loki', 'GitLab', 'Redis', 'PostgreSQL', 'Next.js',
  'Ansible', 'Node.js', 'OVH', 'Prisma', 'ArgoCD',
];

const RADAR_COLORS = ['124,111,245', '45,212,160', '239,159,39'];

interface WordState {
  x: number; y: number; dx: number; dy: number;
  size: number; color: string; opacity: number; text: string;
}

export default function SkillCards() {
  const t = useLang();
  const radarRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const wordsRef = useRef<WordState[]>([]);

  useEffect(() => {
    const canvas = radarRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    function init() {
      const W = canvas!.offsetWidth;
      const H = canvas!.offsetHeight;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      ctx!.scale(dpr, dpr);

      wordsRef.current = RADAR_WORDS.map((text) => ({
        text,
        x: Math.random() * W,
        y: Math.random() * H,
        dx: (Math.random() - 0.5) * 0.0016,
        dy: (Math.random() - 0.5) * 0.0016,
        size: 12 + Math.random() * 8,
        color: RADAR_COLORS[Math.floor(Math.random() * RADAR_COLORS.length)],
        opacity: 0.18 + Math.random() * 0.28,
      }));
    }

    function draw() {
      const W = canvas!.offsetWidth;
      const H = canvas!.offsetHeight;
      ctx!.clearRect(0, 0, W, H);

      for (const w of wordsRef.current) {
        w.x += w.dx * W;
        w.y += w.dy * H;
        if (w.x < 0 || w.x > W) w.dx *= -1;
        if (w.y < 0 || w.y > H) w.dy *= -1;

        ctx!.save();
        ctx!.font = `700 ${w.size}px var(--font-syne, Syne, sans-serif)`;
        ctx!.fillStyle = `rgba(${w.color},${w.opacity})`;
        ctx!.shadowColor = `rgba(${w.color},0.4)`;
        ctx!.shadowBlur = 8;
        ctx!.fillText(w.text, w.x, w.y);
        ctx!.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    init();
    draw();

    const ro = new ResizeObserver(() => { init(); });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="skill-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {CARDS.map((card) => (
        <div
          key={card.title}
          style={{
            gridColumn: `span ${card.span}`,
            background: 'var(--glass)',
            backdropFilter: 'blur(16px)',
            borderRadius: 20,
            border: '0.5px solid var(--border)',
            padding: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 20 }}>{card.icon}</span>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 13, color: card.color }}>
              {card.title === 'Observabilité & Outils' ? t.skills.cardObs
                : card.title === 'Développement' ? t.skills.cardDev
                : card.title}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {card.pills.map((pill) => (
              <span
                key={pill}
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 500,
                  border: `0.5px solid rgba(${card.colorRgb},0.3)`,
                  background: `rgba(${card.colorRgb},0.08)`,
                  color: card.color,
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px) scale(1.04)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 12px rgba(${card.colorRgb},0.25)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = '';
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Tech Radar */}
      <div
        style={{
          gridColumn: 'span 3',
          background: 'var(--glass)',
          backdropFilter: 'blur(16px)',
          borderRadius: 20,
          border: '0.5px solid var(--border)',
          padding: '12px 24px',
          overflow: 'hidden',
        }}
      >
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)',
          marginBottom: 8, letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>
          Tech Radar
        </div>
        <canvas ref={radarRef} style={{ width: '100%', height: 120, display: 'block' }} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skill-cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .skill-cards-grid > * { grid-column: span 1 !important; }
        }
        @media (max-width: 600px) {
          .skill-cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

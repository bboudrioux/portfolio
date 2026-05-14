'use client';

import { useCountUp } from '@/hooks/useCountUp';
import { useLang } from '@/hooks/useLang';

interface StatDef {
  hash: string;
  target: number | string;
  suffix: string;
  labelKey: keyof ReturnType<typeof useLang>['stats'];
  color: string;
  meta: string;
}

const STATS: StatDef[] = [
  { hash: 'a3f9d2c', target: 10,     suffix: '+', labelKey: 'years',     color: 'var(--pl)',    meta: 'devops · fullstack · cloud' },
  { hash: 'b7e1a4f', target: 50,     suffix: '+', labelKey: 'projects',  color: 'var(--teal)',  meta: 'kubernetes · aws · nextjs' },
  { hash: 'c2d8b5e', target: 150,    suffix: '+', labelKey: 'engineers', color: 'var(--amber)', meta: 'wild code school · paris' },
  { hash: 'd4f3c9a', target: '100%', suffix: '',  labelKey: 'iac',       color: 'var(--rose)',  meta: 'terraform · ansible · helm' },
];

function StatItem({ stat, label }: { stat: StatDef; label: string }) {
  const value = useCountUp(stat.target, true);

  return (
    <div className="stat-item" style={{ padding: '24px 28px', position: 'relative' }}>
      {/* Colored hover accent bar — rendered via CSS class */}
      <div className="stat-accent" style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 2,
        background: stat.color,
        transform: 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform 0.3s ease',
        borderRadius: '2px 2px 0 0',
      }} />

      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 9,
        color: 'var(--muted)',
        marginBottom: 8,
        letterSpacing: '0.05em',
      }}>
        {stat.hash}
      </div>

      <div style={{
        fontFamily: 'var(--font-syne, "Syne", sans-serif)',
        fontWeight: 700,
        fontSize: 28,
        color: stat.color,
        lineHeight: 1,
        marginBottom: 6,
        letterSpacing: '-0.02em',
      }}>
        {value}{stat.suffix}
      </div>

      <div style={{
        fontFamily: 'var(--font-inter, "Inter", sans-serif)',
        fontSize: 11,
        color: 'var(--muted)',
        marginBottom: 8,
        lineHeight: 1.4,
      }}>
        {label}
      </div>

      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 9,
        color: 'var(--faint)',
        letterSpacing: '0.03em',
      }}>
        {stat.meta}
      </div>
    </div>
  );
}

export default function StatsBar() {
  const t = useLang();

  return (
    <>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-item:nth-child(odd) {
            border-right: 0.5px solid var(--border);
          }
          .stat-item:nth-child(1),
          .stat-item:nth-child(2) {
            border-bottom: 0.5px solid var(--border);
          }
        }
        @media (min-width: 901px) {
          .stat-item:not(:last-child) {
            border-right: 0.5px solid var(--border);
          }
        }
        .stat-item:hover .stat-accent {
          transform: scaleX(1) !important;
        }
      `}</style>

      <div className="stats-grid">
        {STATS.map((stat) => (
          <StatItem key={stat.hash} stat={stat} label={t.stats[stat.labelKey]} />
        ))}
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';

interface TooltipData { title: string; lines: string[] }

const TOOLTIPS: Record<string, TooltipData> = {
  traefik:    { title: 'Traefik', lines: ['Ingress controller · SSL/TLS termination', 'Routes: api.cb.fr · creativebrain.fr'] },
  nestjs:     { title: 'NestJS API', lines: ['Backend REST · Port :3000', 'Auth · CRUD · WebSocket · Swagger'] },
  nextjs:     { title: 'Next.js SSR', lines: ['Frontend · Port :3001', 'App Router · i18n FR/EN · SSG'] },
  redis:      { title: 'Redis', lines: ['Cache in-memory · Sessions', 'Rate limiting · TTL 24h'] },
  postgres:   { title: 'PostgreSQL', lines: ['Base principale · Streaming replication', 'pg_dump → OVH Object Storage'] },
  prometheus: { title: 'Observability Stack', lines: ['Prometheus · Grafana · Loki', 'Alerting · Dashboards · Log aggregation'] },
  terraform:  { title: 'Terraform + Ansible', lines: ['Infrastructure as Code', 'Provisioning · Configuration management'] },
  gitlab:     { title: 'GitLab CI/CD', lines: ['Pipeline automation', 'Build · Test · Deploy · Helm upgrade'] },
};

const LAYER_LABELS = [
  { id: 'L0', y: 58,  label: 'INTERNET' },
  { id: 'L1', y: 150, label: 'INGRESS' },
  { id: 'L2', y: 248, label: 'SERVICES' },
  { id: 'L3', y: 358, label: 'DATA' },
  { id: 'L4', y: 458, label: 'OBSERV.' },
  { id: 'L5', y: 558, label: 'IaC / CI' },
];

const SEP_Y = [108, 208, 310, 420, 520];

export default function SkillArchMap() {
  const [tooltip, setTooltip] = useState<{ id: string; x: number; y: number } | null>(null);

  const showTip = (id: string, x: number, y: number) => setTooltip({ id, x, y });
  const hideTip = () => setTooltip(null);

  const nodeProps = (id: string, _cx: number, _cy: number) => ({
    onMouseEnter: (e: React.MouseEvent) => {
      const rect = (e.currentTarget.closest('.arch-wrap') as HTMLElement)?.getBoundingClientRect();
      const el = (e.currentTarget as SVGElement).getBoundingClientRect();
      showTip(id, el.left - (rect?.left ?? 0) + el.width / 2, el.top - (rect?.top ?? 0));
    },
    onMouseLeave: hideTip,
    style: { cursor: 'pointer' },
  });

  return (
    <div className="arch-wrap" style={{ position: 'relative', display: 'inline-block', width: '100%', maxWidth: 700 }}>
      <svg
        viewBox="0 0 700 680"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker id="arr-white" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(255,255,255,0.25)" />
          </marker>
          <marker id="arr-teal" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(45,212,160,0.5)" />
          </marker>
          <marker id="arr-purple" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(124,111,245,0.45)" />
          </marker>
          <marker id="arr-rose" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(248,113,113,0.3)" />
          </marker>
        </defs>

        {/* Horizontal separators */}
        {SEP_Y.map((y) => (
          <line key={y} x1="60" y1={y} x2="700" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}

        {/* Layer labels */}
        {LAYER_LABELS.map((l) => (
          <text key={l.id} x="10" y={l.y} fill="rgba(255,255,255,0.35)"
            style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 9 }}>
            {l.label}
          </text>
        ))}

        {/* L0 — Internet */}
        <g {...nodeProps('internet', 350, 58)}>
          <rect x="220" y="38" width="260" height="40" rx="20" ry="20"
            fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="350" y="63" textAnchor="middle" fill="rgba(255,255,255,0.8)"
            style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 11 }}>
            Internet (HTTPS · 443)
          </text>
        </g>

        {/* L1 — Traefik */}
        <g {...nodeProps('traefik', 350, 150)}>
          <rect x="230" y="128" width="240" height="44" rx="10"
            fill="rgba(45,212,160,0.15)" stroke="rgba(45,212,160,0.5)" strokeWidth="1" />
          <text x="350" y="155" textAnchor="middle" fill="var(--teal, #2dd4a0)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 13 }}>
            Traefik
          </text>
        </g>

        {/* L2 — Services */}
        <g {...nodeProps('nestjs', 200, 248)}>
          <rect x="100" y="226" width="200" height="44" rx="10"
            fill="rgba(124,111,245,0.15)" stroke="rgba(124,111,245,0.5)" strokeWidth="1" />
          <text x="200" y="253" textAnchor="middle" fill="var(--pl, #a89cf7)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 12 }}>
            NestJS API
          </text>
        </g>
        <g {...nodeProps('nextjs', 490, 248)}>
          <rect x="390" y="226" width="200" height="44" rx="10"
            fill="rgba(124,111,245,0.15)" stroke="rgba(124,111,245,0.5)" strokeWidth="1" />
          <text x="490" y="253" textAnchor="middle" fill="var(--pl, #a89cf7)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 12 }}>
            Next.js SSR
          </text>
        </g>

        {/* L3 — Data */}
        <g {...nodeProps('redis', 200, 358)}>
          <rect x="100" y="336" width="200" height="44" rx="10"
            fill="rgba(239,159,39,0.12)" stroke="rgba(239,159,39,0.4)" strokeWidth="1" />
          <text x="200" y="363" textAnchor="middle" fill="var(--amber, #ef9f27)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 12 }}>
            Redis
          </text>
        </g>
        <g {...nodeProps('postgres', 490, 358)}>
          <rect x="390" y="336" width="200" height="44" rx="10"
            fill="rgba(45,212,160,0.1)" stroke="rgba(45,212,160,0.4)" strokeWidth="1" />
          <text x="490" y="363" textAnchor="middle" fill="var(--teal, #2dd4a0)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 12 }}>
            PostgreSQL
          </text>
        </g>

        {/* L4 — Observability */}
        <g {...nodeProps('prometheus', 380, 458)}>
          <rect x="100" y="436" width="520" height="44" rx="10"
            fill="rgba(248,113,113,0.1)" stroke="rgba(248,113,113,0.4)" strokeWidth="1" />
          <text x="360" y="463" textAnchor="middle" fill="var(--rose, #f87171)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 700, fontSize: 12 }}>
            Prometheus · Grafana · Loki
          </text>
        </g>

        {/* L5 — IaC */}
        <g {...nodeProps('terraform', 200, 558)}>
          <rect x="100" y="536" width="200" height="44" rx="10"
            fill="rgba(124,111,245,0.08)" stroke="rgba(124,111,245,0.35)" strokeWidth="1"
            strokeDasharray="4 3" />
          <text x="200" y="563" textAnchor="middle" fill="var(--pl, #a89cf7)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 600, fontSize: 11 }}>
            Terraform / Ansible
          </text>
        </g>
        <g {...nodeProps('gitlab', 490, 558)}>
          <rect x="390" y="536" width="200" height="44" rx="10"
            fill="rgba(239,159,39,0.08)" stroke="rgba(239,159,39,0.35)" strokeWidth="1"
            strokeDasharray="4 3" />
          <text x="490" y="563" textAnchor="middle" fill="var(--amber, #ef9f27)"
            style={{ fontFamily: 'var(--font-syne, Syne, sans-serif)', fontWeight: 600, fontSize: 11 }}>
            GitLab CI/CD
          </text>
        </g>

        {/* Arrows */}
        {/* Internet → Traefik */}
        <line x1="350" y1="78" x2="350" y2="124"
          stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" markerEnd="url(#arr-white)" />
        {/* Traefik → NestJS */}
        <line x1="300" y1="172" x2="240" y2="222"
          stroke="rgba(45,212,160,0.4)" strokeWidth="1.5" markerEnd="url(#arr-teal)" />
        {/* Traefik → Next.js */}
        <line x1="400" y1="172" x2="450" y2="222"
          stroke="rgba(45,212,160,0.4)" strokeWidth="1.5" markerEnd="url(#arr-teal)" />
        {/* NestJS → Redis */}
        <line x1="200" y1="270" x2="200" y2="332"
          stroke="rgba(124,111,245,0.35)" strokeWidth="1.5" markerEnd="url(#arr-purple)" />
        {/* NestJS → Postgres (dashed) */}
        <line x1="260" y1="270" x2="420" y2="332"
          stroke="rgba(124,111,245,0.25)" strokeWidth="1.5" strokeDasharray="5 3"
          markerEnd="url(#arr-purple)" />
        {/* Next.js → NestJS (dashed) */}
        <line x1="390" y1="248" x2="304" y2="248"
          stroke="rgba(124,111,245,0.2)" strokeWidth="1.5" strokeDasharray="5 3"
          markerEnd="url(#arr-purple)" />
        {/* Redis → Prometheus (dashed) */}
        <line x1="200" y1="380" x2="230" y2="432"
          stroke="rgba(248,113,113,0.2)" strokeWidth="1.5" strokeDasharray="5 3"
          markerEnd="url(#arr-rose)" />
        {/* Postgres → Prometheus (dashed) */}
        <line x1="490" y1="380" x2="460" y2="432"
          stroke="rgba(248,113,113,0.2)" strokeWidth="1.5" strokeDasharray="5 3"
          markerEnd="url(#arr-rose)" />
        {/* Terraform → Traefik (long dashed) */}
        <line x1="200" y1="536" x2="310" y2="176"
          stroke="rgba(124,111,245,0.12)" strokeWidth="1" strokeDasharray="4 4"
          markerEnd="url(#arr-purple)" />
        {/* GitLab → Traefik (long dashed) */}
        <line x1="490" y1="536" x2="400" y2="176"
          stroke="rgba(239,159,39,0.12)" strokeWidth="1" strokeDasharray="4 4"
          markerEnd="url(#arr-rose)" />
      </svg>

      {/* Floating tooltip */}
      {tooltip && TOOLTIPS[tooltip.id] && (
        <div style={{
          position: 'absolute',
          left: tooltip.x,
          top: tooltip.y - 8,
          transform: 'translate(-50%, -100%)',
          background: 'rgba(8,10,24,0.95)',
          border: '0.5px solid var(--border)',
          borderRadius: 10,
          padding: '10px 14px',
          pointerEvents: 'none',
          zIndex: 10,
          minWidth: 200,
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}>
          <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 12, color: 'var(--pl)', marginBottom: 4 }}>
            {TOOLTIPS[tooltip.id].title}
          </div>
          {TOOLTIPS[tooltip.id].lines.map((line, i) => (
            <div key={i} style={{
              fontFamily: 'var(--font-mono)', fontSize: 10,
              color: i === 0 ? 'var(--text)' : 'var(--muted)', lineHeight: 1.6,
            }}>{line}</div>
          ))}
        </div>
      )}
    </div>
  );
}

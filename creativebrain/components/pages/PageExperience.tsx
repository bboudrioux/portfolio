'use client';

import { useState } from 'react';
import { useLang } from '@/hooks/useLang';
import { XP_DATA } from '@/data/experience';

type Mode = 'timeline' | 'git';

const COLOR_MAP: Record<string, string> = {
  v: 'var(--pl)',
  t: 'var(--teal)',
  a: 'var(--amber)',
};

const COLOR_RGB: Record<string, string> = {
  v: '168,156,247',
  t: '45,212,160',
  a: '239,159,39',
};

const BRANCH_COLORS: Record<string, string> = {
  main: 'var(--teal)',
  'feature/training': 'var(--pl)',
  'feature/cms-b2b': 'var(--amber)',
  'feature/fullstack': 'var(--pl)',
  init: 'var(--muted)',
};

export default function PageExperience() {
  const t = useLang();
  const [mode, setMode] = useState<Mode>('timeline');

  const toggleBtnStyle = (active: boolean): React.CSSProperties => ({
    background: active ? 'rgba(124,111,245,0.15)' : 'transparent',
    border: `0.5px solid ${active ? 'rgba(124,111,245,0.4)' : 'var(--border)'}`,
    color: active ? 'var(--pl)' : 'var(--muted)',
    borderRadius: 8, padding: '5px 14px',
    fontFamily: 'var(--mono)', fontSize: 10,
    cursor: 'pointer', transition: 'all 0.2s',
  });

  return (
    <>
      <style>{`
        .xp-card:hover { transform: translateX(6px); }
        .xp-card { transition: transform 0.2s ease; }
        .xp-git-card:hover { background: rgba(255,255,255,0.04) !important; }
        .xp-git-card { transition: background 0.2s; }
        .xp-tag-pill { transition: transform 0.15s; }
        .xp-tag-pill:hover { transform: translateY(-1px); }
        @media (max-width: 900px) {
          .xp-header { flex-direction: column; gap: 12px !important; }
        }
        @media (max-width: 600px) {
          .xp-outer { padding: 20px 16px !important; }
          .xp-timeline-line { display: none; }
          .xp-timeline-energy { display: none; }
        }
      `}</style>

      <div className="xp-outer" style={{ maxWidth: 1080, margin: '0 auto', padding: '20px 32px' }}>
        {/* Header */}
        <div className="xp-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, gap: 16 }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-syne, "Syne", sans-serif)',
              fontWeight: 800, fontSize: 'clamp(24px,3vw,34px)',
              color: 'var(--text)', margin: '0 0 6px',
            }}>
              {t.xp.title}
            </h2>
            <p style={{ fontFamily: 'var(--font-inter, "Inter", sans-serif)', fontSize: 13, color: 'var(--muted)', margin: 0 }}>
              {t.xp.sub}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            <button id="xpTimeline" style={toggleBtnStyle(mode === 'timeline')} onClick={() => setMode('timeline')}>
              {t.xp.timeline}
            </button>
            <button id="xpGit" style={toggleBtnStyle(mode === 'git')} onClick={() => setMode('git')}>
              {t.xp.git}
            </button>
          </div>
        </div>

        {/* Timeline mode */}
        {mode === 'timeline' && (
          <div style={{ position: 'relative', paddingLeft: 40 }}>
            {/* Vertical line */}
            <div className="xp-timeline-line" style={{
              position: 'absolute', left: 5, top: 6, bottom: 6,
              width: 1,
              background: 'linear-gradient(to bottom, var(--teal), var(--purple))',
            }} />
            {/* Energy flow */}
            <div className="xp-timeline-energy" style={{
              position: 'absolute', left: 4, top: 0, width: 3, height: 80,
              background: 'linear-gradient(to bottom, transparent, var(--teal), transparent)',
              animation: 'energyFlow 3s ease-in-out infinite',
              borderRadius: 2,
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {XP_DATA.map((xp, idx) => {
                const color = COLOR_MAP[xp.color] || 'var(--pl)';
                const rgb = COLOR_RGB[xp.color] || '168,156,247';
                return (
                  <div key={idx} style={{ position: 'relative', display: 'flex', gap: 0 }}>
                    {/* Dot */}
                    <div style={{
                      position: 'absolute', left: -41, top: 18,
                      width: 12, height: 12, borderRadius: '50%',
                      border: `2px solid ${color}`,
                      background: 'var(--bg)',
                      boxShadow: `0 0 10px ${color}`,
                      zIndex: 1,
                    }}>
                      <div style={{
                        position: 'absolute', inset: -4,
                        borderRadius: '50%',
                        border: `1.5px solid ${color}`,
                        opacity: 0.3,
                        animation: 'dotPulse 2s ease-in-out infinite',
                        animationDelay: `${idx * 0.3}s`,
                      }} />
                    </div>

                    {/* Card */}
                    <div className="xp-card" style={{
                      flex: 1,
                      background: 'var(--glass)',
                      backdropFilter: 'blur(16px)',
                      border: '0.5px solid var(--border)',
                      borderLeft: `2px solid rgba(${rgb}, 0.4)`,
                      borderRadius: 14,
                      padding: '16px 20px',
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      {/* Radial glow top-left */}
                      <div style={{
                        position: 'absolute', top: 0, left: 0,
                        width: 120, height: 80,
                        background: `radial-gradient(ellipse at top left, rgba(${rgb},0.08), transparent 70%)`,
                        pointerEvents: 'none',
                      }} />

                      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>
                        {xp.period}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-syne, "Syne", sans-serif)',
                        fontWeight: 700, fontSize: 14,
                        color: 'var(--text)', marginBottom: 2,
                      }}>
                        {xp.role}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                        fontSize: 13, color, marginBottom: 8,
                      }}>
                        {xp.company}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                        fontSize: 11, color: 'var(--muted)',
                        lineHeight: 1.75, marginBottom: 12,
                      }}>
                        {xp.desc}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {xp.tags.map((tag, ti) => (
                          <span key={ti} className="xp-tag-pill" style={{
                            background: `rgba(${rgb},0.08)`,
                            border: `0.5px solid rgba(${rgb},0.2)`,
                            color, borderRadius: 999,
                            padding: '2px 8px', fontSize: 10,
                            fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Git log mode */}
        {mode === 'git' && (
          <div style={{ fontFamily: 'var(--mono)' }}>
            {/* Git log header */}
            <div style={{
              fontSize: 10, color: 'var(--muted)',
              marginBottom: 16, padding: '8px 12px',
              background: 'rgba(255,255,255,0.03)',
              border: '0.5px solid var(--border)',
              borderRadius: 8,
            }}>
              git log --graph --oneline --all --decorate
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {XP_DATA.map((xp, idx) => {
                const color = COLOR_MAP[xp.color] || 'var(--pl)';
                const rgb = COLOR_RGB[xp.color] || '168,156,247';
                const branchColor = BRANCH_COLORS[xp.branch] || 'var(--muted)';
                return (
                  <div key={idx} style={{ display: 'flex', gap: 0 }}>
                    {/* Graph column */}
                    <div style={{ width: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', flexShrink: 0 }}>
                      {idx < XP_DATA.length - 1 && (
                        <div style={{
                          position: 'absolute', top: 12, left: '50%',
                          transform: 'translateX(-50%)',
                          width: 1.5, height: '100%',
                          background: `rgba(${rgb},0.3)`,
                        }} />
                      )}
                      <div style={{
                        width: 10, height: 10, borderRadius: '50%',
                        background: color,
                        border: `2px solid rgba(${rgb},0.4)`,
                        marginTop: 16, flexShrink: 0, zIndex: 1,
                        boxShadow: `0 0 6px ${color}`,
                      }} />
                    </div>

                    {/* Card */}
                    <div className="xp-git-card" style={{
                      flex: 1, marginLeft: 10, marginBottom: 8,
                      background: 'rgba(255,255,255,0.02)',
                      border: '0.5px solid var(--border)',
                      borderRadius: 10, padding: '12px 16px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span style={{ color: 'var(--pl)', fontSize: 11, fontWeight: 600 }}>
                          {xp.hash}
                        </span>
                        <span style={{
                          background: `rgba(${rgb},0.1)`,
                          border: `0.5px solid rgba(${rgb},0.3)`,
                          color: branchColor,
                          borderRadius: 4, padding: '1px 7px', fontSize: 9,
                        }}>
                          {xp.branch}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text)', marginBottom: 6, lineHeight: 1.5 }}>
                        {xp.msg}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                        <span style={{ fontSize: 10, color }}>
                          {xp.company}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--muted)' }}>
                          {xp.period}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {xp.tags.map((tag, ti) => (
                          <span key={ti} style={{
                            background: `rgba(${rgb},0.07)`,
                            border: `0.5px solid rgba(${rgb},0.18)`,
                            color: 'var(--muted)',
                            borderRadius: 999, padding: '1px 7px', fontSize: 9,
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

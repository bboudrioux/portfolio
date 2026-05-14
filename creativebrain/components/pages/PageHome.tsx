'use client';

import { useApp } from '@/context/AppContext';
import { useLang } from '@/hooks/useLang';
import TerminalHero from '@/components/TerminalHero';
import StatsBar from '@/components/StatsBar';

const STACK_TAGS = ['Kubernetes', 'Helm', 'AWS', 'OVH Cloud', 'Terraform', 'Ansible', 'Docker', 'NestJS', 'Next.js'];

const fadeUp = (delay: string) => ({
  animation: `fadeUp 0.6s ease both`,
  animationDelay: delay,
  opacity: 0,
});

export default function PageHome() {
  const { navigateTo } = useApp();
  const t = useLang();

  return (
    <>
      <style>{`
        .hero-btn-primary:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }
        .hero-btn-outline:hover {
          background: rgba(45,212,160,0.08);
          transform: translateY(-1px);
        }
        .hero-btn-primary, .hero-btn-outline {
          transition: transform 0.2s ease, opacity 0.2s ease, background 0.2s ease;
        }
        .stack-tag:hover {
          border-color: rgba(124,111,245,0.4);
          color: var(--pl);
          transform: translateY(-1px);
        }
        .stack-tag {
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        @media (max-width: 600px) {
          .hero-actions {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .hero-actions button {
            width: 100%;
            text-align: center;
            justify-content: center;
          }
          .page-home-inner {
            padding: 48px 20px 0 !important;
          }
        }
        @media (max-width: 900px) {
          .hero-terminal {
            max-width: 100% !important;
          }
        }
      `}</style>

      <div
        className="page-home-inner"
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '32px 32px 0',
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* 1. Badge pill */}
        <div style={{ ...fadeUp('0s'), marginBottom: 24 }}>
          <span style={{
            background: 'var(--td)',
            border: '0.5px solid rgba(45,212,160,0.3)',
            borderRadius: 999,
            padding: '6px 14px',
            fontSize: 11,
            fontFamily: 'var(--mono)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--teal)',
          }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--teal)',
              animation: 'blink 1.4s ease-in-out infinite',
              flexShrink: 0,
            }} />
            {t.hero.badge}
          </span>
        </div>

        {/* 2. H1 */}
        <h1 style={{
          ...fadeUp('0.1s'),
          fontFamily: 'var(--font-syne, "Syne", sans-serif)',
          fontWeight: 800,
          fontSize: 'clamp(38px, 6vw, 66px)',
          color: 'var(--text)',
          lineHeight: 1.1,
          marginBottom: 20,
          letterSpacing: '-0.02em',
        }}>
          Brian Boudrioux{' '}
          <span style={{ color: 'var(--pl)', display: 'block' }}>
            {t.hero.role}
          </span>
          {t.hero.dev}
        </h1>

        {/* 3. Subtitle */}
        <p style={{
          ...fadeUp('0.2s'),
          fontFamily: 'var(--font-inter, "Inter", sans-serif)',
          fontSize: 14,
          color: 'var(--muted)',
          maxWidth: 480,
          lineHeight: 1.85,
          marginBottom: 32,
        }}>
          {t.hero.sub}
        </p>

        {/* 4. Action buttons */}
        <div
          className="hero-actions"
          style={{
            ...fadeUp('0.3s'),
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          <button
            className="hero-btn-primary"
            onClick={() => navigateTo('projects')}
            style={{
              background: 'linear-gradient(135deg, var(--purple), var(--pl))',
              border: 'none',
              borderRadius: 999,
              padding: '12px 28px',
              color: '#fff',
              fontFamily: 'var(--font-inter, "Inter", sans-serif)',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {t.hero.btnProjects}
          </button>
          <button
            className="hero-btn-outline"
            onClick={() => navigateTo('contact')}
            style={{
              background: 'transparent',
              border: '0.5px solid var(--teal)',
              borderRadius: 999,
              padding: '12px 28px',
              color: 'var(--teal)',
              fontFamily: 'var(--font-inter, "Inter", sans-serif)',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {t.hero.btnContact}
          </button>
        </div>

        {/* 5. Terminal */}
        <div
          className="hero-terminal"
          style={{ ...fadeUp('0.35s'), maxWidth: 600, marginBottom: 32 }}
        >
          <TerminalHero />
        </div>

        {/* 6. Stack tags */}
        <div style={{
          ...fadeUp('0.4s'),
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          {STACK_TAGS.map(tag => (
            <span
              key={tag}
              className="stack-tag"
              style={{
                border: '0.5px solid var(--border)',
                borderRadius: 999,
                padding: '4px 12px',
                fontSize: 11,
                fontFamily: 'var(--mono)',
                color: 'var(--muted)',
                cursor: 'default',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats bar */}
        <div style={{
          marginTop: 60,
          borderTop: '0.5px solid var(--border)',
          paddingTop: 40,
          marginBottom: 40,
        }}>
          <StatsBar />
        </div>
      </div>
    </>
  );
}

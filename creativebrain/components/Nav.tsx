'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLang } from '@/hooks/useLang';
import type { PageId } from '@/context/AppContext';
import LangSwitch from './LangSwitch';
import MobileMenu from './MobileMenu';

const NAV_LINKS: { id: PageId; color: string }[] = [
  { id: 'home',     color: 'var(--pl)'    },
  { id: 'skills',   color: 'var(--teal)'  },
  { id: 'projects', color: 'var(--amber)' },
  { id: 'xp',       color: 'var(--rose)'  },
  { id: 'contact',  color: 'var(--teal)'  },
];

export default function Nav() {
  const { currentPage, navigateTo } = useApp();
  const t = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLabels: Record<PageId, string> = {
    home:     t.nav.home,
    skills:   t.nav.skills,
    projects: t.nav.projects,
    xp:       t.nav.xp,
    contact:  t.nav.contact,
  };

  return (
    <>
      <style>{`
        .nav-root {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          background: rgba(6, 8, 16, 0.75);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          flex-shrink: 0;
          background: none;
          border: none;
          padding: 0;
        }
        .nav-orbit {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(124, 111, 245, 0.4);
          position: relative;
          animation: orbitSpin 4s linear infinite;
          flex-shrink: 0;
        }
        .nav-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--purple);
          transform: translate(-50%, -50%);
          animation: corePulse 2s ease-in-out infinite;
        }
        .nav-sat {
          position: absolute;
          top: -2px;
          left: 50%;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--teal);
          box-shadow: 0 0 6px var(--teal);
          transform: translateX(-50%);
        }
        .nav-brand {
          font-family: var(--font-syne), sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: var(--pl);
          letter-spacing: 0.01em;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 8px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--muted);
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 400;
          position: relative;
          transition: color 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover { color: var(--text); }
        .nav-link.active { color: var(--text); }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 12px;
          right: 12px;
          height: 1.5px;
          background: var(--teal);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .nav-link:hover::after,
        .nav-link.active::after {
          transform: scaleX(1);
        }
        .nav-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .nav-cta {
          padding: 8px 16px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--purple), #5a4fd4);
          font-family: var(--font-syne), sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: #fff;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        .nav-cta:hover { opacity: 0.85; }
        .nav-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 32px;
          height: 32px;
          padding: 6px;
          background: none;
          border: none;
          cursor: pointer;
        }
        .nav-bar {
          width: 20px;
          height: 1.5px;
          background: var(--text);
          border-radius: 1px;
          transition: transform 0.25s ease, opacity 0.25s ease;
          transform-origin: center;
        }
        .nav-hamburger.open .nav-bar:nth-child(1) {
          transform: translateY(6.5px) rotate(45deg);
        }
        .nav-hamburger.open .nav-bar:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .nav-hamburger.open .nav-bar:nth-child(3) {
          transform: translateY(-6.5px) rotate(-45deg);
        }
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .nav-cta { display: none; }
          .nav-hamburger { display: flex; }
        }
      `}</style>

      <nav className="nav-root">
        {/* Logo */}
        <button className="nav-logo" onClick={() => navigateTo('home')} aria-label="Home">
          <div className="nav-orbit">
            <div className="nav-core" />
            <div className="nav-sat" />
          </div>
          <span className="nav-brand">CreativeBrain</span>
        </button>

        {/* Desktop links */}
        <div className="nav-links" role="list">
          {NAV_LINKS.map(({ id, color }) => {
            const isActive = currentPage === id;
            return (
              <button
                key={id}
                className={`nav-link${isActive ? ' active' : ''}`}
                onClick={() => navigateTo(id)}
                role="listitem"
                aria-current={isActive ? 'page' : undefined}
              >
                <span
                  className="nav-dot"
                  style={{
                    background: color,
                    animation: isActive ? 'blink 1.4s ease-in-out infinite' : undefined,
                    boxShadow: isActive ? `0 0 4px ${color}` : undefined,
                  }}
                />
                {navLabels[id]}
              </button>
            );
          })}
        </div>

        {/* Right side */}
        <div className="nav-right">
          <div style={{ marginRight: 8 }}>
            <LangSwitch />
          </div>
          <button className="nav-cta" onClick={() => navigateTo('contact')}>
            {t.nav.cta}
          </button>
          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="nav-bar" />
            <span className="nav-bar" />
            <span className="nav-bar" />
          </button>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

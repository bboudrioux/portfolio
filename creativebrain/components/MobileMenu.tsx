'use client';

import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useLang } from '@/hooks/useLang';
import type { PageId } from '@/context/AppContext';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const NAV_ITEMS: { id: PageId; num: string; color: string }[] = [
  { id: 'home',     num: '00', color: 'var(--pl)'    },
  { id: 'skills',   num: '01', color: 'var(--teal)'  },
  { id: 'projects', num: '02', color: 'var(--amber)' },
  { id: 'xp',       num: '03', color: 'var(--rose)'  },
  { id: 'contact',  num: '04', color: 'var(--teal)'  },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { currentPage, navigateTo } = useApp();
  const t = useLang();

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  function handleNav(page: PageId) {
    navigateTo(page);
    onClose();
  }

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
        .mm-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(8px);
          z-index: 200;
          transition: opacity 0.3s ease;
        }
        .mm-drawer {
          position: fixed;
          right: 0;
          top: 0;
          bottom: 0;
          width: min(280px, 80vw);
          background: rgba(8, 10, 24, 0.97);
          border-left: 0.5px solid var(--border);
          z-index: 201;
          display: flex;
          flex-direction: column;
          padding: 24px 20px;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mm-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 36px;
        }
        .mm-logo-orbit {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1px solid rgba(124, 111, 245, 0.4);
          position: relative;
          animation: orbitSpin 4s linear infinite;
          flex-shrink: 0;
        }
        .mm-logo-core {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--purple);
          transform: translate(-50%, -50%);
          animation: corePulse 2s ease-in-out infinite;
        }
        .mm-logo-sat {
          position: absolute;
          top: -2px;
          left: 50%;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--teal);
          transform: translateX(-50%);
        }
        .mm-logo-text {
          font-family: var(--font-syne), sans-serif;
          font-weight: 700;
          font-size: 13px;
          color: var(--pl);
          letter-spacing: 0.01em;
        }
        .mm-close {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: var(--muted);
          transition: color 0.2s;
          cursor: pointer;
          background: none;
          border: none;
        }
        .mm-close:hover { color: var(--text); }
        .mm-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }
        .mm-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 10px;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          transition: background 0.2s;
          color: var(--text);
        }
        .mm-nav-item:hover { background: rgba(255,255,255,0.04); }
        .mm-nav-item.active { background: rgba(255,255,255,0.06); }
        .mm-num {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          color: var(--muted);
          width: 20px;
          flex-shrink: 0;
        }
        .mm-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .mm-label {
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 500;
        }
        .mm-cta {
          margin-top: 20px;
          padding: 12px 20px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--purple), #5a4fd4);
          font-family: var(--font-syne), sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          text-align: center;
          cursor: pointer;
          border: none;
          width: 100%;
          transition: opacity 0.2s;
        }
        .mm-cta:hover { opacity: 0.85; }
      `}</style>

      {open && (
        <div
          className="mm-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className="mm-drawer"
        style={{ transform: open ? 'translateX(0)' : 'translateX(100%)' }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mm-logo">
          <div className="mm-logo-orbit">
            <div className="mm-logo-core" />
            <div className="mm-logo-sat" />
          </div>
          <span className="mm-logo-text">CreativeBrain</span>
        </div>

        <button className="mm-close" onClick={onClose} aria-label="Close menu">✕</button>

        <nav className="mm-nav">
          {NAV_ITEMS.map(({ id, num, color }) => (
            <button
              key={id}
              className={`mm-nav-item${currentPage === id ? ' active' : ''}`}
              onClick={() => handleNav(id)}
            >
              <span className="mm-num">{num}</span>
              <span className="mm-dot" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
              <span className="mm-label">{navLabels[id]}</span>
            </button>
          ))}
        </nav>

        <button className="mm-cta" onClick={() => handleNav('contact')}>
          {t.nav.cta}
        </button>
      </div>
    </>
  );
}

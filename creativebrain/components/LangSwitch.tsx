'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function LangSwitch() {
  const { lang, setLang } = useApp();
  const [flipping, setFlipping] = useState(false);

  function handleClick() {
    if (flipping) return;
    setFlipping(true);
    setTimeout(() => {
      setLang(lang === 'fr' ? 'en' : 'fr');
      setFlipping(false);
    }, 500);
  }

  const isFr = lang === 'fr';

  return (
    <>
      <style>{`
        .lang-switch {
          position: relative;
          width: 28px;
          height: 28px;
          cursor: pointer;
          flex-shrink: 0;
        }
        .lang-planet {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          position: relative;
          transition: transform 0.5s ease;
        }
        .lang-planet.flip {
          transform: rotateY(180deg);
        }
        .lang-ring {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1.5px solid rgba(45, 212, 160, 0.35);
          transform: rotateX(72deg);
          animation: ringPulse 3s ease-in-out infinite;
          pointer-events: none;
        }
        .lang-orbital {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--teal);
          box-shadow: 0 0 6px var(--teal);
          transform-origin: 0 0;
          animation: dotOrbit 4s linear infinite;
          pointer-events: none;
        }
        .lang-badge {
          position: absolute;
          bottom: -3px;
          right: -4px;
          font-family: var(--font-syne), sans-serif;
          font-weight: 700;
          font-size: 8px;
          line-height: 1;
          padding: 1px 3px;
          border-radius: 3px;
          letter-spacing: 0.02em;
          pointer-events: none;
        }
      `}</style>
      <button
        className="lang-switch"
        onClick={handleClick}
        aria-label={`Switch to ${isFr ? 'English' : 'Français'}`}
        title={isFr ? 'Switch to English' : 'Passer en français'}
      >
        <div
          className={`lang-planet${flipping ? ' flip' : ''}`}
          style={{
            background: isFr
              ? 'radial-gradient(circle at 35% 35%, #3b4db8, #0d1133)'
              : 'radial-gradient(circle at 35% 35%, #1a3a7a, #0a1d44)',
          }}
        >
          <span className="lang-ring" />
          <span className="lang-orbital" />
          <span
            className="lang-badge"
            style={{ color: isFr ? 'var(--pl)' : 'var(--teal)' }}
          >
            {isFr ? 'FR' : 'EN'}
          </span>
        </div>
      </button>
    </>
  );
}

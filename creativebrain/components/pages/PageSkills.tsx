'use client';

import { useState } from 'react';
import { useLang } from '@/hooks/useLang';
import SkillCards from '@/components/skills/SkillCards';
import SkillPentagon from '@/components/skills/SkillPentagon';
import SkillArchMap from '@/components/skills/SkillArchMap';

type View = 'cards' | 'pentagon' | 'arch';

const BTN_MAP: { view: View; id: string; labelKey: 'cards' | 'pentagon' | 'arch' }[] = [
  { view: 'cards',   id: 'skCards', labelKey: 'cards' },
  { view: 'pentagon', id: 'skPenta', labelKey: 'pentagon' },
  { view: 'arch',    id: 'skArch',  labelKey: 'arch' },
];

export default function PageSkills() {
  const t = useLang();
  const [view, setView] = useState<View>('pentagon');
  const [mounted, setMounted] = useState<Set<View>>(new Set<View>(['pentagon']));

  function switchView(v: View) {
    setView(v);
    setMounted((prev) => new Set([...prev, v]));
  }

  return (
    <>
      <style>{`
        @media (max-width: 600px) {
          .skills-outer { padding: 20px 16px !important; }
          .skills-toggle-row { flex-wrap: wrap !important; gap: 8px !important; }
          .skills-toggle-row span { display: none; }
        }
      `}</style>
    <div className="skills-outer" style={{ padding: '20px 32px', maxWidth: 1080, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(22px,3vw,34px)', color: 'var(--text)', marginBottom: 6 }}>
            {t.skills.title}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>{t.skills.sub}</p>
        </div>

        {/* Toggle */}
        <div className="skills-toggle-row" style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', border: '0.5px solid var(--border)', borderRadius: 10, padding: 4 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', alignSelf: 'center', paddingLeft: 6, paddingRight: 8 }}>
            {t.skills.viewLabel}
          </span>
          {BTN_MAP.map(({ view: v, id, labelKey }) => {
            const isActive = view === v;
            return (
              <button
                key={v}
                id={id}
                onClick={() => switchView(v)}
                style={{
                  padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 500,
                  border: `0.5px solid ${isActive ? 'rgba(124,111,245,0.4)' : 'transparent'}`,
                  background: isActive ? 'rgba(124,111,245,0.15)' : 'transparent',
                  color: isActive ? 'var(--pl)' : 'var(--muted)',
                  transition: 'all 0.15s',
                  fontFamily: 'var(--font-inter)',
                  cursor: 'pointer',
                }}
              >
                {t.skills[labelKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Views — only render once mounted, hide when not active */}
      <div style={{ display: view === 'cards' ? 'block' : 'none' }}>
        {mounted.has('cards') && <SkillCards />}
      </div>
      <div style={{ display: view === 'pentagon' ? 'block' : 'none' }}>
        {mounted.has('pentagon') && <SkillPentagon />}
      </div>
      <div style={{ display: view === 'arch' ? 'block' : 'none' }}>
        {mounted.has('arch') && <SkillArchMap />}
      </div>
    </div>
    </>
  );
}

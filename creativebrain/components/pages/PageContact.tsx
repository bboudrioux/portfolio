'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useLang } from '@/hooks/useLang';

type FormMode = 'form' | 'terminal';

type TerminalStep = 'prenom' | 'email' | 'sujet' | 'message' | 'done';

const STEPS: TerminalStep[] = ['prenom', 'email', 'sujet', 'message'];

const CONTACT_LINKS = [
  { icon: '✉', label: 'brian@creativebrain.fr', href: 'mailto:brian@creativebrain.fr' },
  { icon: 'in', label: 'linkedin.com/in/brianboudrioux', href: 'https://linkedin.com/in/brianboudrioux' },
  { icon: '⌥', label: 'github.com/bboudrioux', href: 'https://github.com/bboudrioux' },
  { icon: '⬡', label: 'creativebrain.fr', href: 'https://creativebrain.fr' },
];

export default function PageContact() {
  const t = useLang();
  const [formMode, setFormMode] = useState<FormMode>('form');

  // Form state
  const [formData, setFormData] = useState({ prenom: '', nom: '', email: '', sujet: '', message: '' });

  // Terminal state
  const [termStep, setTermStep] = useState<TerminalStep>('prenom');
  const [termValues, setTermValues] = useState<Record<string, string>>({});
  const [termInput, setTermInput] = useState('');
  const termInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (formMode === 'terminal' && termInputRef.current) {
      termInputRef.current.focus();
    }
  }, [formMode, termStep]);

  const handleTermKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && termInput.trim()) {
      const newVals = { ...termValues, [termStep]: termInput.trim() };
      setTermValues(newVals);
      setTermInput('');
      const idx = STEPS.indexOf(termStep);
      if (idx < STEPS.length - 1) {
        setTermStep(STEPS[idx + 1]);
      } else {
        setTermStep('done');
      }
    }
  };

  const STEP_LABELS: Record<TerminalStep, string> = {
    prenom: t.contact.termFirstName,
    email: t.contact.termEmail,
    sujet: t.contact.termSubject,
    message: t.contact.termMessage,
    done: '',
  };

  const resetTerminal = () => {
    setTermStep('prenom');
    setTermValues({});
    setTermInput('');
  };

  const toggleBtnStyle = (active: boolean): React.CSSProperties => ({
    background: active ? 'rgba(124,111,245,0.15)' : 'transparent',
    border: `0.5px solid ${active ? 'rgba(124,111,245,0.4)' : 'var(--border)'}`,
    color: active ? 'var(--pl)' : 'var(--muted)',
    borderRadius: 8, padding: '5px 12px',
    fontFamily: 'var(--mono)', fontSize: 10,
    cursor: 'pointer', transition: 'all 0.2s',
  });

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '0.5px solid var(--border)',
    borderRadius: 10, padding: '10px 14px',
    fontSize: 13, outline: 'none',
    color: 'var(--text)',
    fontFamily: 'var(--font-inter, "Inter", sans-serif)',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  return (
    <>
      <style>{`
        .contact-link-item:hover { transform: translateX(4px); background: rgba(255,255,255,0.04) !important; }
        .contact-link-item { transition: transform 0.2s ease, background 0.2s; }
        .contact-input:focus { border-color: rgba(124,111,245,0.5) !important; box-shadow: 0 0 0 3px rgba(124,111,245,0.08) !important; }
        .contact-textarea:focus { border-color: rgba(124,111,245,0.5) !important; box-shadow: 0 0 0 3px rgba(124,111,245,0.08) !important; }
        .contact-submit:hover { opacity: 0.85; transform: translateY(-1px); }
        .contact-submit { transition: opacity 0.2s, transform 0.2s; }
        .footer-social-link:hover { color: var(--teal) !important; }
        .footer-social-link { transition: color 0.2s; }
        .toggle-mode-btn:hover { opacity: 0.8; }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-footer-inner { flex-direction: column !important; gap: 8px !important; }
        }
        @media (max-width: 600px) {
          .form-row { flex-direction: column !important; }
          .contact-inner { padding: 24px 16px !important; }
        }
      `}</style>

      <div className="contact-inner" style={{
        maxWidth: 1080, margin: '0 auto', padding: '20px 32px',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24, flex: 1,
        }}>
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Heading */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-syne, "Syne", sans-serif)',
                fontWeight: 800,
                fontSize: 'clamp(26px,3.5vw,40px)',
                color: 'var(--text)', margin: '0 0 8px', lineHeight: 1.15,
              }}>
                {t.contact.title}{' '}
                <span style={{ color: 'var(--teal)' }}>{t.contact.accent}</span>
              </h2>
              <p style={{
                fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                fontSize: 13, color: 'var(--muted)',
                lineHeight: 1.75, margin: 0,
              }}>
                {t.contact.sub}
              </p>
            </div>

            {/* Availability badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                background: 'var(--td)',
                border: '0.5px solid rgba(45,212,160,0.3)',
                borderRadius: 999, padding: '5px 14px',
                fontFamily: 'var(--mono)', fontSize: 10,
                display: 'inline-flex', alignItems: 'center', gap: 7,
                color: 'var(--teal)',
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--teal)',
                  animation: 'blink 1.4s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                {t.contact.avail}
              </span>
            </div>

            {/* Contact links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {CONTACT_LINKS.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '0.5px solid var(--border)',
                    borderRadius: 10, textDecoration: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: 'rgba(124,111,245,0.1)',
                    border: '0.5px solid rgba(124,111,245,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--pl)',
                    flexShrink: 0,
                  }}>
                    {link.icon}
                  </span>
                  <span style={{
                    fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)',
                  }}>
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            {/* Status widget */}
            <div style={{
              background: 'rgba(45,212,160,0.06)',
              border: '0.5px solid rgba(45,212,160,0.2)',
              borderRadius: 10, padding: 16,
              fontFamily: 'var(--mono)', fontSize: 10,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'var(--muted)' }}>BRIAN_STATUS</span>
                <span style={{ color: 'var(--teal)' }}>● ONLINE</span>
              </div>
              <div style={{ borderTop: '0.5px solid rgba(45,212,160,0.15)', marginBottom: 8 }} />
              {[
                { k: 'UPTIME', v: '99.9%' },
                { k: 'LAST_RESPONSE', v: '< 24h' },
                { k: 'LOCATION', v: 'Paris, FR 🇫🇷' },
                { k: 'MODE', v: t.contact.statusMode },
              ].map(({ k, v }) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: 'var(--muted)' }}>{k}</span>
                  <span style={{ color: 'var(--teal)' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — form card */}
          <div style={{
            background: 'var(--glass)',
            backdropFilter: 'blur(16px)',
            border: '0.5px solid var(--border)',
            borderRadius: 16, padding: '20px 22px',
            display: 'flex', flexDirection: 'column', gap: 0,
          }}>
            {/* Toggle */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
              <button className="toggle-mode-btn" style={toggleBtnStyle(formMode === 'form')} onClick={() => setFormMode('form')}>
                {t.contact.formLabel}
              </button>
              <button className="toggle-mode-btn" style={toggleBtnStyle(formMode === 'terminal')} onClick={() => setFormMode('terminal')}>
                {t.contact.termLabel}
              </button>
            </div>

            {/* Form mode */}
            {formMode === 'form' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="form-row" style={{ display: 'flex', gap: 10 }}>
                  <input
                    className="contact-input"
                    style={inputStyle}
                    placeholder={t.contact.placeholderFirstName}
                    value={formData.prenom}
                    onChange={e => setFormData(p => ({ ...p, prenom: e.target.value }))}
                  />
                  <input
                    className="contact-input"
                    style={inputStyle}
                    placeholder={t.contact.placeholderLastName}
                    value={formData.nom}
                    onChange={e => setFormData(p => ({ ...p, nom: e.target.value }))}
                  />
                </div>
                <input
                  className="contact-input"
                  style={inputStyle}
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                />
                <input
                  className="contact-input"
                  style={inputStyle}
                  placeholder={t.contact.placeholderSubject}
                  value={formData.sujet}
                  onChange={e => setFormData(p => ({ ...p, sujet: e.target.value }))}
                />
                <textarea
                  className="contact-textarea contact-input"
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 110, lineHeight: 1.65 }}
                  placeholder={t.contact.placeholderMessage}
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                />
                <button className="contact-submit" style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, var(--purple), var(--pl))',
                  border: 'none', borderRadius: 10,
                  padding: '12px 0', color: '#fff',
                  fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                  fontSize: 13, fontWeight: 500,
                  cursor: 'pointer',
                }}>
                  {t.contact.submit}
                </button>
              </div>
            )}

            {/* Terminal mode */}
            {formMode === 'terminal' && (
              <div style={{
                background: '#090b1a', borderRadius: 10,
                overflow: 'hidden', flex: 1,
              }}>
                {/* Title bar */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 14px',
                  background: 'rgba(255,255,255,0.03)',
                  borderBottom: '0.5px solid var(--border)',
                }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#f87171' }} />
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--amber)' }} />
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--teal)' }} />
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', marginLeft: 8 }}>
                    contact@creativebrain.fr
                  </span>
                </div>

                <div style={{ padding: '16px 20px', minHeight: 220 }}>
                  {/* Completed steps */}
                  {STEPS.filter(s => termValues[s] !== undefined).map(s => (
                    <div key={s} style={{ marginBottom: 6 }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)' }}>
                        <span style={{ color: 'var(--teal)' }}>{'> '}</span>
                        {STEP_LABELS[s]} :
                      </div>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--pl)', paddingLeft: 14, marginTop: 2 }}>
                        {termValues[s]}
                      </div>
                    </div>
                  ))}

                  {/* Done state */}
                  {termStep === 'done' ? (
                    <div style={{ marginTop: 8 }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--teal)', marginBottom: 12 }}>
                        {t.contact.termDone}
                      </div>
                      <button
                        onClick={resetTerminal}
                        style={{
                          background: 'transparent',
                          border: '0.5px solid rgba(45,212,160,0.3)',
                          borderRadius: 6, padding: '4px 12px',
                          fontFamily: 'var(--mono)', fontSize: 10,
                          color: 'var(--teal)', cursor: 'pointer',
                        }}
                      >
                        {t.contact.termNew}
                      </button>
                    </div>
                  ) : (
                    /* Current input */
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', flexShrink: 0 }}>
                        {'> '}{STEP_LABELS[termStep]} :
                      </span>
                      <input
                        ref={termInputRef}
                        value={termInput}
                        onChange={e => setTermInput(e.target.value)}
                        onKeyDown={handleTermKeyDown}
                        style={{
                          flex: 1, background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(45,212,160,0.3)',
                          outline: 'none',
                          color: 'var(--teal)',
                          fontFamily: 'var(--mono)', fontSize: 11,
                          padding: '2px 0',
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          borderTop: '0.5px solid var(--border)',
          paddingTop: 24, paddingBottom: 8, marginTop: 40,
        }}>
          <div className="contact-footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)' }}>
              © 2026 CreativeBrain — Brian Boudrioux
            </span>
            <div style={{ display: 'flex', gap: 16 }}>
              {[
                { label: 'GitHub', href: 'https://github.com/bboudrioux' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/brianboudrioux' },
                { label: 'Instagram', href: 'https://instagram.com/creativebrain' },
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  style={{
                    fontFamily: 'var(--mono)', fontSize: 10,
                    color: 'var(--muted)', textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

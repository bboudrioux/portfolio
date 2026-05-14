'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { PENTA_AXES, PENTA_VALS } from '@/data/skills';
import { useLang } from '@/hooks/useLang';
import { useApp } from '@/context/AppContext';

const TWO_PI = Math.PI * 2;
const HALF_PI = Math.PI / 2;
const CX = 210, CY = 210, R = 148;

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

function vertexPos(i: number, scale: number) {
  const angle = i * (TWO_PI / 5) - HALF_PI;
  return { x: CX + Math.cos(angle) * scale, y: CY + Math.sin(angle) * scale };
}

export default function SkillPentagon() {
  const t = useLang();
  const { lang } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeRef = useRef(0);
  const hoverRef = useRef(-1);

  const drawFrame = useCallback((canvas: HTMLCanvasElement, progress: number) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = 420, H = 420;
    ctx.clearRect(0, 0, W * dpr, H * dpr);
    ctx.save();
    ctx.scale(dpr, dpr);

    const aIdx = activeRef.current;
    const activeAxis = PENTA_AXES[aIdx];

    // Reference rings
    for (let ring = 1; ring <= 4; ring++) {
      const rScale = R * ring / 4;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const v = vertexPos(i, rScale);
        if (i === 0) { ctx.moveTo(v.x, v.y); } else { ctx.lineTo(v.x, v.y); }
      }
      ctx.closePath();
      ctx.strokeStyle = ring === 4 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Axis lines
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 5; i++) {
      const v = vertexPos(i, R);
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(v.x, v.y);
      ctx.stroke();
    }

    // Filled polygon
    const eased = easeInOut(Math.min(progress, 1));
    const verts = PENTA_VALS.map((val, i) => vertexPos(i, (val / 5) * eased * R));
    ctx.beginPath();
    verts.forEach((v, i) => i === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y));
    ctx.closePath();
    const grad = ctx.createRadialGradient(CX, CY, 0, CX, CY, R);
    grad.addColorStop(0, `rgba(${activeAxis.colorRgb},0.35)`);
    grad.addColorStop(1, `rgba(${activeAxis.colorRgb},0.05)`);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = `rgba(${activeAxis.colorRgb},0.7)`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Vertex dots
    verts.forEach((v, i) => {
      const isActive = i === aIdx;
      ctx.beginPath();
      ctx.arc(v.x, v.y, isActive ? 5 : 3.5, 0, TWO_PI);
      if (isActive) {
        ctx.shadowColor = activeAxis.color;
        ctx.shadowBlur = 12;
      }
      ctx.fillStyle = isActive ? activeAxis.color : `rgba(${PENTA_AXES[i].colorRgb},0.7)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Axis dots (clickable) + labels
    for (let i = 0; i < 5; i++) {
      const angle = i * (TWO_PI / 5) - HALF_PI;
      const dotPos = vertexPos(i, R + 14);
      const isActive = i === aIdx;
      const isHover = i === hoverRef.current;
      const axis = PENTA_AXES[i];

      ctx.beginPath();
      ctx.arc(dotPos.x, dotPos.y, isActive || isHover ? 9 : 7, 0, TWO_PI);
      ctx.fillStyle = `rgba(${axis.colorRgb},${isActive ? 0.35 : 0.15})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${axis.colorRgb},${isActive ? 0.8 : 0.4})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Labels
      const labelDist = R + 36;
      const lx = CX + Math.cos(angle) * labelDist;
      const ly = CY + Math.sin(angle) * labelDist;

      ctx.font = `${isActive ? '700' : '500'} 11px var(--font-syne, Syne, sans-serif)`;
      ctx.fillStyle = isActive ? axis.color : 'rgba(255,255,255,0.45)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const lineH = 14;
      ctx.fillText(axis.labelLine1, lx, ly - lineH / 2);
      ctx.fillText(axis.labelLine2, lx, ly + lineH / 2);
    }

    // Center logo
    ctx.beginPath();
    ctx.arc(CX, CY, 18, 0, TWO_PI);
    ctx.fillStyle = `rgba(${activeAxis.colorRgb},0.15)`;
    ctx.fill();
    ctx.strokeStyle = `rgba(${activeAxis.colorRgb},0.5)`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = `500 10px var(--font-mono, "JetBrains Mono", monospace)`;
    ctx.fillStyle = activeAxis.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CB', CX, CY);

    ctx.restore();
  }, []);

  // Animation loop
  const startAnim = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    progressRef.current = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;

    function step() {
      progressRef.current = Math.min(progressRef.current + 0.035, 1);
      drawFrame(canvas!, progressRef.current);
      if (progressRef.current < 1) rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);
  }, [drawFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 420 * dpr;
    canvas.height = 420 * dpr;
    startAnim();
    return () => cancelAnimationFrame(rafRef.current);
  }, [startAnim]);

  const handleCanvasMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 420 / rect.width;
    const scaleY = 420 / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    let found = -1;
    for (let i = 0; i < 5; i++) {
      const dotPos = vertexPos(i, R + 14);
      if (Math.hypot(mx - dotPos.x, my - dotPos.y) < 28) { found = i; break; }
    }
    hoverRef.current = found;
    canvas.style.cursor = found >= 0 ? 'pointer' : 'default';
    if (progressRef.current >= 1) drawFrame(canvas, 1);
  }, [drawFrame]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 420 / rect.width;
    const scaleY = 420 / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    for (let i = 0; i < 5; i++) {
      const dotPos = vertexPos(i, R + 14);
      if (Math.hypot(mx - dotPos.x, my - dotPos.y) < 28) {
        activeRef.current = i;
        setActiveIdx(i);
        startAnim();
        return;
      }
    }
  }, [startAnim]);

  const active = PENTA_AXES[activeIdx];

  return (
    <>
    <style>{`
      @media (max-width: 700px) {
        .pentagon-grid { grid-template-columns: 1fr !important; }
        .pentagon-canvas-wrap { justify-content: center; }
        .pentagon-canvas { width: min(340px, 100%) !important; height: auto !important; }
      }
    `}</style>
    <div className="pentagon-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
      {/* Canvas */}
      <div className="pentagon-canvas-wrap" style={{ display: 'flex', justifyContent: 'center' }}>
        <canvas
          ref={canvasRef}
          className="pentagon-canvas"
          style={{ width: 420, height: 420, maxWidth: '100%' }}
          onMouseMove={handleCanvasMouseMove}
          onClick={handleCanvasClick}
          onMouseLeave={() => { hoverRef.current = -1; if (progressRef.current >= 1 && canvasRef.current) drawFrame(canvasRef.current, 1); }}
        />
      </div>

      {/* Detail panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Active card */}
        <div style={{
          background: 'var(--glass)', backdropFilter: 'blur(16px)',
          borderRadius: 16, border: `0.5px solid rgba(${active.colorRgb},0.35)`,
          padding: 20,
        }}>
          <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 15, color: active.color, marginBottom: 4 }}>
            {active.labelLine1} {active.labelLine2}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '12px 0' }}>
            {active.tools.map((tool) => (
              <span key={tool} style={{
                padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 500,
                border: `0.5px solid rgba(${active.colorRgb},0.3)`,
                background: `rgba(${active.colorRgb},0.1)`, color: active.color,
              }}>{tool}</span>
            ))}
          </div>
          <p style={{ fontSize: 12, lineHeight: 1.7, color: 'var(--muted)', marginBottom: 12 }}>
            {lang === 'en' ? active.descEn : active.desc}
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: `rgba(${active.colorRgb},0.08)`, border: `0.5px solid rgba(${active.colorRgb},0.25)`,
            borderRadius: 999, padding: '4px 12px',
            fontFamily: 'var(--font-mono)', fontSize: 10, color: active.color,
          }}>
            ⏱ {active.xp} {t.skills.xpUnit}
          </div>
        </div>

        {/* Other axes list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PENTA_AXES.map((axis, i) => {
            if (i === activeIdx) return null;
            return (
              <button
                key={i}
                onClick={() => { activeRef.current = i; setActiveIdx(i); startAnim(); }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'var(--glass)', backdropFilter: 'blur(12px)',
                  borderRadius: 12, border: '0.5px solid var(--border)',
                  padding: '10px 14px', cursor: 'pointer', transition: 'border-color 0.2s',
                  textAlign: 'left', width: '100%',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `rgba(${axis.colorRgb},0.4)`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: axis.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 600, fontSize: 12, color: 'var(--text)' }}>
                    {axis.labelLine1} {axis.labelLine2}
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: axis.color }}>{axis.xp} {t.skills.xpShort}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
    </>
  );
}

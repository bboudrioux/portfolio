"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useLang } from "@/hooks/useLang";
import { PROJECTS, Project } from "@/data/projects";
import ProjectModal from "@/components/ProjectModal";

const TAG_COLORS: Record<
  string,
  { bg: string; color: string; border: string }
> = {
  v: {
    bg: "rgba(124,111,245,0.1)",
    color: "var(--pl)",
    border: "rgba(124,111,245,0.2)",
  },
  t: {
    bg: "rgba(45,212,160,0.08)",
    color: "var(--teal)",
    border: "rgba(45,212,160,0.2)",
  },
  a: {
    bg: "rgba(239,159,39,0.1)",
    color: "var(--amber)",
    border: "rgba(239,159,39,0.2)",
  },
  g: {
    bg: "rgba(255,255,255,0.05)",
    color: "var(--muted)",
    border: "rgba(255,255,255,0.1)",
  },
};

const THUMB_CLASS: Record<string, string> = {
  "th-v": "v",
  "th-t": "t",
  "th-a": "a",
  "th-c": "r",
};

const N = PROJECTS.length;
const STEP = 360 / N;

interface Dims {
  isMobile: boolean;
  r: number;
  cardW: number;
  cardH: number;
  sceneH: number;
  orbitD: number;
  cardMl: number;
  cardMt: number;
}

function getDims(w: number): Dims {
  if (w < 640) {
    return { isMobile: true, r: 0, cardW: 0, cardH: 0, sceneH: 0, orbitD: 0, cardMl: 0, cardMt: 0 };
  }
  if (w < 960) {
    return { isMobile: false, r: 190, cardW: 360, cardH: 200, sceneH: 380, orbitD: 440, cardMl: -180, cardMt: -76 };
  }
  return { isMobile: false, r: 290, cardW: 550, cardH: 250, sceneH: 480, orbitD: 640, cardMl: -250, cardMt: -95 };
}

const SHARED_STYLES = `
  @keyframes glow-v{0%,100%{border-color:rgba(168,156,247,.7);box-shadow:0 0 28px rgba(168,156,247,.45),0 0 55px rgba(168,156,247,.15)}50%{border-color:rgba(168,156,247,.2);box-shadow:0 0 10px rgba(168,156,247,.1)}}
  @keyframes glow-t{0%,100%{border-color:rgba(45,212,160,.7);box-shadow:0 0 28px rgba(45,212,160,.45),0 0 55px rgba(45,212,160,.15)}50%{border-color:rgba(45,212,160,.2);box-shadow:0 0 10px rgba(45,212,160,.1)}}
  @keyframes glow-a{0%,100%{border-color:rgba(239,159,39,.7);box-shadow:0 0 28px rgba(239,159,39,.45),0 0 55px rgba(239,159,39,.15)}50%{border-color:rgba(239,159,39,.2);box-shadow:0 0 10px rgba(239,159,39,.1)}}
  @keyframes glow-r{0%,100%{border-color:rgba(248,113,113,.7);box-shadow:0 0 28px rgba(248,113,113,.45),0 0 55px rgba(248,113,113,.15)}50%{border-color:rgba(248,113,113,.2);box-shadow:0 0 10px rgba(248,113,113,.1)}}
  .poc{transition:scale .35s cubic-bezier(.25,.46,.45,.94)}
  .poc-arrow{transition:background .2s,transform .2s}
  .poc-arrow:hover{background:rgba(168,156,247,.25)!important;transform:scale(1.1)}
`;

export default function PageProjects() {
  const t = useLang();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [winW, setWinW] = useState(1200);

  useEffect(() => {
    setWinW(window.innerWidth);
    const handleResize = () => setWinW(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const dims = getDims(winW);
  const {
    isMobile,
    r: R_DYN,
    cardW: CARD_W,
    cardH: CARD_H,
    sceneH: SCENE_H,
    orbitD: ORBIT_D,
    cardMl: CARD_ML,
    cardMt: CARD_MT,
  } = dims;

  const rRef = useRef(R_DYN);
  useEffect(() => {
    rRef.current = R_DYN;
  }, [R_DYN]);

  const sceneRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const swipeStartX = useRef(0);

  const st = useRef({
    angle: 0,
    target: 0,
    isDrag: false,
    x0: 0,
    a0: 0,
    delta: 0,
    lastTs: 0,
    activeIdx: 0,
  });

  const nearest = useCallback(() => {
    const norm = ((-st.current.angle % 360) + 360) % 360;
    return Math.round(norm / STEP) % N;
  }, []);

  const snapTo = useCallback((idx: number) => {
    const c = st.current;
    c.activeIdx = idx;
    const base = -(idx * STEP);
    c.target = base + Math.round((c.angle - base) / 360) * 360;
    setActiveIdx(idx);
  }, []);

  const updateCards = useCallback((angle: number) => {
    const r = rRef.current;
    if (r === 0) return;
    const ar = (angle * Math.PI) / 180;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const theta = (i / N) * Math.PI * 2;
      const x = Math.sin(theta) * r;
      const z = Math.cos(theta) * r;
      card.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`;
      const wZ = Math.cos(theta + ar) * r;
      card.style.opacity = (0.9 + ((wZ / r + 1) / 2) * 0.9).toFixed(3);
    });
  }, []);

  /* 3D carousel RAF + events — only when not mobile */
  useEffect(() => {
    if (isMobile) return;
    const scene = sceneRef.current;
    const ring = ringRef.current;
    if (!scene || !ring) return;
    const ringEl = ring as HTMLDivElement;
    const sceneEl = scene as HTMLDivElement;
    const c = st.current;
    let rafId: number;

    function loop(ts: number) {
      c.lastTs = ts;
      if (!c.isDrag) {
        const diff = c.target - c.angle;
        if (Math.abs(diff) > 0.02) c.angle += diff * 0.1;
        else c.angle = c.target;
        ringEl.style.transform = `rotateY(${c.angle}deg)`;
        updateCards(c.angle);
        const cur = nearest();
        if (cur !== c.activeIdx) { c.activeIdx = cur; setActiveIdx(cur); }
      }
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const onDown = (e: MouseEvent) => {
      c.isDrag = true; c.x0 = e.clientX; c.a0 = c.angle; c.delta = 0;
      document.body.style.cursor = "grabbing";
    };
    const onMove = (e: MouseEvent) => {
      if (!c.isDrag) return;
      c.delta = Math.abs(e.clientX - c.x0);
      c.angle = c.a0 + (e.clientX - c.x0) * 0.28;
      ringEl.style.transform = `rotateY(${c.angle}deg)`;
      updateCards(c.angle);
    };
    const onUp = () => {
      if (!c.isDrag) return;
      c.isDrag = false;
      document.body.style.cursor = "";
      snapTo(nearest());
    };
    const onTouchStart = (e: TouchEvent) => {
      c.isDrag = true; c.x0 = e.touches[0].clientX; c.a0 = c.angle; c.delta = 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!c.isDrag) return;
      c.delta = Math.abs(e.touches[0].clientX - c.x0);
      c.angle = c.a0 + (e.touches[0].clientX - c.x0) * 0.28;
      ringEl.style.transform = `rotateY(${c.angle}deg)`;
      updateCards(c.angle);
    };
    const onTouchEnd = () => {
      if (!c.isDrag) return;
      c.isDrag = false;
      snapTo(nearest());
    };
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); snapTo((nearest() - 1 + N) % N); }
      if (e.key === "ArrowRight") { e.preventDefault(); snapTo((nearest() + 1) % N); }
    };

    sceneEl.addEventListener("mousedown", onDown);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    sceneEl.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", onTouchEnd);
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      sceneEl.removeEventListener("mousedown", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      sceneEl.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("keydown", onKey);
    };
  }, [isMobile, nearest, snapTo, updateCards, modalOpen]);

  const openModal = (p: Project) => {
    setModalOpen(true);
    setSelectedProject(p);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedProject(null);
  };

  const arrowStyle: React.CSSProperties = {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "rgba(168,156,247,.1)",
    border: "0.5px solid rgba(168,156,247,.35)",
    color: "var(--pl)",
    fontSize: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    userSelect: "none",
    flexShrink: 0,
  };

  /* ─── MOBILE LAYOUT ─── */
  if (isMobile) {
    const p = PROJECTS[activeIdx];
    const cc = THUMB_CLASS[p.thumb] ?? "v";
    const img = p.images.desktop[0];

    return (
      <>
        <style>{SHARED_STYLES}</style>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "16px 16px" }}>
          {/* Header */}
          <div style={{ marginBottom: 20 }}>
            <h2 style={{
              fontFamily: 'var(--font-syne,"Syne",sans-serif)',
              fontWeight: 800,
              fontSize: "clamp(22px,5vw,30px)",
              color: "var(--text)",
              margin: "0 0 6px",
            }}>
              {t.projects.title}
            </h2>
            <p style={{
              fontFamily: 'var(--font-inter,"Inter",sans-serif)',
              fontSize: 13,
              color: "var(--muted)",
              margin: 0,
            }}>
              {t.projects.sub}
            </p>
          </div>

          {/* Mobile card — swipeable */}
          <div
            className="poc"
            onTouchStart={e => { swipeStartX.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              const dx = e.changedTouches[0].clientX - swipeStartX.current;
              if (Math.abs(dx) > 40) {
                setActiveIdx(prev => dx < 0 ? (prev + 1) % N : (prev - 1 + N) % N);
              }
            }}
            onClick={() => openModal(p)}
            style={{
              borderRadius: 14,
              background: "rgba(10,12,28,0.95)",
              border: "0.5px solid rgba(255,255,255,0.1)",
              overflow: "hidden",
              animation: `glow-${cc} 1.4s ease-in-out infinite`,
              cursor: "pointer",
              marginBottom: 8,
            }}
          >
            {/* Screenshot */}
            {img && (
              <div style={{ position: "relative", width: "100%", height: 170 }}>
                <Image
                  src={`/projects/${p.slug}/${img}`}
                  alt={p.title}
                  fill
                  unoptimized
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 50%, rgba(6,8,16,.9))",
                }} />
                <div style={{
                  position: "absolute", top: 8, left: 8, zIndex: 2,
                  display: "flex", alignItems: "center", gap: 5,
                  background: "rgba(6,8,16,.85)", border: "0.5px solid rgba(45,212,160,.35)",
                  borderRadius: 999, padding: "3px 8px",
                }}>
                  <span style={{
                    width: 5, height: 5, borderRadius: "50%",
                    background: "var(--teal)",
                    animation: "blink 1.4s ease-in-out infinite",
                    flexShrink: 0,
                  }} />
                  <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--teal)" }}>LIVE</span>
                </div>
              </div>
            )}

            {/* Info */}
            <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{
                fontFamily: 'var(--font-syne,"Syne",sans-serif)',
                fontWeight: 700, fontSize: 14, color: "var(--text)",
              }}>
                {p.title}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)", wordBreak: "break-all" }}>
                {p.url}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {p.tags.slice(0, 4).map((tag, j) => {
                  const tc = TAG_COLORS[tag.c] ?? TAG_COLORS.g;
                  return (
                    <span key={j} style={{
                      background: tc.bg, border: `0.5px solid ${tc.border}`, color: tc.color,
                      borderRadius: 999, padding: "2px 8px", fontSize: 10, fontWeight: 500,
                      fontFamily: 'var(--font-inter,"Inter",sans-serif)',
                    }}>
                      {tag.l}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 16 }}>
            <div className="poc-arrow" style={arrowStyle}
              onClick={() => setActiveIdx(i => (i - 1 + N) % N)}>‹</div>
            <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
              {PROJECTS.map((_, i) => (
                <div key={i} onClick={() => setActiveIdx(i)} style={{
                  width: activeIdx === i ? 20 : 6, height: 6, borderRadius: 3,
                  background: activeIdx === i ? "var(--pl)" : "rgba(255,255,255,.2)",
                  cursor: "pointer", transition: "all .3s",
                }} />
              ))}
            </div>
            <div className="poc-arrow" style={arrowStyle}
              onClick={() => setActiveIdx(i => (i + 1) % N)}>›</div>
          </div>

          <p style={{
            textAlign: "center", fontFamily: "var(--mono)", fontSize: 10,
            color: "var(--muted)", marginTop: 10,
          }}>
            Swipe · clic pour ouvrir
          </p>
        </div>

        {modalOpen && selectedProject && (
          <ProjectModal project={selectedProject} onClose={closeModal} />
        )}
      </>
    );
  }

  /* ─── DESKTOP / TABLET 3D CAROUSEL ─── */
  return (
    <>
      <style>{SHARED_STYLES + `
        .poc-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:32px}
        @media(max-width:900px){.poc-header{flex-direction:column;gap:12px}}
      `}</style>

      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "16px 24px" }}>
        {/* Header */}
        <div className="poc-header">
          <div>
            <h2 style={{
              fontFamily: 'var(--font-syne,"Syne",sans-serif)',
              fontWeight: 800, fontSize: "clamp(24px,3vw,34px)",
              color: "var(--text)", margin: "0 0 6px",
            }}>
              {t.projects.title}
            </h2>
            <p style={{
              fontFamily: 'var(--font-inter,"Inter",sans-serif)',
              fontSize: 13, color: "var(--muted)", margin: 0,
            }}>
              {t.projects.sub}
            </p>
          </div>
        </div>

        {/* Orbit scene */}
        <div
          ref={sceneRef}
          style={{
            width: "100%",
            height: SCENE_H,
            position: "relative",
            perspective: "1200px",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            userSelect: "none",
          }}
        >
          <div style={{
            position: "relative", width: "100%", height: "100%",
            transformStyle: "preserve-3d",
            transform: "rotateX(-16deg)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {/* Orbit track */}
            <div style={{
              position: "absolute", top: "35%", left: "50%",
              width: ORBIT_D, height: ORBIT_D,
              marginTop: -ORBIT_D / 2, marginLeft: -ORBIT_D / 2,
              borderRadius: "50%",
              border: "1px dashed rgba(255,255,255,0.05)",
              transform: "rotateX(90deg)",
              pointerEvents: "none",
            }} />

            {/* Ring */}
            <div
              ref={ringRef}
              style={{
                position: "absolute", top: "35%", left: "50%",
                transformStyle: "preserve-3d",
                cursor: "grab",
              }}
            >
              {PROJECTS.map((p, i) => {
                const cc = THUMB_CLASS[p.thumb] ?? "v";
                const img = p.images.desktop[0];
                return (
                  <div
                    key={p.id}
                    ref={el => { cardRefs.current[i] = el; }}
                    className={`poc poc-${cc}`}
                    style={{
                      position: "absolute",
                      width: CARD_W, height: CARD_H,
                      marginTop: CARD_MT, marginLeft: CARD_ML,
                      display: "grid",
                      gridTemplateColumns: "42% 1fr",
                      borderRadius: 14,
                      background: "rgba(10,12,28,0.95)",
                      border: "0.5px solid rgba(255,255,255,0.1)",
                      cursor: "pointer",
                      pointerEvents: activeIdx === i ? "all" : "none",
                      animation: activeIdx === i ? `glow-${cc} 1.4s ease-in-out infinite` : undefined,
                      transform: activeIdx === i ? "scale(1.04)" : undefined,
                    }}
                    onClick={() => {
                      if (st.current.delta < 6) openModal(p);
                    }}
                  >
                    {/* Screenshot column */}
                    <div style={{ position: "relative", overflow: "hidden" }}>
                      {img && (
                        <Image
                          src={`/projects/${p.slug}/${img}`}
                          alt={p.title}
                          fill unoptimized
                          style={{ objectFit: "cover", objectPosition: "top" }}
                        />
                      )}
                      <div style={{
                        position: "absolute", inset: 0,
                        background: "linear-gradient(to right,transparent 40%,rgba(6,8,16,.92))",
                      }} />
                      <div style={{
                        position: "absolute", top: 8, left: 8, zIndex: 2,
                        display: "flex", alignItems: "center", gap: 5,
                        background: "rgba(6,8,16,.85)", border: "0.5px solid rgba(45,212,160,.35)",
                        borderRadius: 999, padding: "3px 8px",
                      }}>
                        <span style={{
                          width: 5, height: 5, borderRadius: "50%",
                          background: "var(--teal)",
                          animation: "blink 1.4s ease-in-out infinite",
                          flexShrink: 0,
                        }} />
                        <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--teal)" }}>LIVE</span>
                      </div>
                    </div>

                    {/* Info column */}
                    <div style={{
                      padding: "12px 14px", display: "flex",
                      flexDirection: "column", gap: 7, justifyContent: "center",
                      minWidth: 0,
                    }}>
                      <div style={{
                        fontFamily: 'var(--font-syne,"Syne",sans-serif)',
                        fontWeight: 700, fontSize: 13, color: "var(--text)",
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>
                        {p.title}
                      </div>
                      <div style={{
                        fontFamily: "var(--mono)", fontSize: 8, color: "var(--muted)",
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>
                        {p.url}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 2 }}>
                        {p.tags.slice(0, 3).map((tag, j) => {
                          const tc = TAG_COLORS[tag.c] ?? TAG_COLORS.g;
                          return (
                            <span key={j} style={{
                              background: tc.bg, border: `0.5px solid ${tc.border}`, color: tc.color,
                              borderRadius: 999, padding: "2px 8px", fontSize: 10, fontWeight: 500,
                              fontFamily: 'var(--font-inter,"Inter",sans-serif)',
                            }}>
                              {tag.l}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 22 }}>
          <div className="poc-arrow" style={arrowStyle}
            onClick={() => snapTo((nearest() - 1 + N) % N)}>‹</div>
          <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
            {PROJECTS.map((_, i) => (
              <div key={i} onClick={() => snapTo(i)} style={{
                width: activeIdx === i ? 20 : 6, height: 6, borderRadius: 3,
                background: activeIdx === i ? "var(--pl)" : "rgba(255,255,255,.2)",
                cursor: "pointer", transition: "all .3s",
              }} />
            ))}
          </div>
          <div className="poc-arrow" style={arrowStyle}
            onClick={() => snapTo((nearest() + 1) % N)}>›</div>
        </div>

        <p style={{
          textAlign: "center", fontFamily: "var(--mono)", fontSize: 10,
          color: "var(--muted)", marginTop: 10,
        }}>
          Drag · ← → · clic pour ouvrir
        </p>
      </div>

      {modalOpen && selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
    </>
  );
}

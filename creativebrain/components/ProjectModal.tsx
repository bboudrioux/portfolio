"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { useLang } from "@/hooks/useLang";
import { useApp } from "@/context/AppContext";

type ImgMode = "desktop" | "mobile";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const TAG_COLORS: Record<
  string,
  { bg: string; color: string; border: string }
> = {
  v: {
    bg: "rgba(124,111,245,0.12)",
    color: "var(--pl)",
    border: "rgba(124,111,245,0.25)",
  },
  t: {
    bg: "rgba(45,212,160,0.1)",
    color: "var(--teal)",
    border: "rgba(45,212,160,0.25)",
  },
  a: {
    bg: "rgba(239,159,39,0.12)",
    color: "var(--amber)",
    border: "rgba(239,159,39,0.25)",
  },
  g: {
    bg: "rgba(255,255,255,0.06)",
    color: "var(--muted)",
    border: "rgba(255,255,255,0.12)",
  },
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [imgMode, setImgMode] = useState<ImgMode>("desktop");
  const [slideIdx, setSlideIdx] = useState(0);
  const t = useLang();
  const { lang } = useApp();

  const images =
    imgMode === "desktop" ? project.images.desktop : project.images.mobile;
  const safeIdx = Math.min(slideIdx, Math.max(0, images.length - 1));

  const prevSlide = useCallback(
    () => setSlideIdx((i) => Math.max(0, i - 1)),
    [],
  );
  const nextSlide = useCallback(
    () => setSlideIdx((i) => Math.min(images.length - 1, i + 1)),
    [images.length],
  );

  const switchMode = useCallback((mode: ImgMode) => {
    setImgMode(mode);
    setSlideIdx(0);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, prevSlide, nextSlide]);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (modalRef.current) {
        modalRef.current.style.opacity = "1";
        modalRef.current.style.transform =
          "translateX(-50%) translateY(-50%) scale(1)";
      }
    });
  }, []);

  const toggleBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: "5px 12px",
    borderRadius: 7,
    fontFamily: "var(--mono)",
    fontSize: 10,
    fontWeight: 500,
    border: `0.5px solid ${active ? "rgba(124,111,245,0.6)" : "rgba(255,255,255,0.35)"}`,
    background: active ? "rgba(124,111,245,0.3)" : "rgba(6,8,16,0.75)",
    color: active ? "var(--pl)" : "rgba(255,255,255,0.85)",
    cursor: "pointer",
    transition: "all 0.15s",
    backdropFilter: "blur(8px)",
  });

  const arrowBtnStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: 38,
    height: 38,
    borderRadius: "50%",
    background: "rgba(124,111,245,0.25)",
    border: "0.5px solid rgba(124,111,245,0.5)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: 20,
    fontWeight: 300,
    zIndex: 2,
    backdropFilter: "blur(8px)",
    transition: "background 0.15s",
  };

  const desc = lang === "en" ? project.descEn : project.desc;

  return (
    <>
      <style>{`
        .modal-tag-pill { transition: transform 0.15s; }
        .modal-tag-pill:hover { transform: translateY(-2px); }
        .modal-action-btn { transition: opacity 0.2s, transform 0.2s; }
        .modal-action-btn:hover { opacity: 0.82; transform: translateY(-1px); }
        .modal-detail-item { transition: background 0.2s; }
        .modal-detail-item:hover { background: rgba(255,255,255,0.04) !important; }
        .slider-arrow:hover { background: rgba(124,111,245,0.45) !important; }
        .modal-toggle-btn:hover { opacity: 0.9; }
        @media (max-width: 640px) {
          .modal-root { width: min(96vw, 1100px) !important; }
          .modal-slider-header { height: 200px !important; }
          .modal-body { padding: 16px 16px 24px !important; }
          .modal-details-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .modal-title-row { flex-wrap: wrap !important; }
          .modal-actions { flex-wrap: wrap !important; }
        }
        @media (max-width: 400px) {
          .modal-details-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(10px)",
          zIndex: 500,
        }}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="modal-root"
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translateX(-50%) translateY(-50%) scale(0.97)",
          opacity: 0,
          transition:
            "opacity 0.35s cubic-bezier(0.2,0,0.2,1), transform 0.35s cubic-bezier(0.2,0,0.2,1)",
          width: "min(88vw, 1100px)",
          maxHeight: "85vh",
          overflowY: "auto",
          background: "rgba(8,10,24,0.97)",
          border: "0.5px solid var(--bb)",
          borderRadius: 20,
          zIndex: 501,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "rgba(0,0,0,0.6)",
            border: "0.5px solid rgba(255,255,255,0.2)",
            borderRadius: "50%",
            width: 32,
            height: 32,
            cursor: "pointer",
            color: "rgba(255,255,255,0.8)",
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            backdropFilter: "blur(8px)",
          }}
        >
          ✕
        </button>

        {/* Image slider header */}
        <div
          className="modal-slider-header"
          style={{
            position: "relative",
            height: 360,
            background: "#060810",
            overflow: "hidden",
            borderRadius: "20px 20px 0 0",
            flexShrink: 0,
          }}
        >
          {/* Image */}
          {images.length > 0 && (
            <Image
              src={`/projects/${project.slug}/${images[safeIdx]}`}
              alt={`${project.title} — ${imgMode} screenshot ${safeIdx + 1}`}
              fill
              style={{
                objectFit: imgMode === "desktop" ? "cover" : "contain",
                objectPosition: "center top",
              }}
              unoptimized
            />
          )}

          {/* Gradient overlay bottom */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 100,
              background:
                "linear-gradient(to top, rgba(8,10,24,0.95), transparent)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* Prev arrow */}
          {safeIdx > 0 && (
            <button
              className="slider-arrow"
              onClick={prevSlide}
              style={{ ...arrowBtnStyle, left: 14 }}
              aria-label={t.modal.prevImg}
            >
              ‹
            </button>
          )}

          {/* Next arrow */}
          {safeIdx < images.length - 1 && (
            <button
              className="slider-arrow"
              onClick={nextSlide}
              style={{ ...arrowBtnStyle, right: 14 }}
              aria-label={t.modal.nextImg}
            >
              ›
            </button>
          )}

          {/* Bottom controls row */}
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 14,
              right: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 2,
            }}
          >
            {/* Desktop / Mobile toggle — bottom left */}
            <div
              style={{
                display: "flex",
                gap: 4,
              }}
            >
              <button
                className="modal-toggle-btn"
                style={toggleBtnStyle(imgMode === "desktop")}
                onClick={() => switchMode("desktop")}
              >
                {t.modal.desktop}
              </button>
              <button
                className="modal-toggle-btn"
                style={toggleBtnStyle(imgMode === "mobile")}
                onClick={() => switchMode("mobile")}
              >
                {t.modal.mobile}
              </button>
            </div>

            {/* Dots + counter — bottom right */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {images.length > 1 && (
                <div style={{ display: "flex", gap: 5 }}>
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlideIdx(i)}
                      style={{
                        width: i === safeIdx ? 18 : 6,
                        height: 6,
                        borderRadius: 3,
                        background:
                          i === safeIdx ? "var(--pl)" : "rgba(255,255,255,0.4)",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        transition: "all 0.2s",
                      }}
                      aria-label={`Image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
              {images.length > 1 && (
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 10,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  {safeIdx + 1} / {images.length}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ padding: "24px 32px 32px" }}>
          {/* Title + URL */}
          <div
            className="modal-title-row"
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: 10,
              gap: 16,
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-syne, "Syne", sans-serif)',
                fontWeight: 700,
                fontSize: 22,
                color: "var(--text)",
                margin: 0,
              }}
            >
              {project.title}
            </h2>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                color: "var(--muted)",
                background: "rgba(255,255,255,0.04)",
                border: "0.5px solid var(--border)",
                borderRadius: 6,
                padding: "3px 10px",
                whiteSpace: "nowrap",
                flexShrink: 0,
                alignSelf: "center",
              }}
            >
              {project.url}
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-inter, "Inter", sans-serif)',
              fontSize: 13,
              color: "var(--muted)",
              lineHeight: 1.8,
              margin: "0 0 20px",
            }}
          >
            {desc}
          </p>

          {/* Tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginBottom: 24,
            }}
          >
            {project.tags.map((tag, i) => {
              const tc = TAG_COLORS[tag.c] || TAG_COLORS.g;
              return (
                <span
                  key={i}
                  className="modal-tag-pill"
                  style={{
                    background: tc.bg,
                    border: `0.5px solid ${tc.border}`,
                    color: tc.color,
                    borderRadius: 999,
                    padding: "4px 12px",
                    fontSize: 11,
                    fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                    fontWeight: 500,
                  }}
                >
                  {tag.l}
                </span>
              );
            })}
          </div>

          {/* Details grid */}
          <div
            className="modal-details-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              marginBottom: 28,
            }}
          >
            {project.details.map((d, i) => (
              <div
                key={i}
                className="modal-detail-item"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "0.5px solid var(--border)",
                  borderRadius: 10,
                  padding: "12px 14px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 9,
                    color: "var(--muted)",
                    marginBottom: 4,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {d.l}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-syne, "Syne", sans-serif)',
                    fontWeight: 600,
                    fontSize: 12,
                    color: "var(--text)",
                  }}
                >
                  {d.v}
                </div>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="modal-actions" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              href={`https://${project.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-action-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "linear-gradient(135deg, var(--purple), var(--pl))",
                border: "none",
                borderRadius: 999,
                padding: "10px 22px",
                color: "#fff",
                fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              {t.modal.visit}
            </a>
            <button
              className="modal-action-btn"
              style={{
                background: "transparent",
                border: "0.5px solid var(--border)",
                borderRadius: 999,
                padding: "10px 22px",
                color: "var(--muted)",
                fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              <a
                href={`https://${project.git}`}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-action-btn"
              >
                {t.modal.github}
              </a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

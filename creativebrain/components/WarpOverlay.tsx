"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import {
  initWarpStars,
  drawWarp,
  getWarpSpeed,
  type WarpStar,
} from "@/lib/warpEngine";

const DURATION = 1200;

export default function WarpOverlay() {
  const { isWarping } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const startRef = useRef<number | null>(null);
  const starsRef = useRef<WarpStar[]>([]);
  // Random destination coords generated each warp
  const destRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isWarping) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    starsRef.current = initWarpStars(500);
    destRef.current = {
      x: parseFloat((Math.random() * 5).toFixed(3)),
      y: parseFloat((Math.random() * 3.5).toFixed(3)),
    };
    startRef.current = null;

    function frame(ts: number) {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const prog = Math.min(elapsed / DURATION, 1);
      const speed = getWarpSpeed(prog);

      drawWarp(ctx!, W, H, starsRef.current, speed, prog);

      if (prog < 1) {
        rafRef.current = requestAnimationFrame(frame);
      }
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [isWarping]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999,
        pointerEvents: "none",
        opacity: isWarping ? 1 : 0,
        transition: "opacity 0.15s ease",
        display: "block",
      }}
    />
  );
}

'use client';

import { useEffect, useRef } from 'react';
import {
  initStars, initNebulas, initCircuitNodes, initMeteors, spawnMeteor,
  drawSpace,
  type Star, type Nebula, type CircuitNode, type Meteor,
} from '@/lib/spaceEngine';

export default function SpaceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let stars: Star[] = [];
    let nebulas: Nebula[] = [];
    let nodes: CircuitNode[] = [];
    let meteors: Meteor[] = [];
    let rafId = 0;
    let t = 0;

    function init(w: number, h: number) {
      W = w;
      H = h;
      canvas!.width = w;
      canvas!.height = h;
      stars = initStars(w, h, 240);
      nebulas = initNebulas(w, h);
      nodes = initCircuitNodes(w, h);
      meteors = initMeteors(w, h);
    }

    function tick() {
      t += 1;

      // Respawn meteors that have gone off-screen
      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i]!;
        if (m.x > W + 100 || m.y > H + 100) {
          meteors[i] = spawnMeteor(W, H);
        }
      }

      drawSpace(ctx!, W, H, t, stars, nebulas, nodes, meteors);
      rafId = requestAnimationFrame(tick);
    }

    init(window.innerWidth, window.innerHeight);

    if (reduced) {
      // Static single frame — no animation loop
      drawSpace(ctx, W, H, 0, stars, nebulas, nodes, meteors);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      cancelAnimationFrame(rafId);
      init(width, height);
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        drawSpace(ctx, W, H, 0, stars, nebulas, nodes, meteors);
      }
    });
    ro.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
}

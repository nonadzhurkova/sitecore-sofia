"use client";

import { useEffect, useRef } from "react";

interface Bundle {
  /** Bezier control points as fractions of the canvas. */
  p: [number, number][];
  /** Half-width of the ribbon, as a fraction of canvas height. */
  width: number;
  /** How many half-turns the ribbon twists along its length. */
  turns: number;
  lines: number;
  /** Indexes into COLORS for the start, middle and end of the ribbon. */
  colors: [number, number, number];
}

const HERO_BUNDLES: Bundle[] = [
  // diagonal: bottom-left corner up to the top-right corner
  { p: [[-0.1, 1.12], [0.28, 1.02], [0.6, 0.62], [1.1, -0.12]], width: 0.25, turns: 3.4, lines: 56, colors: [1, 0, 2] },
];

const STORIES_BUNDLES: Bundle[] = [
  // sweeps from the top-right corner down behind the section heading
  { p: [[1.1, 0.12], [0.78, 0.32], [0.45, 0.22], [-0.1, 0.62]], width: 0.12, turns: 3, lines: 44, colors: [0, 1, 2] },
];

const PAGE_BUNDLES: Bundle[] = [
  // a soft S-curve from the right edge, swooping down and out through the bottom
  { p: [[1.1, 0.05], [0.85, 0.95], [0.6, -0.1], [0.3, 1.15]], width: 0.3, turns: 3, lines: 44, colors: [0, 1, 2] },
];

const VARIANTS = { hero: HERO_BUNDLES, stories: STORIES_BUNDLES, page: PAGE_BUNDLES };

const COLORS = ["var(--color-brand)", "var(--color-flow-orange)", "var(--color-flow-violet)"];

function resolveColor(value: string): string {
  const m = value.match(/^var\((--[\w-]+)\)$/);
  if (!m) return value;
  return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || "#e42325";
}

export default function TwistRibbons({
  intensity = 1,
  speed = 1,
  variant = "hero",
  animate = true,
  className = "",
}: {
  /** false draws a single still frame (no animation loop). */
  animate?: boolean;
  variant?: keyof typeof VARIANTS;
  intensity?: number;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const palette = COLORS.map(resolveColor);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    const minFrame = lowPower ? 1000 / 30 : 0;

    let W = 0, H = 0, dpr = 1, t = 0, last = 0, raf = 0;
    let running = false;
    let visible = true;

    function resize() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!ctx || !W || !H) return;
      ctx.clearRect(0, 0, W, H);
      const steps = 60;
      ctx.lineWidth = 1;
      VARIANTS[variant].forEach((b, bi) => {
        const P = b.p.map(([x, y]) => [x * W, y * H]);
        const count = W < 640 ? Math.round(b.lines * 0.6) : b.lines;
        const grad = ctx.createLinearGradient(P[0][0], P[0][1], P[3][0], P[3][1]);
        grad.addColorStop(0, palette[b.colors[0]]);
        grad.addColorStop(0.5, palette[b.colors[1]]);
        grad.addColorStop(1, palette[b.colors[2]]);
        ctx.strokeStyle = grad;
        for (let i = 0; i < count; i++) {
          const k = i / (count - 1) - 0.5; // -0.5 .. 0.5 across the ribbon
          const strand = i % 7 === 3 ? 1.9 : 1; // a few brighter strands for depth
          ctx.globalAlpha = Math.min(
            1,
            intensity * strand * (0.17 + 0.4 * Math.pow(1 - Math.abs(k) * 2, 1.5)),
          );
          ctx.beginPath();
          for (let j = 0; j <= steps; j++) {
            const u = j / steps;
            const v = 1 - u;
            // cubic bezier point and tangent
            const x = v*v*v*P[0][0] + 3*v*v*u*P[1][0] + 3*v*u*u*P[2][0] + u*u*u*P[3][0];
            const y = v*v*v*P[0][1] + 3*v*v*u*P[1][1] + 3*v*u*u*P[2][1] + u*u*u*P[3][1];
            const dx = 3*v*v*(P[1][0]-P[0][0]) + 6*v*u*(P[2][0]-P[1][0]) + 3*u*u*(P[3][0]-P[2][0]);
            const dy = 3*v*v*(P[1][1]-P[0][1]) + 6*v*u*(P[2][1]-P[1][1]) + 3*u*u*(P[3][1]-P[2][1]);
            const len = Math.hypot(dx, dy) || 1;
            // Ribbon width: pinched at both ends, wide in the middle,
            // and each line swings across it as the ribbon twists.
            const w = Math.pow(Math.sin(Math.PI * u), 0.9) * b.width * H;
            const theta = u * Math.PI * b.turns + t * (bi ? -0.8 : 1) + bi;
            const off = Math.cos(theta + k * 2.2) * k * 2 * w;
            const px = x + (-dy / len) * off;
            const py = y + (dx / len) * off;
            if (j) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
          }
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    }

    function loop(ts: number) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (minFrame && ts - last < minFrame) return;
      const dt = last ? Math.min((ts - last) / 1000, 0.1) : 0;
      last = ts;
      t += dt * speed * ((2 * Math.PI) / 30);
      draw();
    }

    function sync() {
      const shouldRun = animate && visible && !document.hidden && !motion.matches;
      if (shouldRun && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (!shouldRun) draw();
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw();
      sync();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    resize();
    draw();
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [intensity, speed, variant, animate]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

interface FlowLinesProps {
  lineCount?: number;
  /** Three colours (start, middle, tail). CSS colours or `var(--token)` references. */
  colors?: [string, string, string];
  /** 1 = a full cycle in about 26 seconds. */
  speed?: number;
  /** Overall opacity multiplier. */
  intensity?: number;
  origin?: "right" | "left";
  className?: string;
}

const DEFAULT_COLORS: [string, string, string] = [
  "var(--color-brand)",
  "var(--color-flow-orange)",
  "var(--color-flow-violet)",
];

function resolveColor(value: string): string {
  const m = value.match(/^var\((--[\w-]+)\)$/);
  if (!m) return value;
  return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || "#e42325";
}

// Deterministic pseudo-random in [0, 1) so lines look the same on every render.
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function FlowLines({
  lineCount = 56,
  colors = DEFAULT_COLORS,
  speed = 1,
  intensity = 1,
  origin = "right",
  className = "",
}: FlowLinesProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const palette = colors.map(resolveColor);
    const seeds = Array.from({ length: lineCount }, (_, i) => ({
      a: rnd(i, 1),
      b: rnd(i, 2),
      c: rnd(i, 3),
    }));
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    const minFrame = lowPower ? 1000 / 30 : 0;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let W = 0;
    let H = 0;
    let dpr = 1;
    let t = 0;
    let last = 0;
    let raf = 0;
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
      const n = W < 640 ? Math.min(lineCount, 20) : lineCount;
      const flip = origin === "left";
      const X = (x: number) => (flip ? W - x : x);
      const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

      // One bundle of long curves. The start points are spread out along the top and
      // right edge; the end points are gathered into a narrow group at the bottom, so
      // the bundle narrows softly (no single pinch). Each line is its own cubic curve
      // with a slightly different bow, so lines cross only at shallow angles.
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1 || 1);
        const s = seeds[i];
        const sx = lerp(W * 0.55, W * 1.05, k) + Math.sin(t * 0.4 + k * 1.5) * W * 0.02;
        const sy = lerp(-0.1 * H, 0.45 * H, k);
        const fx = lerp(W * 0.36, W * 0.5, k) + Math.sin(t * 0.35 + k * 2.2) * W * 0.015;
        const fy = 1.08 * H;
        const f = 0.88 + 0.12 * s.a; // staggered line ends
        const ex = sx + (fx - sx) * f;
        const ey = sy + (fy - sy) * f;
        const dx = ex - sx;
        const dy = ey - sy;
        const m = Math.hypot(dx, dy) || 1;
        const nx = -dy / m;
        const ny = dx / m;
        const bow = H * 0.22 * (1 + 0.4 * Math.sin(t * 0.5 + k * 2 + s.b * 3));
        const bow2 = bow * 0.5 * (1 + 0.6 * Math.sin(t * 0.45 + k * 3));

        const grad = ctx.createLinearGradient(X(sx), sy, X(ex), ey);
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.5, palette[1]);
        grad.addColorStop(1, palette[2]);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = Math.min(1, intensity * (0.4 + 0.4 * s.b));
        ctx.beginPath();
        ctx.moveTo(X(sx), sy);
        ctx.bezierCurveTo(
          X(sx + dx * 0.3 + nx * bow),
          sy + dy * 0.3 + ny * bow,
          X(sx + dx * 0.7 + nx * bow2),
          sy + dy * 0.7 + ny * bow2,
          X(ex),
          ey,
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function loop(ts: number) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (minFrame && ts - last < minFrame) return;
      const dt = last ? (ts - last) / 1000 : 0;
      last = ts;
      t += dt * speed * ((2 * Math.PI) / 26);
      draw();
    }

    function sync() {
      const shouldRun = visible && !document.hidden && !motionQuery.matches;
      if (shouldRun && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (!shouldRun) draw(); // one static frame (reduced motion / paused)
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw();
      sync();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    motionQuery.addEventListener("change", sync);

    resize();
    draw();
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, [lineCount, colors, speed, intensity, origin]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}

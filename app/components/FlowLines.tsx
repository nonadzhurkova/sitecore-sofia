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
      const dir = origin === "right" ? -1 : 1;
      const x0 = origin === "right" ? W + 40 : -40;
      const steps = 40;
      const len = W * 0.95;
      const cy0 = H * (W < 640 ? 0.5 : 0.55);

      // Centre axis of the helix and its unit normals.
      const px: number[] = [];
      const py: number[] = [];
      for (let j = 0; j <= steps; j++) {
        const u = j / steps;
        px.push(x0 + dir * u * len);
        py.push(cy0 - H * 0.4 * Math.pow(u, 1.15) + Math.sin(u * 2.4 + t * 0.5) * H * 0.05);
      }
      const nx: number[] = [];
      const ny: number[] = [];
      for (let j = 0; j <= steps; j++) {
        const a = Math.max(0, j - 1);
        const b = Math.min(steps, j + 1);
        const dx = px[b] - px[a];
        const dy = py[b] - py[a];
        const m = Math.hypot(dx, dy) || 1;
        nx.push(-dy / m);
        ny.push(dx / m);
      }

      // Helix: every line winds around the shared axis with its own phase, so lines
      // cross each other and form a braided lattice (a spiral seen from the side).
      const radius = H * 0.3;
      const turns = 1.4; // full revolutions along the axis
      ctx.lineWidth = dpr > 1 ? 1.3 : 1;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1 || 1);
        const s = seeds[i];
        const phase = k * Math.PI * 2;
        const r = radius * (0.85 + 0.15 * s.c);
        const last = Math.floor(steps * (0.8 + 0.2 * s.a)); // staggered line ends
        const grad = ctx.createLinearGradient(x0, 0, x0 + dir * len, 0);
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.45, palette[1]);
        grad.addColorStop(1, palette[2]);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = Math.min(1, intensity * (0.3 + 0.35 * (0.5 + 0.5 * s.b)));
        ctx.beginPath();
        for (let j = 0; j <= last; j++) {
          const u = j / steps;
          const off = r * Math.sin(u * turns * Math.PI * 2 + t * 0.6 + phase);
          const x = px[j] + nx[j] * off;
          const y = py[j] + ny[j] * off;
          if (j) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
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

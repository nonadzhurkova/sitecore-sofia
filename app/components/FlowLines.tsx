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
      const steps = 70;

      // Axis: one long quadratic curve from the top corner, down through the middle,
      // to the bottom edge. Control points are fractions of the canvas.
      const ax = W * 1.02;
      const ay = -0.15 * H;
      const qx = W * 0.62;
      const qy = 0.35 * H;
      const bx = W * 0.28;
      const by = 1.15 * H;
      const px: number[] = [];
      const py: number[] = [];
      const nx: number[] = [];
      const ny: number[] = [];
      for (let j = 0; j <= steps; j++) {
        const u = j / steps;
        const m = 1 - u;
        px.push(m * m * ax + 2 * m * u * qx + u * u * bx);
        py.push(m * m * ay + 2 * m * u * qy + u * u * by);
        const dx = 2 * m * (qx - ax) + 2 * u * (bx - qx);
        const dy = 2 * m * (qy - ay) + 2 * u * (by - qy);
        const len = Math.hypot(dx, dy) || 1;
        nx.push(-dy / len);
        ny.push(dx / len);
      }

      // Twisted ribbon: each line's offset from the axis is proportional to its
      // distance from a "node". Lines converge to a single pinch there and cross over,
      // then fan out again on the other side. The node drifts slowly.
      const wmax = H * 1.0;
      const node = 0.64 + 0.08 * Math.sin(t * 0.5);
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1 || 1);
        const s = seeds[i];
        const first = Math.floor(steps * 0.08 * s.c);
        const last = Math.floor(steps * (0.85 + 0.15 * s.a)); // staggered line ends
        const grad = ctx.createLinearGradient(flip ? 0 : W, 0, flip ? W : W * 0.2, 0);
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.5, palette[1]);
        grad.addColorStop(1, palette[2]);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = Math.min(1, intensity * (0.4 + 0.4 * s.b));
        ctx.beginPath();
        for (let j = first; j <= last; j++) {
          const u = j / steps;
          const off =
            (k - 0.5) * wmax * (u - node) * 2 * (1 + 0.12 * Math.sin(u * 4 + t * 0.7)) +
            Math.sin(u * 5 + t * 0.8 + k * 1.4) * H * 0.015;
          const x = px[j] + nx[j] * off;
          const y = py[j] + ny[j] * off;
          const X = flip ? W - x : x;
          if (j === first) ctx.moveTo(X, y);
          else ctx.lineTo(X, y);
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

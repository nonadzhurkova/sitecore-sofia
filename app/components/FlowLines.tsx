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
      ctx.lineWidth = 1;

      // One ribbon: every line follows the same centre curve and is offset sideways by
      // its place in the ribbon times a width that swings with a twist phase. The
      // edges stay together (lines share the same ends) and the ribbon turns over,
      // narrowing to a thin band where it is edge-on. Width never reaches zero, so
      // there is no hard pinch.
      const P: [number, number][] = [
        [W * 1.03, -0.06 * H],
        [W * 0.96, 0.5 * H],
        [W * 0.55, 0.92 * H],
        [W * 0.04, 1.06 * H],
      ];
      const bez = (s: number) => {
        const u = 1 - s;
        const b0 = u * u * u, b1 = 3 * u * u * s, b2 = 3 * u * s * s, b3 = s * s * s;
        return [
          b0 * P[0][0] + b1 * P[1][0] + b2 * P[2][0] + b3 * P[3][0],
          b0 * P[0][1] + b1 * P[1][1] + b2 * P[2][1] + b3 * P[3][1],
        ];
      };
      const STEPS = 70;
      const maxW = Math.min(W * 0.2, 300);
      const twists = 1.6;
      // Precompute centre points and unit normals once per frame.
      const pts: { x: number; y: number; nx: number; ny: number; w: number }[] = [];
      for (let j = 0; j <= STEPS; j++) {
        const s = j / STEPS;
        const [x, y] = bez(s);
        const [x2, y2] = bez(Math.min(1, s + 0.005));
        const [x1, y1] = bez(Math.max(0, s - 0.005));
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const env = Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + s * 0.88)), 0.6);
        const swing = 0.1 + 0.9 * Math.abs(Math.cos(Math.PI * twists * s * 2 - t));
        pts.push({ x, y, nx: -dy / len, ny: dx / len, w: maxW * (0.08 + 0.92 * env) * swing });
      }
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1 || 1) - 0.5;
        const sd = seeds[i % seeds.length];
        const first = pts[0];
        const last = pts[STEPS];
        const grad = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.5, palette[1]);
        grad.addColorStop(1, palette[2]);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = Math.min(1, intensity * (0.55 + 0.4 * sd.b));
        ctx.beginPath();
        for (let j = 0; j <= STEPS; j++) {
          const q = pts[j];
          const x = X(q.x + q.nx * q.w * k);
          const y = q.y + q.ny * q.w * k;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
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

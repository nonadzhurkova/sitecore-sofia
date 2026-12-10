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

      // Two families of curves, as in the reference. Each family starts at one narrow
      // point; every line leaves at its own angle (shallow ones sweep far across,
      // steep ones drop straight down) and all bend the same way. The two families
      // cross each other and form the twisted lattice.
      const family = (
        count: number,
        o: [number, number], // origin
        endA: [number, number], // first end point
        endB: [number, number], // last end point
        bulge: number, // how far the lines lean toward their first direction
        alpha: number,
        phase: number,
      ) => {
        for (let i = 0; i < count; i++) {
          const k = i / (count - 1 || 1);
          const s = seeds[(i + Math.round(phase * 7)) % seeds.length];
          const sway = Math.sin(t * 0.4 + phase + k * 1.3);
          const ox = o[0] + (k - 0.5) * W * 0.03 + sway * W * 0.01;
          const oy = o[1] + (k - 0.5) * H * 0.05;
          const f = 0.9 + 0.1 * s.a; // staggered line ends
          const ex = lerp(endA[0], endB[0], k) + Math.sin(t * 0.35 + phase + k * 2.2) * W * 0.012;
          const ey = lerp(endA[1], endB[1], k);
          const tx = ox + (ex - ox) * f;
          const ty = oy + (ey - oy) * f;
          // Control point: close to the origin's height and near the end's x, so the
          // curve leaves flat and then bends down. More bulge for the far-ending lines.
          const lean = bulge * (1 - k * 0.7);
          const cx = lerp(tx, ox, lean);
          const cy = lerp(oy, ty, 0.04 + 0.2 * k);
          const grad = ctx.createLinearGradient(X(ox), oy, X(tx), ty);
          grad.addColorStop(0, palette[0]);
          grad.addColorStop(0.5, palette[1]);
          grad.addColorStop(1, palette[2]);
          ctx.strokeStyle = grad;
          ctx.globalAlpha = Math.min(1, intensity * alpha * (0.7 + 0.3 * s.b));
          ctx.beginPath();
          ctx.moveTo(X(ox), oy);
          ctx.quadraticCurveTo(X(cx), cy, X(tx), ty);
          ctx.stroke();
        }
      };

      const n1 = Math.ceil(n * 0.6);
      family(n1, [W * 1.02, -0.08 * H], [W * 0.1, 1.05 * H], [W * 0.78, 1.05 * H], 0.55, 0.9, 0);
      family(n - n1, [W * 1.04, 0.45 * H], [W * 0.18, 1.05 * H], [-0.02 * W, 0.7 * H], 0.4, 0.6, 2.1);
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

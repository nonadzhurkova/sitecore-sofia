"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export interface StackPhoto {
  src: string;
  alt: string;
  caption: string;
}

/** A stack of event photos; the top one slides away every few seconds. Pausable, and static for reduced motion. */
export default function PhotoStack({ photos, interval = 3800 }: { photos: StackPhoto[]; interval?: number }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const n = photos.length;

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(q.matches);
    const on = () => setReduced(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  const running = !paused && !hover && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), interval);
    return () => clearInterval(id);
  }, [running, n, interval]);

  const pose = (offset: number) => {
    // offset 0 = top, 1..2 = behind, n-1 = just left (slides out), others hidden behind
    if (offset === 0) return "z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100";
    if (offset === 1) return "z-20 translate-x-3 -translate-y-1 rotate-[3deg] scale-[0.96] opacity-100";
    if (offset === 2) return "z-10 -translate-x-2 -translate-y-2 -rotate-[3deg] scale-[0.92] opacity-100";
    if (offset === n - 1) return "z-40 -translate-x-[115%] -rotate-[10deg] scale-100 opacity-0";
    return "z-0 -translate-y-3 scale-[0.9] opacity-0";
  };

  return (
    <div>
      <div
        className="relative aspect-[4/3] w-full"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photos from our events"
      >
        {photos.map((p, i) => {
          const offset = (i - active + n) % n;
          return (
            <figure
              key={p.src}
              aria-hidden={offset !== 0}
              className={`absolute inset-0 m-0 overflow-hidden rounded-card border-4 border-white bg-line shadow-2 transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none ${pose(offset)}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
            </figure>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <p aria-live={running ? "off" : "polite"} className="font-mono text-xs text-muted">
          {photos[active].caption}
        </p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-slate transition-colors hover:bg-tint hover:text-ink"
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}

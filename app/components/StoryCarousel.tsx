"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FlowLines from "./FlowLines";

export interface Story {
  slug: string;
  title: string;
  date: string;
  location: string;
  thumbnail: string;
  resourceCount: number;
}

const ACCENTS = ["bg-navy", "bg-orange", "bg-violet", "bg-teal"];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const isOnline = (s: Story) => s.location.toLowerCase() === "online";

type Filter = "All" | "In-Person" | "Online";
const FILTERS: Filter[] = ["All", "In-Person", "Online"];

export default function StoryCarousel({ stories }: { stories: Story[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [edge, setEdge] = useState({ start: true, end: false, thumb: 100, left: 0 });
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });

  const shown = stories.filter(
    (s) => filter === "All" || (filter === "Online" ? isOnline(s) : !isOnline(s)),
  );

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const vis = max > 0 ? t.clientWidth / t.scrollWidth : 1;
    setEdge({
      start: t.scrollLeft <= 2,
      end: t.scrollLeft >= max - 2,
      thumb: vis * 100,
      left: max > 0 ? (t.scrollLeft / max) * (100 - vis * 100) : 0,
    });
  }, []);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [filter, update]);

  const go = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const first = t.children[0] as HTMLElement | undefined;
    const second = t.children[1] as HTMLElement | undefined;
    const step = first && second ? second.offsetLeft - first.offsetLeft : t.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.target !== trackRef.current) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const roundBtn =
    "grid size-12 place-items-center rounded-full border border-line bg-white text-ink shadow-1 transition-[box-shadow,transform,opacity] hover:-translate-y-px hover:shadow-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:translate-y-0";

  return (
    <section id="stories" className="relative overflow-hidden py-24" aria-labelledby="stories-heading">
      <FlowLines lineCount={24} intensity={0.5} speed={0.8} className="flow-mask-quiet" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="stories-heading" className="text-[clamp(30px,3.6vw,44px)]">
              Event stories
            </h2>
            <p className="mt-3 max-w-lg text-slate">
              Talks, takeaways and resources from every meetup we&apos;ve hosted.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/past-events"
              className="mr-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-brand-dark"
            >
              View all events <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button type="button" className={roundBtn} aria-label="Previous story" disabled={edge.start} onClick={() => go(-1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={roundBtn} aria-label="Next story" disabled={edge.end} onClick={() => go(1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter stories"
          className="mb-7 mt-8 inline-flex gap-1 rounded-full border border-line bg-white p-1 shadow-1"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-[18px] py-2.5 text-sm font-medium leading-none transition-colors ${
                filter === f ? "bg-ink text-white" : "text-slate hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Event stories, use left and right arrow keys to scroll"
        onKeyDown={onKey}
        onScroll={update}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !trackRef.current) return;
          drag.current = { down: true, moved: false, x: e.clientX, left: trackRef.current.scrollLeft };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down || !trackRef.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) d.moved = true;
          if (d.moved) trackRef.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
        onClickCapture={(e) => {
          if (drag.current.moved) { e.preventDefault(); drag.current.moved = false; }
        }}
        onDragStart={(e) => e.preventDefault()}
        className="relative z-10 flex list-none snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain px-[max(24px,calc((100vw-72rem)/2+24px))] pb-8 pt-2 [scroll-padding-inline:max(24px,calc((100vw-72rem)/2+24px))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {shown.map((s) => {
          const online = isOnline(s);
          const accent = ACCENTS[hash(s.slug) % ACCENTS.length];
          return (
            <li
              key={s.slug}
              className="group relative isolate flex w-[min(600px,85vw)] flex-none snap-start flex-col overflow-hidden rounded-panel border border-line bg-white shadow-2 transition-[transform,box-shadow] duration-300 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-violet hover:-translate-y-1 hover:shadow-3 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Link
                href={`/past-events/${s.slug}`}
                aria-label={`${s.title} — read the story`}
                draggable={false}
                className="absolute inset-0 z-[2] rounded-panel"
              />
              <div className={`relative flex min-h-[260px] flex-col gap-5 overflow-hidden p-6 text-white sm:p-8 ${accent}`}>
                <span
                  aria-hidden="true"
                  className="absolute -right-20 -top-20 size-72 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.18),transparent_70%)]"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/20 px-2.5 py-1 font-mono text-xs font-medium">
                    {online ? "Online" : "In-Person"}
                  </span>
                  <time className="font-mono text-[13px] opacity-90">{s.date}</time>
                </div>
                <h3 className="relative line-clamp-3 text-[clamp(24px,2.6vw,30px)] font-medium leading-tight tracking-[-0.03em] text-white">
                  {s.title}
                </h3>
                <dl className="relative mt-auto flex flex-wrap gap-7">
                  <div>
                    <dd className="text-[22px] font-semibold leading-none tracking-tight">
                      {online ? "Online" : s.location.replace(", Sofia", "")}
                    </dd>
                    <dt className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-wider opacity-80">
                      {online ? "format" : "venue"}
                    </dt>
                  </div>
                  {s.resourceCount > 0 && (
                    <div>
                      <dd className="text-[22px] font-semibold leading-none tracking-tight">{s.resourceCount}</dd>
                      <dt className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-wider opacity-80">
                        {s.resourceCount === 1 ? "resource" : "resources"}
                      </dt>
                    </div>
                  )}
                </dl>
              </div>
              <div className="relative aspect-[16/8.5] overflow-hidden bg-line">
                {s.thumbnail && (
                  <Image
                    src={s.thumbnail}
                    alt=""
                    fill
                    sizes="600px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                )}
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 right-6 z-[1] inline-flex items-center gap-2 rounded-full bg-white px-[18px] py-3 text-sm font-semibold leading-none text-ink shadow-2"
              >
                Read the story
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </li>
          );
        })}
      </ul>

      {shown.length === 0 && (
        <p className="py-10 text-center text-muted">No stories in this category yet.</p>
      )}

      <div
        aria-hidden="true"
        className="relative z-10 mx-auto h-1 w-[calc(100%-48px)] max-w-6xl overflow-hidden rounded bg-line"
      >
        <i
          className="absolute inset-y-0 rounded bg-ink"
          style={{ width: `${edge.thumb}%`, left: `${edge.left}%` }}
        />
      </div>
    </section>
  );
}

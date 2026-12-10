"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

export interface PastEventItem {
  slug: string;
  title: string;
  date: string;
  year: number;
  location: string;
  shortDescription: string;
}

const isOnline = (e: PastEventItem) => e.location.toLowerCase() === "online";

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; text: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-full border border-line bg-white p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-full px-4 py-2.5 text-sm font-medium leading-none transition-colors ${
            value === o.value ? "bg-ink text-white" : "text-slate hover:text-ink"
          }`}
        >
          {o.text}
        </button>
      ))}
    </div>
  );
}

export default function PastEventsBrowser({ events }: { events: PastEventItem[] }) {
  const [format, setFormat] = useState<"all" | "In-Person" | "Online">("all");
  const [year, setYear] = useState<string>("all");
  const years = useMemo(() => [...new Set(events.map((e) => e.year))].sort((a, b) => b - a), [events]);

  const shown = events.filter(
    (e) =>
      (format === "all" || (format === "Online" ? isOnline(e) : !isOnline(e))) &&
      (year === "all" || String(e.year) === year),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <Chips
          label="Filter by format"
          value={format}
          onChange={setFormat}
          options={[
            { value: "all", text: "All formats" },
            { value: "In-Person", text: "In-Person" },
            { value: "Online", text: "Online" },
          ]}
        />
        <Chips
          label="Filter by year"
          value={year}
          onChange={setYear}
          options={[{ value: "all", text: "All years" }, ...years.map((y) => ({ value: String(y), text: String(y) }))]}
        />
      </div>

      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "event" : "events"} shown
      </p>

      <ul className="mt-6 border-t border-line">
        {shown.map((e) => {
          const online = isOnline(e);
          return (
            <li key={e.slug} className="border-b border-line">
              <Link
                href={`/past-events/${e.slug}`}
                className="group -mx-4 grid items-center gap-3 rounded-xl px-4 py-7 transition-colors hover:bg-tint md:grid-cols-[150px_1fr_auto] md:gap-8"
              >
                <div className="font-mono text-sm leading-relaxed text-muted">
                  <span className="block text-ink">{e.date}</span>
                  {e.location}
                </div>
                <div>
                  <h2 className="text-xl">{e.title}</h2>
                  <p className="mt-1.5 line-clamp-2 text-[15px] text-slate">{e.shortDescription}</p>
                </div>
                <div className="flex items-center justify-between gap-4 md:flex-col md:items-end md:gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium ${
                      online ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {online ? "Online" : "In-Person"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink">
                    View recap
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="py-12 text-center text-muted">No events match these filters.</p>}
    </div>
  );
}

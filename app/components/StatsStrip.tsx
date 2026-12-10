import Link from "next/link";
import { COMMUNITY_STATS } from "../data/site-config";
import { getPastEvents } from "../utils/events";

export default function StatsStrip() {
  const stats: { value: string; label: string; href?: string }[] = [
    { value: String(getPastEvents().length), label: "Events", href: "/past-events" },
    { value: COMMUNITY_STATS.speakers, label: "Speakers", href: "/community" },
    { value: COMMUNITY_STATS.cities, label: "Cities" },
    { value: COMMUNITY_STATS.since, label: "Since" },
  ];

  return (
    <section aria-label="Community in numbers" className="border-y border-line bg-white">
      <dl className="mx-auto grid max-w-[1280px] grid-cols-2 px-6 md:grid-cols-4">
        {stats.map((s, i) => {
          const inner = (
            <>
              <dd className="order-1 mt-2.5 text-[clamp(28px,3.3vw,44px)] font-normal leading-none tracking-[-0.03em] text-ink tabular-nums whitespace-nowrap">
                {s.value}
              </dd>
              <dt className="order-2 mt-2.5 font-mono text-[13px] font-medium uppercase tracking-wide text-muted">
                {s.label}
              </dt>
            </>
          );
          const cls = `flex flex-col px-4 py-6 md:py-9 md:px-6 ${
            i % 2 === 1 ? "border-l border-line" : ""
          } ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${
            i > 0 ? "md:border-l md:border-line" : ""
          } ${i === 0 ? "pl-0 md:pl-0" : ""} ${i === 2 ? "pl-0 md:pl-6" : ""}`;
          return (
            <div key={s.label} className={cls}>
              {s.href ? (
                <Link href={s.href} className="flex flex-col rounded-ctl transition-opacity hover:opacity-70">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}

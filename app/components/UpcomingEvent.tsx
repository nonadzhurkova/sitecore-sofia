import Link from "next/link";
import { ArrowRight, CalendarDays, CircleCheck } from "lucide-react";
import { LINKEDIN_GROUP_URL } from "../data/site-config";
import { getUpcomingEvent } from "../utils/events";

const btnPrimary =
  "inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-medium text-white shadow-1 transition-colors hover:bg-brand-dark";
const btnSecondary =
  "inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-6 text-[15px] font-medium text-ink transition-colors hover:bg-tint";

export default function UpcomingEvent() {
  const upcoming = getUpcomingEvent();

  return (
    <section id="upcoming" className="scroll-mt-20 bg-tint py-24">
      <div className="mx-auto max-w-6xl px-6">
        {upcoming ? <Card event={upcoming[1]} /> : <Empty />}
      </div>
    </section>
  );
}

function Empty() {
  return (
    <div className="mx-auto max-w-2xl rounded-panel border border-line bg-white px-8 py-14 text-center shadow-1">
      <span className="mx-auto grid size-11 place-items-center rounded-xl bg-brand-tint text-brand-dark">
        <CalendarDays size={22} aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-[clamp(26px,3vw,34px)]">Next event will be announced soon</h2>
      <p className="mx-auto mt-3 max-w-md text-slate">
        Follow our LinkedIn group to hear first, and catch up on previous meetups in the meantime.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={LINKEDIN_GROUP_URL} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
          Follow on LinkedIn <ArrowRight size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <Link href="/past-events" className={btnSecondary}>
          See past events
        </Link>
      </div>
    </div>
  );
}

function Card({ event }: { event: import("../data/events").Event }) {
  const online = event.location.toLowerCase() === "online";
  const agenda = event.agenda?.slice(0, 4) ?? [];
  return (
    <div className="rounded-panel bg-gradient-to-br from-brand via-flow-orange to-flow-violet p-px shadow-3">
      <div className="grid overflow-hidden rounded-[23px] bg-white lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-8 lg:p-11">
          <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[13px] font-medium text-muted">
            <span
              className={`rounded-full px-2.5 py-1 ${
                online ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
              }`}
            >
              {online ? "Online" : "In-Person"}
            </span>
            <span>{event.date}</span>
            <span aria-hidden="true">·</span>
            <span>{event.location}</span>
          </div>
          <h2 className="text-[clamp(26px,3vw,34px)]">{event.title}</h2>
          <p className="mt-4 text-slate">{event.shortDescription}</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            {event.registrationUrl ? (
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                Register <ArrowRight size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <>
                <span
                  aria-disabled="true"
                  className="inline-flex h-11 cursor-not-allowed items-center rounded-full border border-line bg-tint px-6 text-[15px] font-medium text-muted"
                >
                  Registration coming soon
                </span>
                <a
                  href={LINKEDIN_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-brand-dark"
                >
                  Follow us on LinkedIn for updates <ArrowRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </>
            )}
          </div>
        </div>
        {agenda.length > 0 && (
          <div className="border-t border-line bg-tint p-8 lg:border-l lg:border-t-0 lg:p-11">
            <h3 className="mb-5 font-mono text-[13px] font-medium uppercase tracking-wide text-muted">
              Agenda
            </h3>
            <ul className="grid gap-3.5">
              {agenda.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[15.5px] leading-snug text-ink">
                  <CircleCheck size={20} aria-hidden="true" className="mt-px shrink-0 text-teal" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

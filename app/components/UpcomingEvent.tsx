import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { LINKEDIN_GROUP_URL, NEXT_EVENT_PLAN } from "../data/site-config";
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

function MiniCalendar({ year, month }: { year: number; month: number }) {
  const first = new Date(year, month - 1, 1);
  const days = new Date(year, month, 0).getDate();
  const offset = (first.getDay() + 6) % 7; // Monday first
  const monthName = first.toLocaleString("en-US", { month: "long" });
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[320px] rotate-2 rounded-card bg-white p-5 shadow-3 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none"
    >
      <div className="mb-4 flex items-baseline justify-between">
        <span className="text-lg font-medium tracking-tight text-ink">{monthName}</span>
        <span className="font-mono text-sm text-muted">{year}</span>
      </div>
      <div className="mb-2 grid grid-cols-7 text-center font-mono text-[11px] uppercase text-muted">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[13px] tabular-nums text-slate">
        {cells.map((d, i) => (
          <span key={i} className="grid aspect-square place-items-center rounded-md">
            {d ?? ""}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 rounded-ctl border border-dashed border-brand/40 bg-brand-tint px-3 py-2 font-mono text-xs font-medium text-brand-dark">
        <span className="size-1.5 rounded-full bg-brand" />
        Date to be announced
      </div>
    </div>
  );
}

function Empty() {
  const plan = NEXT_EVENT_PLAN;
  return (
    <div className="relative isolate overflow-hidden rounded-panel bg-ink shadow-3">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(600px_380px_at_85%_10%,rgb(122_99_214/0.45),transparent_70%),radial-gradient(520px_360px_at_10%_100%,rgb(228_35_37/0.35),transparent_70%),radial-gradient(400px_300px_at_55%_0%,rgb(232_121_47/0.22),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]"
      />
      <div className="grid items-center gap-12 px-8 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-16 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-white/90 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-flow-orange opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-flow-orange" />
            </span>
            In planning
          </span>
          <h2 className="mt-6 text-[clamp(34px,4.6vw,56px)] leading-[1.05] text-white">
            {plan ? (
              <>
                Our next meetup is planned for{" "}
                <span className="whitespace-nowrap bg-gradient-to-r from-[#ff8a8c] via-flow-orange to-[#b8a9ff] bg-clip-text text-transparent">
                  {plan.label}
                </span>
              </>
            ) : (
              "Next event will be announced soon"
            )}
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/75">
            Date and agenda are coming. Follow our LinkedIn group to hear first, and catch up on
            previous meetups in the meantime.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={LINKEDIN_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink shadow-2 transition-transform hover:-translate-y-px"
            >
              Follow on LinkedIn <ArrowRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <Link
              href="#stories"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
            >
              Browse past events
            </Link>
          </div>
        </div>
        {plan && <MiniCalendar year={plan.year} month={plan.month} />}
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

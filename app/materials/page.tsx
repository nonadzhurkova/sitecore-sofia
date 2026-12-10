import { Metadata } from "next";
import Link from "next/link";
import { Code2, ExternalLink, FileText, PlayCircle } from "lucide-react";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/materials" },
  title: "Session Materials",
  description:
    "Slides, recordings and resources from every Sitecore Sofia User Group meetup, in one place.",
};

interface Session {
  speaker: string;
  title: string;
}

interface MaterialResource {
  label: string;
  href: string;
  comingSoon?: boolean;
}

interface EventMaterial {
  title: string;
  date: string;
  location: string;
  link: string;
  sessions: Session[];
  resources: MaterialResource[];
  noMaterials?: boolean;
}

const eventMaterials: EventMaterial[] = [
  {
    title: "Claude for Developers: Best Practices",
    date: "June 22, 2026",
    location: "Online",
    link: "/past-events/june-2026",
    sessions: [
      { speaker: "Nona Dzhurkova", title: "Claude for Developers: Best Practices" },
    ],
    resources: [
      { label: "Event Presentation", href: "/events/june-2026/Claude Presentation.pptx" },
    ],
  },
  {
    title: "Lunch & Learn: AI Tools for Developers + Sitecore Content Hub Deep Dive",
    date: "May 27, 2026",
    location: "Sofia",
    link: "/past-events/may-2026",
    sessions: [
      { speaker: "Nona Dzhurkova", title: "AI Tools for Developers" },
      { speaker: "Yonko Borisov", title: "Sitecore Content Hub Deep Dive" },
    ],
    resources: [],
  },
  {
    title: "SUGCON Recap + CDP & Personalize",
    date: "April 24, 2026",
    location: "Online",
    link: "/past-events/april-2026-meetup",
    sessions: [
      { speaker: "Nona Dzhurkova & Yonko Borisov", title: "SUGCON Recap" },
      { speaker: "Stefan Zhuntovski (Americaneagle.com)", title: "CDP & Personalize" },
    ],
    resources: [
      { label: "Event Recording", href: "https://www.youtube.com/watch?v=ppouRKKj92E" },
      { label: "Event Presentation", href: "/events/april-2026/SUGCON-2026%20FINAL.pptx" },
    ],
  },
  {
    title: "Sitecore User Group Sofia: Fall 2025 Edition",
    date: "September 30, 2025",
    location: "Campus X, Sofia",
    link: "/past-events/september-2025-meetup",
    sessions: [
      { speaker: "", title: "Sitecore for Non-Technical Audiences" },
      { speaker: "", title: "Sitecore Search: Extractor & Search Flow" },
    ],
    resources: [],
    noMaterials: true,
  },
  {
    title: "Sitecore Sofia User Group June 2025",
    date: "June 11, 2025",
    location: "Campus X, Sofia",
    link: "/past-events/june-2025-meetup",
    sessions: [
      { speaker: "Nona Dzhurkova & Yonko Borisov", title: "SUGCON 2025 Highlights" },
      { speaker: "Nona Dzhurkova & Yonko Borisov", title: "Live Build: This Website with Next.js & Vercel" },
    ],
    resources: [
      { label: "Event Presentation", href: "https://sitecore-sofia.vercel.app/events/june-2025-meetup/AE_SUGCON.pptx" },
      { label: "GitHub Repository", href: "https://github.com/nonadzhurkova/sitecore-sofia" },
      { label: "SUGCON 2025 Playlist", href: "https://www.youtube.com/playlist?list=PLvwdDTmlDsRy5DRArU-nmWNlWED0vHuJS" },
    ],
  },
];

function iconFor(label: string) {
  const t = label.toLowerCase();
  if (/recording|playlist|video/.test(t)) return PlayCircle;
  if (/presentation|slides/.test(t)) return FileText;
  if (/github|repo/.test(t)) return Code2;
  return ExternalLink;
}

export default function MaterialsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Materials" }]}
        title="Session Materials"
        description="Slides, recordings, and resources from all our meetups."
      />

      <section className="py-12">
        <ul className="mx-auto max-w-[1280px] border-t border-line px-6">
          {eventMaterials.map((event) => (
            <li key={event.link} className="grid gap-5 border-b border-line py-9 md:grid-cols-[1fr_320px] md:gap-12">
              <div>
                <h2 className="text-xl">
                  <Link href={event.link} className="hover:text-brand-dark">
                    {event.title}
                  </Link>
                </h2>
                <p className="mt-1.5 font-mono text-[13px] text-muted">
                  {event.date} · {event.location}
                </p>
                <ul className="mt-4 space-y-1.5 text-[15px] text-slate">
                  {event.sessions.map((session) => (
                    <li key={session.title}>
                      <span className="font-medium text-ink">{session.title}</span>
                      {session.speaker && <span className="text-muted"> — {session.speaker}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                {event.noMaterials ? (
                  <p className="text-[15px] text-muted">No recordings or slides available for this event.</p>
                ) : event.resources.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {event.resources.map((resource) => {
                      const Icon = iconFor(resource.label);
                      return (
                        <li key={resource.label}>
                          <a
                            href={resource.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-tint"
                          >
                            <Icon size={16} aria-hidden="true" className="text-brand-dark" />
                            {resource.label}
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-[15px] text-muted">Coming soon.</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

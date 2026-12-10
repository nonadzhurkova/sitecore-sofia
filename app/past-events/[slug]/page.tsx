import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ImageGallery from '@/app/components/ImageGallery';
import PageHeader from '@/app/components/PageHeader';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, Code2, ExternalLink, FileText, MapPin, PlayCircle } from 'lucide-react';
import { events } from '@/app/data/events';
import { getEventGalleryImages } from '@/app/utils/gallery';
import JsonLd from '@/app/components/JsonLd';
import { SITE_NAME, SITE_URL } from '@/app/data/site-config';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events[slug];

  if (!event) {
    return {
      title: 'Event Not Found',
      description: 'The requested event could not be found.',
    };
  }

  return {
    title: event.title,
    description: event.shortDescription,
    alternates: { canonical: `/past-events/${slug}` },
    openGraph: {
      title: event.title,
      description: event.shortDescription,
      url: `${SITE_URL}/past-events/${slug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: event.coverImage,
          alt: event.title
        }
      ],
      locale: 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description: event.shortDescription,
      images: [event.coverImage],
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(events).map((slug) => ({
    slug,
  }));
}

function resourceIcon(title: string) {
  const t = title.toLowerCase();
  if (/recording|playlist|video|youtube/.test(t)) return PlayCircle;
  if (/presentation|slides|deck/.test(t)) return FileText;
  if (/github|repo|code/.test(t)) return Code2;
  return ExternalLink;
}

function Description({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-slate">
      {text.split('\n\n').map((block, i) => {
        const lines = block.split('\n').filter(Boolean);
        const bullets = lines.filter((l) => l.trim().startsWith('•'));
        const rest = lines.filter((l) => !l.trim().startsWith('•'));
        return (
          <div key={i} className="space-y-3">
            {rest.map((l, j) => (
              <p key={j} className={j === 0 && i === 0 ? 'text-xl text-ink' : undefined}>
                {l}
              </p>
            ))}
            {bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 marker:text-muted">
                {bullets.map((b, j) => (
                  <li key={j}>{b.replace(/^\s*•\s*/, '')}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = events[slug];

  if (!event) {
    notFound();
  }

  const galleryImages = getEventGalleryImages(slug, event.title);
  const online = event.location.toLowerCase() === 'online';
  const pageUrl = `${SITE_URL}/past-events/${slug}`;
  const eventLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        '@id': `${pageUrl}#event`,
        name: event.title,
        description: event.shortDescription,
        startDate: new Date(event.date).toISOString().slice(0, 10),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: online
          ? 'https://schema.org/OnlineEventAttendanceMode'
          : 'https://schema.org/OfflineEventAttendanceMode',
        location: online
          ? { '@type': 'VirtualLocation', url: pageUrl }
          : {
              '@type': 'Place',
              name: event.location,
              address: { '@type': 'PostalAddress', addressLocality: event.location, addressCountry: 'BG' },
            },
        image: [`${SITE_URL}${event.coverImage}`],
        url: pageUrl,
        organizer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Past Events', item: `${SITE_URL}/past-events` },
          { '@type': 'ListItem', position: 3, name: event.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={eventLd} />
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Past Events', href: '/past-events' }, { label: 'Recap' }]}
        title={event.title}
      >
        <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-sm font-medium text-ink">
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={16} aria-hidden="true" className="text-muted" />
            {event.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="text-muted" />
            {event.location}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-xs ${
              online ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {online ? 'Online' : 'In-Person'}
          </span>
        </div>
      </PageHeader>

      <section className="py-14">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div>
            <Description text={event.description} />
            <Link
              href="/past-events"
              className="mt-10 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-brand-dark"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to all events
            </Link>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-line bg-white p-6 shadow-1">
              <h2 className="mb-3 text-base font-medium">Resources</h2>
              {event.resources.length > 0 ? (
                <ul className="grid gap-1">
                  {event.resources.map((r) => {
                    const Icon = resourceIcon(r.title);
                    return (
                      <li key={r.url}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="-mx-2 flex items-center gap-3 rounded-ctl px-2 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-tint"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-tint text-brand-dark">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          {r.title}
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-[15px] text-muted">No slides or recordings for this event.</p>
              )}
              <Link
                href="/materials"
                className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[15px] font-medium text-ink hover:text-brand-dark"
              >
                All session materials →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <h2 className="mb-6 text-[clamp(26px,3vw,34px)]">Event gallery</h2>
            <ImageGallery images={galleryImages} />
          </div>
        </section>
      )}
    </>
  );
}

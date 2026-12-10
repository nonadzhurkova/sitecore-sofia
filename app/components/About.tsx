import Image from "next/image";

const PHOTOS = [
  {
    src: "/events/june-2025-meetup/gallery/Image (4).jpg",
    alt: "The Sitecore Sofia community gathered for a meetup at Campus X",
    cls: "col-span-2 row-span-2",
  },
  {
    src: "/events/november-2026-team-lunch/gallery/team-lunch-1.jpg",
    alt: "The Sitecore team around a long table at lunch",
    cls: "col-span-2",
  },
  {
    src: "/events/may-2026/gallery/PXL_20260527_090611691.jpg",
    alt: "Attendees listening to a talk at our May 2026 Lunch & Learn",
    cls: "col-span-1",
  },
  {
    src: "/events/june-2025-meetup/gallery/Image (3).jpg",
    alt: "Attendees chatting over drinks at Campus X in Sofia",
    cls: "col-span-1",
  },
];

const PILLARS = [
  { label: "Expert talks", text: "Deep dives from practitioners in the field." },
  { label: "Hands-on workshops", text: "Build and experiment together. At our first meetup we built this site live." },
  { label: "Good company", text: "Connect with peers over food and drinks." },
  { label: "Online & in person", text: "Events in Sofia and streamed globally." },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <h2 className="text-[clamp(32px,4vw,48px)] text-balance">
            A place for Sitecore people in Sofia to learn from each other.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-slate">
            A community-driven meetup for anyone interested in Sitecore: developers, marketers, content
            authors, CMS users, and anyone just starting out.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {PHOTOS.map((p) => (
            <figure
              key={p.src}
              className={`group relative m-0 overflow-hidden rounded-card bg-line shadow-1 ${p.cls}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 560px, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </figure>
          ))}
        </div>

        <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.label}>
              <dt className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
                {p.label}
              </dt>
              <dd className="mt-2.5 text-[15px] leading-relaxed text-slate">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

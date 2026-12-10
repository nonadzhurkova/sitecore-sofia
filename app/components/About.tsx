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

export default function About() {
  return (
    <section id="about" className="hero-wash relative scroll-mt-20 overflow-hidden py-28">
      <div className="relative mx-auto max-w-[1280px] px-6">
        <div className="max-w-[75%] max-lg:max-w-full">
          <h2 className="text-balance text-[clamp(36px,5vw,64px)] leading-[1.05]">
            A place for Sitecore people in Sofia to learn from each other.
          </h2>
          <p className="mt-6 text-lg text-slate lg:text-xl">
            A community-driven meetup for anyone interested in Sitecore: developers, marketers, content
            authors, CMS users, and anyone just starting out.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[280px] md:grid-cols-4 md:gap-5">
          {PHOTOS.map((p) => (
            <figure
              key={p.src}
              className={`group relative m-0 overflow-hidden rounded-panel bg-line shadow-2 ${p.cls}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 640px, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </figure>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-[15px] text-slate">
          Expert talks, hands-on workshops, and good company, in Sofia and online. At our first meetup we
          built this site live.
        </p>
      </div>
    </section>
  );
}

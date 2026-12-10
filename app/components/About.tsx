import Image from "next/image";
import { members } from "../data/community";
import PhotoStack, { type StackPhoto } from "./PhotoStack";

// Community members shown in the Networking tile. Add `headshot` when a photo is available.
const PEOPLE: { name: string; initials: string; headshot?: string }[] = [
  ...members.map(({ name, initials, headshot }) => ({ name, initials, headshot })),
  { name: "Doychin Dochev", initials: "DD" },
  { name: "Nikola Rangelov", initials: "NR" },
];

const STACK: StackPhoto[] = [
  {
    src: "/events/may-2026/gallery/PXL_20260527_090611691.jpg",
    alt: "Attendees listening to a talk at our May 2026 Lunch & Learn",
    caption: "Lunch & Learn · May 2026",
  },
  {
    src: "/events/may-2026/gallery/1781527309486.jpeg",
    alt: "A speaker presenting at our May 2026 Lunch & Learn",
    caption: "Lunch & Learn · May 2026",
  },
  {
    src: "/events/june-2025-meetup/gallery/Image (3).jpg",
    alt: "Attendees networking at Campus X in Sofia",
    caption: "Fall 2025 edition · Campus X, Sofia",
  },
  {
    src: "/events/november-2026-team-lunch/gallery/team-lunch-1.jpg",
    alt: "The Sitecore team around a long table at lunch",
    caption: "Team lunch · November 2026",
  },
];

const tile =
  "group relative flex flex-col gap-4 overflow-hidden rounded-panel border border-line bg-white p-7 shadow-1 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const label = "font-mono text-xs font-medium uppercase tracking-wider text-muted";
const body = "text-[15px] leading-relaxed text-slate";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <h2 className="text-[clamp(32px,4vw,48px)] text-balance">
            A place for Sitecore people in Sofia to learn from each other.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-slate">
            A community-driven meetup for anyone interested in Sitecore: expert talks, hands-on
            workshops and good conversations over food and drinks.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Photo tile */}
          <article className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-panel text-white shadow-1 transition-shadow duration-300 hover:shadow-2 md:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[440px]">
            <Image
              src="/events/june-2025-meetup/gallery/Image (4).jpg"
              alt="The Sitecore Sofia community gathered for a meetup at Campus X"
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent"
            />
            <div className="relative p-7">
              <div className="flex gap-2" aria-hidden="true">
                {["Sofia", "Online"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 font-mono text-xs font-medium backdrop-blur"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-[26px] font-medium text-white">Online &amp; in person</h3>
              <p className="mt-1.5 text-base text-white/90">Events in Sofia and streamed globally.</p>
            </div>
          </article>

          {/* Talks and workshops: stacked event photos */}
          <article className={`${tile} lg:col-span-5 lg:row-span-2`}>
            <span className={label}>Expert talks &amp; hands-on workshops</span>
            <div className="px-3 pb-1 pt-3">
              <PhotoStack photos={STACK} />
            </div>
            <p className={body}>
              Deep dives from practitioners in the field, and sessions where we build together. At our
              first meetup we built this site live with Next.js and Vercel.
            </p>
          </article>

          {/* Networking */}
          <article className={`${tile} lg:col-span-5`}>
            <span className={label}>Networking</span>
            <ul
              aria-label="Community members"
              className="flex list-none items-center pl-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              {PEOPLE.map((p) => (
                <li key={p.name} className="-ml-3.5">
                  {p.headshot ? (
                    <Image
                      src={p.headshot}
                      alt={p.name}
                      width={56}
                      height={56}
                      className="size-14 rounded-full border-[3px] border-white object-cover shadow-1"
                    />
                  ) : (
                    <span
                      role="img"
                      aria-label={p.name}
                      className="grid size-14 place-items-center rounded-full border-[3px] border-white bg-tint font-mono text-sm font-medium text-ink shadow-1"
                    >
                      {p.initials}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className={body}>Connect with peers over food and drinks.</p>
          </article>

          {/* Who it's for */}
          <article className={`${tile} md:col-span-2 lg:col-span-7`}>
            <span className={label}>Who it&apos;s for</span>
            <ul className="flex list-none flex-wrap gap-2 p-0 transition-transform duration-300 group-hover:-translate-y-0.5">
              {["Developers", "Marketers", "Content authors", "CMS users", "Just starting out"].map((c) => (
                <li key={c} className="rounded-full border border-line bg-tint px-3.5 py-2.5 text-sm font-medium leading-none text-ink">
                  {c}
                </li>
              ))}
            </ul>
            <p className={body}>
              Everyone interested in Sitecore is welcome, from technical deep-dives to content strategy
              discussions.
            </p>
          </article>

        </div>
      </div>
    </section>
  );
}

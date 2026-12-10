import Image from "next/image";
import { members } from "../data/community";
import { getPastEvents } from "../utils/events";

// Community members shown in the Networking tile. Add `headshot` when a photo is available.
const PEOPLE: { name: string; initials: string; headshot?: string }[] = [
  ...members.map(({ name, initials, headshot }) => ({ name, initials, headshot })),
  { name: "Doychin Dochev", initials: "DD" },
  { name: "Nikola Rangelov", initials: "NR" },
];

const tile =
  "group relative flex flex-col gap-4 overflow-hidden rounded-panel border border-line bg-white p-7 shadow-1 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const label = "font-mono text-xs font-medium uppercase tracking-wider text-muted";
const body = "text-[15px] leading-relaxed text-slate";

export default function About() {
  const latest = getPastEvents()[0]?.[1];
  const online = latest?.location.toLowerCase() === "online";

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

          {/* Expert talks */}
          <article className={`${tile} lg:col-span-5`}>
            <span className={label}>Expert talks</span>
            {latest && (
              <div className="rounded-card border border-line bg-tint p-4 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs text-muted">
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${
                      online ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {online ? "Online" : "In-Person"}
                  </span>
                  <span>{latest.date}</span>
                </div>
                <strong className="block text-[17px] font-medium leading-snug tracking-tight text-ink">
                  {latest.title}
                </strong>
              </div>
            )}
            <p className={body}>Deep dives from practitioners in the field.</p>
          </article>

          {/* Workshops */}
          <article className={`${tile} lg:col-span-5`}>
            <span className={label}>Hands-on workshops</span>
            <pre
              aria-hidden="true"
              className="m-0 overflow-hidden whitespace-pre rounded-card bg-ink px-[18px] py-4 font-mono text-[13px] leading-[1.8] text-[#dbe4f0] transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <span className="text-[#7f93ad]"># June 2025 · live coding demo</span>
              {"\n"}
              <span className="text-[#ff8a8c]">$</span> npx create-next-app{"\n"}
              <span className="text-[#ff8a8c]">$</span> vercel deploy{"\n"}
              <span className="text-[#5fd4b3]">✓</span> live in minutes
            </pre>
            <p className={body}>
              Build and experiment together. At our first meetup we built this site live with Next.js
              and Vercel.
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

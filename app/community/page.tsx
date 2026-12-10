import { Metadata } from "next";
import Image from "next/image";
import PageHeader from "../components/PageHeader";
import { members, Person } from "../data/community";

export const metadata: Metadata = {
  alternates: { canonical: "/community" },
  title: "Our Community",
  description:
    "Meet the organisers, speakers and members behind Sitecore Sofia User Group, the Sitecore community in Sofia, Bulgaria.",
};

function PersonCard({ person }: { person: Person }) {
  return (
    <li className="flex flex-col items-center rounded-panel border border-line bg-white p-7 text-center shadow-1 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {person.headshot ? (
        <div className="relative size-24 overflow-hidden rounded-full border-4 border-white shadow-2">
          <Image src={person.headshot} alt="" fill sizes="96px" className="object-cover" />
        </div>
      ) : (
        <div className="grid size-24 place-items-center rounded-full bg-tint font-mono text-xl font-medium text-ink shadow-1">
          {person.initials}
        </div>
      )}
      <h2 className="mt-4 text-xl">{person.name}</h2>
      <p className="mt-1 text-[15px] text-slate">{person.title}</p>
      <p className="text-sm text-muted">{person.company}</p>
      {person.topics.length > 0 && (
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
          {person.topics.map((topic) => (
            <li
              key={topic}
              className="rounded-full border border-line bg-tint px-3 py-1.5 text-xs font-medium text-ink"
            >
              {topic}
            </li>
          ))}
        </ul>
      )}
      <a
        href={person.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-[#0a66c2]"
      >
        <svg className="size-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
        LinkedIn
        <span className="sr-only">profile of {person.name} (opens in a new tab)</span>
      </a>
    </li>
  );
}

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Community" }]}
        title="Our Community"
        description="The people behind Sitecore Sofia User Group."
      />
      <section className="py-14">
        <ul className="mx-auto grid max-w-[1280px] list-none gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((person) => (
            <PersonCard key={person.name} person={person} />
          ))}
        </ul>
      </section>
    </>
  );
}

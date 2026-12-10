import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import PastEventsBrowser from "../components/PastEventsBrowser";
import { getPastEvents } from "../utils/events";

export const metadata: Metadata = {
  alternates: { canonical: "/past-events" },
  title: "Past Events",
  description: "Highlights, recordings and resources from previous Sitecore Sofia User Group meetups.",
};

export default function PastEvents() {
  const items = getPastEvents().map(([slug, e]) => ({
    slug,
    title: e.title,
    date: e.date,
    year: new Date(e.date).getFullYear(),
    location: e.location,
    shortDescription: e.shortDescription,
  }));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Past Events" }]}
        title="Past Events"
        description="Browse highlights, recordings, and resources from previous meetups."
      />
      <section className="py-12">
        <div className="mx-auto max-w-[1280px] px-6">
          <PastEventsBrowser events={items} />
        </div>
      </section>
    </>
  );
}

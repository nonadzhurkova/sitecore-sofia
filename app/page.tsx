import About from "./components/About";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import StoryCarousel, { type Story } from "./components/StoryCarousel";
import UpcomingEvent from "./components/UpcomingEvent";
import { getPastEvents, getUpcomingEvent } from "./utils/events";

export default function Home() {
  const stories: Story[] = getPastEvents().map(([slug, e]) => ({
    slug,
    title: e.title,
    date: e.date,
    location: e.location,
    thumbnail: e.thumbnail,
    resourceCount: e.resources.length,
  }));

  return (
    <div className="overflow-x-hidden">
      <Hero hasUpcoming={getUpcomingEvent() !== null} />
      <StatsStrip />
      <About />
      <UpcomingEvent />
      <StoryCarousel stories={stories} />
    </div>
  );
}

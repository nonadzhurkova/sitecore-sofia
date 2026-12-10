import { events, type Event } from "../data/events";

/** Events dated in the future, soonest first. Evaluated at build time. */
export function getUpcomingEvents(now: Date = new Date()): [string, Event][] {
  return Object.entries(events)
    .filter(([, e]) => new Date(e.date).getTime() > now.getTime())
    .sort(([, a], [, b]) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getUpcomingEvent(now: Date = new Date()): [string, Event] | null {
  return getUpcomingEvents(now)[0] ?? null;
}

/** Events already held, most recent first. */
export function getPastEvents(now: Date = new Date()): [string, Event][] {
  return Object.entries(events)
    .filter(([, e]) => new Date(e.date).getTime() <= now.getTime())
    .sort(([, a], [, b]) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

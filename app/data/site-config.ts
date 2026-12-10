/** Site-wide constants. Edit here; components read from this file. */

export const SITE_URL = "https://sitecore-sofia.vercel.app";
export const SITE_NAME = "Sitecore Sofia User Group";
export const SITE_DESCRIPTION =
  "Sitecore Sofia User Group is a community-driven meetup in Sofia, Bulgaria for Sitecore developers, architects, marketers and content authors: expert talks, hands-on workshops and good company, in person and online.";

/** Official community profiles, used for structured data (`sameAs`). */
export const SOCIAL_PROFILES = [
  "https://www.linkedin.com/groups/10117145/",
  "https://www.facebook.com/groups/555972777367779/",
  "https://www.youtube.com/@SUGBulgaria",
];

export const LINKEDIN_GROUP_URL = "https://www.linkedin.com/groups/10117145/";

/**
 * Community stats that cannot be derived from events.ts.
 * The event count is computed from the data, so it is not listed here.
 */
export const COMMUNITY_STATS = {
  speakers: "8+",
  cities: "2",
  since: "June 2025",
} as const;

/**
 * Shown in the upcoming-event empty state while no dated event exists.
 * Set to `null` to fall back to a generic "announced soon" message.
 * `year`/`month` (1-12) drive the decorative calendar.
 */
export const NEXT_EVENT_PLAN: { label: string; year: number; month: number } | null = {
  label: "March 2027",
  year: 2027,
  month: 3,
};

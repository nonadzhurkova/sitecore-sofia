/** Site-wide constants. Edit here; components read from this file. */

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

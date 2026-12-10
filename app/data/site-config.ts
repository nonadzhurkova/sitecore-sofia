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

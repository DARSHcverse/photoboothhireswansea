/**
 * The homepage "Event ideas" block. Each season lists the event pages
 * to feature between two dates (month-day, inclusive, UK time). The homepage
 * regenerates hourly, so it switches on its own: nobody edits the homepage.
 *
 * An href that has no entry in config/events.ts yet (a page still to be
 * built) is skipped, so a season can name pages before they exist. Seasons
 * show at least MIN_CARDS cards, topped up from DEFAULT_FEATURED. Dates no
 * season covers show DEFAULT_FEATURED.
 *
 * Brief 2 adds the autumn season (September to mid November) and may refine
 * the Christmas one.
 */
import { PRE_LAUNCH } from "./site";
import { EVENT_PAGES, eventByHref, type EventPage } from "./events";

export interface Season {
  id: string;
  /** "MM-DD", inclusive. */
  from: string;
  to: string;
  heading: string;
  featured: string[];
}

/** No demand claims here ("popular", "booked first"): see docs/seo-plan/decisions.md. */
export const DEFAULT_HEADING = PRE_LAUNCH ? "Events to book for 2027" : "Events to book";

export const SEASONS: Season[] = [
  {
    id: "spring-summer",
    from: "03-01",
    to: "08-31",
    heading: "Booking now for spring and summer",
    featured: [
      "/events/weddings",
      "/events/proms",
      "/events/graduations",
      "/events/18th-birthday",
      "/events/21st-birthday",
    ],
  },
  {
    id: "christmas",
    from: "11-15",
    to: "12-31",
    heading: DEFAULT_HEADING,
    featured: ["/events/christmas-parties", "/events/corporate"],
  },
];

export const DEFAULT_FEATURED = ["/events/weddings", "/events/proms", "/events/birthdays", "/events/corporate"];
const MIN_CARDS = 3;
const MAX_CARDS = 4;

/** Month-day of `date` in UK time, as "MM-DD". */
function ukMonthDay(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("month")}-${get("day")}`;
}

export function seasonFor(date: Date): Season | undefined {
  const md = ukMonthDay(date);
  // No season crosses New Year, so a plain string compare works.
  return SEASONS.find((s) => s.from <= md && md <= s.to);
}

export function featuredFor(date: Date): { heading: string; events: EventPage[] } {
  const season = seasonFor(date);
  const pick = (hrefs: string[]) => hrefs.map(eventByHref).filter((e): e is EventPage => !!e);
  const events = season ? pick(season.featured) : [];
  for (const e of pick(DEFAULT_FEATURED)) {
    if (events.length >= MIN_CARDS) break;
    if (!events.includes(e)) events.push(e);
  }
  // Safety net if DEFAULT_FEATURED ever names only missing pages.
  for (const e of EVENT_PAGES) {
    if (events.length >= MIN_CARDS) break;
    if (!events.includes(e)) events.push(e);
  }
  return { heading: season?.heading ?? DEFAULT_HEADING, events: events.slice(0, MAX_CARDS) };
}

/**
 * Every event page, in one list. /events, the footer's Events column and the
 * homepage "Popular right now" block all read from here.
 *
 * To add an event page: build it, add it to STATIC_PAGES in app/sitemap.ts,
 * then add one entry below. It then appears on /events under its season,
 * in the footer (if footerRank is set) and on the homepage in season (if
 * its href is listed in config/seasons.ts).
 */

export type SeasonGroup = "spring-summer" | "autumn" | "christmas" | "all-year";

export interface EventPage {
  href: string;
  /** Card heading and footer link text. */
  title: string;
  eyebrow: string;
  icon: string;
  /** /events card text. */
  desc: string;
  items: string[];
  /** Short text for the homepage card. */
  short: string;
  /** Pill text and colour on the homepage card. */
  pill: string;
  accent: string;
  /** Which /events section it sits in. */
  group: SeasonGroup;
  /** Position in the footer's Events column (1 = first); omit to leave it out. */
  footerRank?: number;
}

/** /events sections, in page order. A section with no pages is not shown. */
export const SEASON_GROUPS: { id: SeasonGroup; title: string; intro: string }[] = [
  {
    id: "spring-summer",
    title: "Spring and summer",
    intro: "Weddings, proms and summer celebrations. Saturdays from May to September book first.",
  },
  {
    id: "autumn",
    title: "Autumn",
    intro: "Autumn parties and celebrations across Swansea and South Wales.",
  },
  {
    id: "christmas",
    title: "Christmas and New Year",
    intro: "Office parties, festive nights out and New Year celebrations. December dates go early.",
  },
  {
    id: "all-year",
    title: "All year round",
    intro: "Birthdays, corporate events and brand activations, whatever the month.",
  },
];

export const EVENT_PAGES: EventPage[] = [
  {
    href: "/events/weddings",
    title: "Wedding Photo Booth Hire",
    eyebrow: "Wedding Receptions",
    icon: "💍",
    desc: "Keep the energy high after the speeches with elegant prints, premium lighting, and a booth setup that feels like part of the celebration.",
    items: ["Custom photo strip design with names and wedding date", "Guest book upgrades and stylish backdrop options", "Friendly host to keep guests moving and smiling"],
    short: "Soft glam lighting, premium strips, and a setup that stays full from first dance to final song.",
    pill: "Weddings",
    accent: "var(--color-rose)",
    group: "spring-summer",
    footerRank: 1,
  },
  {
    href: "/events/proms",
    title: "Prom Photo Booth Hire",
    eyebrow: "Year 11 & Sixth Form",
    icon: "🕺",
    desc: "Year 11 proms and sixth-form leavers' balls, with school-branded strips and a queue that keeps moving.",
    items: ["An attendant who runs the booth for the whole event", "Fast prints for friendship groups and family photos", "Custom school or graduation branding on the strips"],
    short: "Fast queues and school-branded strips for Year 11 proms and sixth-form leavers' balls.",
    pill: "Proms",
    accent: "var(--color-sky-bright)",
    group: "spring-summer",
    footerRank: 2,
  },
  {
    href: "/events/graduations",
    title: "Graduation Photo Booth Hire",
    eyebrow: "Graduations",
    icon: "🎓",
    desc: "Family parties after the ceremony, department receptions and graduation balls, with mortarboard props and strips with the degree and year.",
    items: ["Strips with the graduate's name, degree and year", "Mortarboards, scrolls and signs as props", "Online gallery for family who couldn't be there"],
    short: "Mortarboard props and strips with the degree and year for graduation parties and balls.",
    pill: "Graduations",
    accent: "var(--color-accent)",
    group: "spring-summer",
    footerRank: 7,
  },
  {
    href: "/events/year-6-leavers",
    title: "Year 6 Leavers' Party Photo Booth",
    eyebrow: "Year 6 Leavers",
    icon: "🎒",
    desc: "Leavers' parties, discos and proms at primary schools, with a strip for every child and an attendant all night.",
    items: ["Strips with the school name and \"Leavers 2027\"", "Props that suit the age group", "One invoice to the school or PTA"],
    short: "A strip for every child at primary school leavers' parties and discos.",
    pill: "Year 6",
    accent: "var(--color-sky-bright)",
    group: "spring-summer",
  },
  {
    href: "/events/rugby-club-presentation-nights",
    title: "Club Presentation Night Photo Booth",
    eyebrow: "Club Presentation Nights",
    icon: "🏉",
    desc: "Rugby, football and cricket club presentation nights, with the club crest on every strip and one invoice to the treasurer.",
    items: ["Club crest and \"Player of the Year\" strips", "Team photos for the club's social media", "Fits the clubhouse function room"],
    short: "Club crest strips and team photos for end-of-season presentation nights.",
    pill: "Clubs",
    accent: "var(--color-accent)",
    group: "spring-summer",
  },
  {
    href: "/events/christenings-and-communions",
    title: "Christening & Communion Photo Booth",
    eyebrow: "Christenings & Communions",
    icon: "🕊️",
    desc: "Daytime christening, naming day and First Holy Communion parties, with soft strip designs and prints for grandparents and godparents.",
    items: ["Strips in white, silver or pastel", "Family-friendly props", "Daytime 2 and 3 hour bookings"],
    short: "Soft strip designs and family props for christenings and communions.",
    pill: "Christenings",
    accent: "var(--color-rose)",
    group: "spring-summer",
  },
  {
    href: "/events/eid",
    title: "Eid Photo Booth Hire",
    eyebrow: "Eid",
    icon: "🌙",
    desc: "Eid al-Fitr and Eid al-Adha parties and community events, with Eid Mubarak strips in English and Arabic and a women-only space on request.",
    items: ["\"Eid Mubarak\" in English and Arabic", "Modest, family-friendly props", "Women-only space with a female attendant"],
    short: "Eid Mubarak strips, family props and a women-only space on request.",
    pill: "Eid",
    accent: "var(--color-sky-bright)",
    group: "spring-summer",
  },
  {
    href: "/events/summer-parties",
    title: "Summer Party Photo Booth Hire",
    eyebrow: "Summer Parties",
    icon: "☀️",
    desc: "Staff summer parties, family fun days, school fairs and garden parties, indoors or under a marquee.",
    items: ["Branded strips for companies", "Indoors or under a marquee or gazebo", "Unlimited prints for every group"],
    short: "Branded strips and props for staff summer parties, fun days and garden parties.",
    pill: "Summer",
    accent: "var(--color-accent)",
    group: "spring-summer",
  },
  {
    href: "/events/engagement-parties",
    title: "Engagement Party Photo Booth Hire",
    eyebrow: "Engagement Parties",
    icon: "💐",
    desc: "Engagement parties with a strip showing your names and date, and a guest book of messages from 4 hours.",
    items: ["Custom strip with your names and date", "Guest book of messages from 4 hours", "Props, backdrop and attendant"],
    short: "Your names on every strip and a guest book of messages from 4 hours.",
    pill: "Engagements",
    accent: "var(--color-rose)",
    group: "spring-summer",
  },
  {
    href: "/events/birthdays",
    title: "Birthday Party Photo Booth Hire",
    eyebrow: "Birthday Parties",
    icon: "🎉",
    desc: "Milestone birthdays, engagement parties, baby showers, and family celebrations all benefit from a booth that keeps guests entertained.",
    items: ["Flexible hire windows for daytime and evening parties", "Props, themed strip layouts, and digital sharing", "Suitable for homes, halls, hotels, and restaurants"],
    short: "Playful props, colourful prints, and a flexible setup for homes, halls, restaurants, and hotels.",
    pill: "Birthdays",
    accent: "var(--color-rose)",
    group: "all-year",
    footerRank: 3,
  },
  {
    href: "/events/18th-birthday",
    title: "18th Birthday Photo Booth Hire",
    eyebrow: "18th Birthdays",
    icon: "🎈",
    desc: "18th parties at rugby clubs, halls and homes, with a custom strip, props for every friendship group and unlimited prints.",
    items: ["Custom strip with the name and \"18\"", "Unlimited prints for every friendship group", "Attendant for the whole party"],
    short: "Props, unlimited prints and a custom strip for 18th parties at clubs, halls and homes.",
    pill: "18th",
    accent: "var(--color-rose)",
    group: "all-year",
    footerRank: 8,
  },
  {
    href: "/events/21st-birthday",
    title: "21st Birthday Photo Booth Hire",
    eyebrow: "21st Birthdays",
    icon: "🥂",
    desc: "21st parties with a custom strip, a guest book with 4 and 5 hour packages and a booth to suit the room.",
    items: ["Custom strip with the name and \"21\"", "Guest book with 4 and 5 hour packages", "Selfie Pod, Glam or Enclosed Booth"],
    short: "A custom strip, a guest book from 4 hours and a booth to suit the room.",
    pill: "21st",
    accent: "var(--color-sky-bright)",
    group: "all-year",
  },
  {
    href: "/events/corporate",
    title: "Corporate Photo Booth Hire",
    eyebrow: "Corporate Events",
    icon: "🏢",
    desc: "Launches, office parties, awards nights, and brand activations need something polished — a booth experience that stays on-brand.",
    items: ["Branded overlays and print templates", "Professional hosting for client-facing events", "Ideal for social sharing and internal events"],
    short: "Professional hosting, branded templates, and a booth experience that feels fun without losing its edge.",
    pill: "Corporate",
    accent: "var(--color-accent)",
    group: "all-year",
    footerRank: 4,
  },
  {
    href: "/events/christmas-parties",
    title: "Christmas Party Photo Booth Hire",
    eyebrow: "Christmas Parties",
    icon: "🎄",
    desc: "Christmas parties, seasonal celebrations, and festive activations add a booth that keeps the room buzzing.",
    items: ["Festive backdrop and props options", "Works for office, hotel, and venue hire nights", "USB and online gallery included in all packages from 3 hours"],
    short: "Festive props and backdrops for office parties, hotel nights and venue hire across Swansea.",
    pill: "Christmas",
    accent: "var(--color-accent)",
    group: "christmas",
    footerRank: 5,
  },
  {
    href: "/events/brand-activations",
    title: "Brand Activation Photo Booth",
    eyebrow: "Brand Activations",
    icon: "📣",
    desc: "Launches, pop-ups, and marketing campaigns where every photo needs to be on-brand and ready to share.",
    items: ["Fully branded overlays with logo and campaign details", "High footfall throughput with quick turnaround", "QR code and digital gallery sharing for guests"],
    short: "Fully branded overlays and fast throughput for launches, pop-ups and campaigns.",
    pill: "Brands",
    accent: "var(--color-sky-bright)",
    group: "all-year",
    footerRank: 6,
  },
];

export function eventByHref(href: string): EventPage | undefined {
  return EVENT_PAGES.find((e) => e.href === href);
}

/** The footer's Events column: up to 8 pages by footerRank. */
export const FOOTER_EVENTS = EVENT_PAGES.filter((e) => e.footerRank !== undefined)
  .sort((a, b) => (a.footerRank ?? 0) - (b.footerRank ?? 0))
  .slice(0, 8);

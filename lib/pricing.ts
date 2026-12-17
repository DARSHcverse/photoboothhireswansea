/**
 * Single source of truth for package pricing.
 *
 * The packages page and the instant price calculator both read this, so a
 * price can never be right in one place and wrong in the other. Keep these
 * figures in sync with any printed or quoted material.
 */

export type BoothType = "open" | "glam" | "enclosed";

export const BOOTH_LABELS: Record<BoothType, string> = {
  open: "Selfie Pod",
  glam: "Glam Booth",
  enclosed: "Enclosed Booth",
};

export const BOOTH_BLURBS: Record<BoothType, string> = {
  open: "Bright, sociable and great for big groups. Our best all-rounder.",
  glam: "Black and white Hollywood portraits with soft studio lighting.",
  enclosed: "Curtain closed, nobody watching — gets the shyest guests involved.",
};

export const HOURS = [2, 3, 4, 5] as const;
export type Hours = (typeof HOURS)[number];

/** Prices in GBP, by booth then hire length. */
export const PRICES: Record<BoothType, Record<Hours, number>> = {
  open: { 2: 250, 3: 325, 4: 400, 5: 470 },
  glam: { 2: 325, 3: 425, 4: 475, 5: 550 },
  enclosed: { 2: 275, 3: 345, 4: 420, 5: 490 },
};

/** The hire length we recommend for most events, highlighted as "Recommended". */
export const POPULAR_HOURS: Hours = 3;

export function getPrice(booth: BoothType, hours: Hours): number {
  return PRICES[booth][hours];
}

/** What every package includes, regardless of booth or length. */
export const ALWAYS_INCLUDED = [
  "Unlimited photos and instant prints",
  "Custom photo strip design",
  // TODO(confirm): DBS checks not in place yet (COMPLIANCE.dbsChecked in config/site.ts). Do not claim until done.
  "Professional attendant for the whole hire",
  "Backdrop and event props",
  "USB digital images",
  "Delivery, setup and pack-down",
];

/** Extras unlocked by longer hires, keyed by the minimum hours needed. */
export const UNLOCKED_AT: { hours: Hours; label: string }[] = [
  { hours: 3, label: "Online gallery" },
  { hours: 4, label: "Traditional guest book" },
  // Extra prints: on top of the unlimited prints every session gets, guests
  // can ask for more copies of a strip they already printed (decisions.md).
  { hours: 4, label: "Extra prints" },
  { hours: 4, label: "Male or female attendant available" },
];

export function getIncluded(hours: Hours): string[] {
  return [
    ...ALWAYS_INCLUDED,
    ...UNLOCKED_AT.filter((x) => hours >= x.hours).map((x) => x.label),
  ];
}

/** "£250". Prices are whole pounds. */
export function formatGBP(amount: number): string {
  return `£${amount}`;
}

/** The lowest price for a booth (its 2-hour package). */
export function fromPrice(booth: BoothType): number {
  return PRICES[booth][HOURS[0]];
}

/** Shown under package prices. No VAT wording: the business is not VAT registered. */
export const NO_HIDDEN_FEES =
  "No hidden fees: the attendant, unlimited prints and travel within 25 miles of Swansea are included.";

export interface PackageDetail {
  booth: BoothType;
  hours: Hours;
  price: number;
  popular: boolean;
  desc: string;
  items: string[];
}

/**
 * What each package card on /packages and the homepage says. Prices come
 * from PRICES above, never from this copy. The 5-hour packages list every
 * inclusion item by item rather than saying "all-inclusive".
 */
const PACKAGE_COPY: Record<BoothType, Record<Hours, { desc: string; items: string[] }>> = {
  open: {
    2: {
      desc: "Unlimited photos, instant prints, event props, photostrip design, USB digital images, a booth attendant, a standard backdrop, and a custom start screen.",
      items: ["Unlimited photos and instant prints", "Event props and photostrip design", "USB digital images and attendant", "Standard backdrop and custom start screen"],
    },
    3: {
      desc: "Everything in the 2-hour package, plus an online gallery.",
      items: ["3 hours of booth hire", "All 2-hour inclusions", "Online gallery"],
    },
    4: {
      desc: "Everything in the 3-hour package, plus a traditional guest book, extra prints and a male or female attendant available.",
      items: ["4 hours of booth hire", "All 3-hour inclusions", "Traditional guest book", "Extra prints", "Male or female attendant available"],
    },
    5: {
      desc: "Our longest hire, for events that want the booth running deep into the party.",
      items: ["5 hours of booth hire", "Unlimited photos and instant prints", "Event props and photostrip design", "Standard backdrop and custom start screen", "USB digital images and online gallery", "Traditional guest book", "Extra prints", "Attendant for the whole hire (male or female available)"],
    },
  },
  glam: {
    2: {
      desc: "Unlimited photos, postcard prints, event props, photostrip design, USB, an attendant, and a white backdrop.",
      items: ["Unlimited photos and postcard prints", "Event props and photostrip design", "USB and attendant", "White backdrop"],
    },
    3: {
      desc: "Everything in the 2-hour package, plus an online gallery.",
      items: ["3 hours of booth hire", "All 2-hour inclusions", "Online gallery"],
    },
    4: {
      desc: "Everything in the 3-hour package, plus a guest book, extra prints and a male or female attendant available.",
      items: ["4 hours of booth hire", "All 3-hour inclusions", "Guest book", "Extra prints", "Male or female attendant available"],
    },
    5: {
      desc: "Our longest Glam hire, for premium events that want extra booth time.",
      items: ["5 hours of booth hire", "Unlimited photos and postcard prints", "Event props and photostrip design", "White backdrop", "USB digital images and online gallery", "Guest book", "Extra prints", "Attendant for the whole hire (male or female available)"],
    },
  },
  enclosed: {
    2: {
      desc: "Unlimited photos, instant prints, props, an attendant, and a backdrop for a classic private-booth feel.",
      items: ["Unlimited photos and instant prints", "Props included", "Attendant included", "Backdrop and USB digital images included"],
    },
    3: {
      desc: "Everything in the 2-hour package, plus an online gallery.",
      items: ["3 hours of booth hire", "All 2-hour inclusions", "Online gallery"],
    },
    4: {
      desc: "Everything in the 3-hour package, plus a guest book, extra prints and a male or female attendant available.",
      items: ["4 hours of booth hire", "All 3-hour inclusions", "Guest book", "Extra prints", "Male or female attendant available"],
    },
    5: {
      desc: "Our longest Enclosed hire, for guests who want the classic booth running all evening.",
      items: ["5 hours of booth hire", "Unlimited photos and instant prints", "Props and backdrop", "USB digital images and online gallery", "Guest book", "Extra prints", "Attendant for the whole hire (male or female available)"],
    },
  },
};

export const BOOTH_ORDER: BoothType[] = ["open", "glam", "enclosed"];

/** Every package, ordered by booth then hours, with prices from PRICES. */
export const PACKAGE_LIST: PackageDetail[] = BOOTH_ORDER.flatMap((booth) =>
  HOURS.map((hours) => ({
    booth,
    hours,
    price: PRICES[booth][hours],
    popular: hours === POPULAR_HOURS,
    ...PACKAGE_COPY[booth][hours],
  })),
);

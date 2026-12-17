/**
 * JSON-LD builders. Every node is built from the same data the page shows
 * (config/site.ts, lib/pricing.ts, each page's faqs.ts), so the structured
 * data cannot drift from the visible content.
 *
 * Never add aggregateRating or review: there are no UK reviews yet.
 */
import {
  AREAS_SERVED,
  BUSINESS_NAME,
  CALLS_ENABLED,
  EMAIL,
  ENQUIRY_HOURS,
  INSTAGRAM_URL,
  PHONE_CALL,
  SITE_URL,
} from "@/config/site";
import { BOOTH_LABELS, BOOTH_ORDER, HOURS, PRICES, type BoothType } from "@/lib/pricing";

export interface Faq {
  q: string;
  a: string;
}

const CONTEXT = "https://schema.org";

/** The LocalBusiness node is on every page (root layout); others point to it by @id. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

const BUSINESS_REF = { "@type": "LocalBusiness", "@id": BUSINESS_ID, name: BUSINESS_NAME } as const;

const allPrices = BOOTH_ORDER.flatMap((b) => HOURS.map((h) => PRICES[b][h]));
export const PRICE_RANGE = `£${Math.min(...allPrices)} to £${Math.max(...allPrices)}`;

export function localBusinessSchema() {
  return {
    "@context": CONTEXT,
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    alternateName: "Photo Booth Hire Swansea",
    description:
      "Photo booth hire in Swansea and South Wales for weddings, proms, graduations, parties and corporate events. Attendant and unlimited prints included.",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon_io/android-chrome-512x512.png`,
    image: `${SITE_URL}/og-image.png`,
    email: EMAIL,
    ...(CALLS_ENABLED ? { telephone: PHONE_CALL.e164 } : {}),
    // No street address: we travel to the venue and don't publish a home address.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Swansea",
      addressRegion: "Wales",
      addressCountry: "GB",
    },
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Place", name })),
    priceRange: PRICE_RANGE,
    currenciesAccepted: "GBP",
    // Enquiry hours: we travel to events, so these are when we answer.
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...ENQUIRY_HOURS.days],
      opens: ENQUIRY_HOURS.opens,
      closes: ENQUIRY_HOURS.closes,
    },
    sameAs: [INSTAGRAM_URL],
  };
}

/** One Offer per booth and hire length, straight from PRICES. */
export function offersFor(booths: BoothType[] = BOOTH_ORDER) {
  return booths.flatMap((booth) =>
    HOURS.map((hours) => ({
      "@type": "Offer",
      name: `${BOOTH_LABELS[booth]}, ${hours} hours`,
      price: String(PRICES[booth][hours]),
      priceCurrency: "GBP",
      url: `${SITE_URL}/packages`,
    })),
  );
}

export function serviceSchema(opts: {
  name: string;
  serviceType: string;
  description: string;
  url: string;
  areaServed?: readonly string[];
  booths?: BoothType[];
}) {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.url,
    provider: BUSINESS_REF,
    areaServed: (opts.areaServed ?? AREAS_SERVED).map((name) => ({ "@type": "Place", name })),
    offers: offersFor(opts.booths),
  };
}

/** Build from the same array the page renders, never a copy. */
export function faqPageSchema(faqs: readonly Faq[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Trail of [name, absolute URL], starting at Home. */
export function breadcrumbSchema(trail: [name: string, url: string][]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, item], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item,
    })),
  };
}

/** Home > Events > page, for every /events/* page. */
export function eventBreadcrumb(name: string, url: string) {
  return breadcrumbSchema([
    ["Home", SITE_URL],
    ["Events", `${SITE_URL}/events`],
    [name, url],
  ]);
}

export { BUSINESS_REF };

/** Home > South Wales (the areas hub) > page. */
export function areaBreadcrumb(name: string, url: string) {
  return breadcrumbSchema([
    ["Home", SITE_URL],
    ["South Wales", `${SITE_URL}/photo-booth-hire-south-wales`],
    [name, url],
  ]);
}

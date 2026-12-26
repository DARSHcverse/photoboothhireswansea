/**
 * Site-wide settings: contact details, launch state and business facts.
 *
 * Set PRE_LAUNCH to false in April 2027 when the first UK booking runs.
 * Nothing else needs to change when it flips: every pre-launch line on the
 * site reads this flag and shows its normal wording instead.
 */
export const PRE_LAUNCH = true;

/** First date we take events for while PRE_LAUNCH is true (ISO, for <input min>). */
export const LAUNCH_DATE_ISO = "2027-04-01";

/** The launch month as shown in copy. Change it together with LAUNCH_DATE_ISO. */
export const LAUNCH_MONTH = "April 2027";

export const BUSINESS_NAME = "Photobooth Hire Swansea";

/** The main site's canonical origin (no trailing slash). */
export const SITE_URL = "https://www.photoboothhireswansea.co.uk";

/** Areas we serve, for the LocalBusiness schema. Travel is free within 25 miles of Swansea. */
export const AREAS_SERVED = [
  "Swansea",
  "Gower",
  "Mumbles",
  "Neath",
  "Port Talbot",
  "Llanelli",
  "Carmarthenshire",
  "Bridgend",
  "Cardiff",
] as const;

/** The only correct address. Do not reintroduce photoboothhireinwales@. */
export const EMAIL = "photoboothhireswansea@gmail.com";

/**
 * Phone calls are switched off for now (Darshan, 17 December 2026): no call
 * links, call icon or call number anywhere on the site, in emails or in the
 * schema. WhatsApp and email stay. Set to true to bring them all back.
 */
export const CALLS_ENABLED = false;

/**
 * Two numbers, two jobs. The call number is used for tel: links and the
 * schema `telephone` field. The WhatsApp Business number is used ONLY for
 * WhatsApp links: a number can be registered to one WhatsApp app at a time.
 */
export const PHONE_CALL = {
  label: "Call us",
  e164: "+447544193175",
  display: "07544 193175",
  href: "tel:+447544193175",
} as const;

export const PHONE_WHATSAPP = {
  label: "WhatsApp us",
  e164: "+447351799563",
  display: "07351 799563",
  /** wa.me wants the number with no plus sign. */
  href: "https://wa.me/447351799563",
} as const;

export function whatsappLink(prefill?: string): string {
  return prefill
    ? `${PHONE_WHATSAPP.href}?text=${encodeURIComponent(prefill)}`
    : PHONE_WHATSAPP.href;
}

/**
 * When we answer enquiries (calls and WhatsApp). Feeds the LocalBusiness
 * schema's openingHoursSpecification and the contact page. Change it here only.
 */
export const ENQUIRY_HOURS = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "09:00",
  closes: "20:00",
  label: "Monday to Sunday, 9am to 8pm",
} as const;

/** The reply line shown beside forms. Never promise minutes. Matches ENQUIRY_HOURS. */
export const REPLY_LINE = "Shan will get back to you as soon as possible, 9am to 8pm, every day.";

export const INSTAGRAM_URL = "https://www.instagram.com/photoboothhireswansea/";

/**
 * Upfront deposit in GBP. 0 means no deposit is needed to book, and the site
 * must not mention one. If we ever bring a deposit in, it would be £50.
 */
export const DEPOSIT = 0;

/**
 * Card payments (Stripe) are switched off: we take bank transfers for now
 * (Darshan, 17 December 2026). While false, the booking API never creates a
 * Stripe invoice, /pay shows bank transfer details instead of a card button,
 * and no page mentions card or online payment. The Stripe env vars can stay
 * empty. Set to true (and fill the env vars) to bring card payments back.
 */
export const CARD_PAYMENTS_ENABLED = false;

/** Not VAT registered: never mention VAT anywhere on the site. */
export const VAT_REGISTERED = false;

/**
 * Compliance that is NOT yet in place (to be sorted once Darshan is in the
 * UK). While a flag is false the site must not claim it. When one is done,
 * set it to true and search for TODO(confirm) to upgrade the wording.
 * Keep any mention low-key: one plain line, no badges, bold or headings.
 */
export const COMPLIANCE = {
  dbsChecked: false,
  publicLiabilityInsurance: false,
  patTested: false,
} as const;

/** Shown on the page and used for its FAQPage schema: edit here only. */
import type { Faq } from "@/lib/schema";

/** Darshan's wording (decisions.md 8): shown as a highlighted callout on the page and used in the FAQ. */
export const WOMEN_ONLY_TEXT =
  "We arrive 1 hour before your event to set up. Set-up may include a male team member, who leaves once the booth is ready. A female attendant then runs the booth for the whole event.";

export const FAQS: Faq[] = [
  {
    q: "Can we book before the Eid date is confirmed?",
    a: "Yes. Eid dates depend on the moon sighting, so we hold both likely days for you and confirm the final date as soon as it is announced.",
  },
  {
    q: "Can the strip be in Arabic?",
    a: "Yes. We design the strip with \"Eid Mubarak\" in English and Arabic, or any wording you would like, with your family name and the year.",
  },
  {
    q: "Do you cover mosque and community centre events?",
    a: "Yes. We set up at mosques, community centres, halls, restaurants and homes across Swansea and South Wales. The booth needs about 3 m by 3 m of flat floor near a standard socket.",
  },
  {
    q: "Can we have a women-only space?",
    a: `Yes. ${WOMEN_ONLY_TEXT}`,
  },
];

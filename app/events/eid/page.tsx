import EventLanding from "../../components/EventLanding";
import { FAQS, WOMEN_ONLY_TEXT } from "./faqs";

export default function EidPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Eid",
        title: "EID PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "Eid brings the whole family together. Our photo booth gives every guest, from grandparents to the youngest children, a printed keepsake of the day.",
        image: "/assets/packages.webp",
      }}
      intro={{
        eyebrow: "Eid Celebrations",
        title: "A keepsake for the whole family",
        lead: (
          <>
            We bring the booth, the props and an attendant to Eid al-Fitr and Eid al-Adha parties and community events
            across Swansea (Abertawe) and South Wales.
          </>
        ),
        bullets: [
          "Strips with \"Eid Mubarak\" in English and Arabic",
          "Elegant gold, green or floral designs",
          "Modest, family-friendly props",
          "An online gallery to share with relatives abroad (3 hours and over)",
        ],
        image: { src: "/assets/flowerbackdrop.png", alt: "Floral wall backdrop with pink, white and lilac roses" },
      }}
      included={{
        title: "Every Eid package includes",
        items: [
          "Strips with \"Eid Mubarak\" in English and Arabic",
          "Elegant gold, green or floral strip designs",
          "Unlimited photos and instant prints",
          "Modest, family-friendly props",
          "An attendant for the whole booking",
          "USB of every photo, plus an online gallery from 3 hours",
        ],
      }}
      booth={{
        title: "Which booth suits an Eid party?",
        text: (
          <>
            The Selfie Pod fits big family groups in one photo. The Glam Booth gives elegant black and white portraits
            for a dressier evening, and the Enclosed Booth offers a private spot for guests who prefer not to be
            photographed in front of the room.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "Women-Only Space",
          title: "A women-only space for your celebration",
          highlight: true,
          body: <p>{WOMEN_ONLY_TEXT}</p>,
        },
        {
          eyebrow: "2027 Dates",
          title: "Eid in 2027",
          body: (
            <p>
              Eid al-Fitr is expected around Tuesday 9 March 2027 and Eid al-Adha around Sunday 16 May 2027. Dates
              depend on the moon sighting, so we hold both likely days for you.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "Community Events",
          title: "Mosques, halls and homes",
          body: (
            <p>
              Family parties at home or in a restaurant, and community events at mosques, community centres and halls.
              For a workplace Eid celebration, see our corporate packages.
            </p>
          ),
        },
      ]}
      pricing={{ title: "Eid packages" }}
      faqTitle="Eid photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Planning an Eid celebration?",
        text: "Tell us the likely dates, the venue and roughly how many guests, and we will come back with availability and a quote.",
      }}
      related={["/events/birthdays", "/events/corporate", "/packages"]}
    />
  );
}

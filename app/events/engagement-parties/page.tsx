import Link from "next/link";
import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

const linkStyle = { color: "var(--color-accent)" };

export default function EngagementPartiesPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Engagement Parties",
        title: "ENGAGEMENT PARTY PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "You said yes. Now celebrate with everyone who made it happen. A photo booth gets both families mixing, and you go home with a strip from every guest.",
        image: "/assets/events.webp",
      }}
      intro={{
        eyebrow: "Engagement Parties",
        title: "Get both families mixing",
        lead: (
          <>
            We bring the booth, the props and an attendant to engagement parties across Swansea (Abertawe), Gower,
            Mumbles and South Wales.
          </>
        ),
        bullets: [
          "A custom strip with your names and the date",
          "A guest book of messages with 4 and 5 hour packages",
          "Props, a backdrop and an attendant for the whole party",
          "Every photo on a USB afterwards, plus an online gallery from 3 hours",
        ],
        image: { src: "/assets/glam.png", alt: "Couple holding party letter balloons in a black and white photo booth portrait" },
      }}
      included={{
        title: "Every engagement package includes",
        items: [
          "Custom strip design with your names and the date",
          "Unlimited photos and instant prints",
          "An attendant for the whole booking",
          "Props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Guest book and extra prints (4 and 5 hours)",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits an engagement party?",
        text: (
          <>
            The Glam Booth&rsquo;s black and white portraits make a lovely keepsake of the two of you. For a big, lively
            party, the Selfie Pod fits both families in one shot.
          </>
        ),
        recommended: "Glam Booth or Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "Keepsakes",
          title: "A message from every guest",
          body: (
            <p>
              With 4 and 5 hour packages, guests stick a strip in your guest book and write you a message. It is a
              lovely thing to look back on when the wedding planning gets busy.
            </p>
          ),
        },
        {
          eyebrow: "The Wedding",
          title: "Planning the wedding too?",
          body: (
            <p>
              The engagement party is a good chance to try the booth before the big day. See our{" "}
              <Link href="/events/weddings" style={linkStyle}>wedding photo booths</Link>.
            </p>
          ),
          cta: { href: "/quickquote", label: "Get a Quote" },
        },
      ]}
      pricing={{ title: "Engagement party packages" }}
      faqTitle="Engagement party photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Planning an engagement party?",
        text: "Tell us the date, the venue and roughly how many guests, and we will come back with availability and a quote.",
      }}
      related={["/events/weddings", "/events/21st-birthday", "/packages"]}
    />
  );
}

import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

export default function ChristeningsPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Christenings and Communions",
        title: "CHRISTENING AND COMMUNION PHOTO BOOTH HIRE",
        description:
          "A gentle, family-friendly photo booth for christenings, naming days and First Holy Communion parties, with prints for grandparents, godparents and everyone in between.",
        image: "/assets/flowerbackdrop.png",
      }}
      intro={{
        eyebrow: "Family Celebrations",
        title: "A keepsake for every family",
        lead: (
          <>
            We bring a booth, soft-coloured strips and family-friendly props to christening and communion parties
            across Swansea (Abertawe) and South Wales.
          </>
        ),
        bullets: [
          "Daytime 2 and 3 hour bookings",
          "Strips with the child's name and date in white, silver or pastel",
          "Family-friendly props for every age",
          "Prints for grandparents and godparents to take home",
          "A guest book of wishes with 4 hour packages",
        ],
        image: { src: "/assets/whitebackdrop.png", alt: "Soft white draped photo booth backdrop" },
      }}
      included={{
        title: "Every christening package includes",
        items: [
          "A simple strip design with the child's name and date",
          "Unlimited photos and instant prints",
          "An attendant for the whole booking",
          "Family-friendly props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Guest book of wishes and extra prints (4 and 5 hours)",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a christening?",
        text: (
          <>
            The Selfie Pod fits whole family groups, from great-grandparents to the baby, in one photo. For a quieter
            gathering, the Enclosed Booth gives a private spot that shyer guests enjoy.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "When",
          title: "Communion season is May and June",
          body: (
            <p>
              First Holy Communions cluster in May and June, often on the same weekends across a parish, so book once
              the date is set. Christenings, naming days and baby showers run all year.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "Also For",
          title: "Naming days and baby showers",
          body: (
            <p>
              The same soft designs and props suit naming days and baby showers. Tell us the name, the date and your
              colours, and we design the strip around them.
            </p>
          ),
        },
      ]}
      pricing={{ title: "Christening and communion packages", note: "Two or three hours suits most daytime family parties." }}
      faqTitle="Christening and communion questions"
      faqs={FAQS}
      cta={{
        title: "Planning a christening or communion?",
        text: "Tell us the date, the venue and the child's name, and we will come back with availability and a quote.",
      }}
      related={["/events/birthdays", "/events/engagement-parties", "/packages"]}
    />
  );
}

import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

export default function Year6LeaversPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Year 6 Leavers",
        title: "YEAR 6 LEAVERS' PARTY PHOTO BOOTH HIRE",
        description:
          "Leaving primary school is a big moment for children and parents. A photo booth at the leavers' party gives every child a strip to take home and the school a gallery of the night.",
        image: "/assets/boothimg2.webp",
      }}
      intro={{
        eyebrow: "For Primary Schools",
        title: "Made for primary schools and PTAs",
        lead: (
          <>
            We bring the booth, the props and an attendant to leavers&rsquo; parties, discos and proms at primary
            schools across Swansea (Abertawe) and South Wales.
          </>
        ),
        // TODO(confirm): DBS checks not in place yet (COMPLIANCE.dbsChecked in config/site.ts). Do not add a DBS line until done.
        bullets: [
          "Strips with the school name and \"Leavers 2027\"",
          "Props that suit the age group",
          "An attendant who runs the booth all night",
          "Shorter 2 and 3 hour bookings for after-school events",
          "One invoice to the school or PTA",
        ],
        image: { src: "/assets/boothimg6.webp", alt: "Selfie Pod photo booth with a soft studio light" },
      }}
      included={{
        title: "Every leavers' package includes",
        items: [
          "Custom strip design with the school name and year",
          "Unlimited photos and instant prints, so every child takes one home",
          "Props that suit the age group",
          "An attendant for the whole booking",
          "USB of every photo, plus an online gallery from 3 hours",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a leavers' party?",
        text: (
          <>
            The Selfie Pod. Its open design fits a whole friendship group in one photo, children can see themselves on
            the screen, and the queue moves quickly so everyone gets a turn.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "When",
          title: "Leavers' season is short",
          body: (
            <p>
              Most leavers&rsquo; parties are in the last weeks of the summer term, from late June to mid July. Many
              schools hold theirs in the same few weeks, so book once your date is set.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "Easy For Schools",
          title: "Simple to organise",
          body: (
            <>
              <p>Tell us the date, the hall and the times. We arrive early, set up and test the booth before the children come in.</p>
              <p>When the party ends, we pack down and leave the hall as we found it. The online gallery link is ready to share with parents.</p>
            </>
          ),
        },
      ]}
      pricing={{ title: "Leavers' party packages", note: "Two or three hours suits most after-school parties and discos." }}
      faqTitle="Year 6 leavers' party questions"
      faqs={FAQS}
      cta={{
        title: "Planning a Year 6 leavers' party?",
        text: "Tell us your school, date and hall, and we will come back with availability and a quote for the school or PTA.",
      }}
      related={["/events/proms", "/events/birthdays", "/packages"]}
    />
  );
}

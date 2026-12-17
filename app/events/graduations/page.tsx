import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

export default function GraduationsPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Graduations",
        title: "GRADUATION PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "Years of work, one day to celebrate. Whether it is a family party after the ceremony, a department reception or a graduation ball, a photo booth gives every graduate and guest a printed keepsake.",
        image: "/assets/graduation.webp",
      }}
      availability="Graduation weeks in July are booked first, so send your date once the ceremony is announced"
      intro={{
        eyebrow: "Graduation Parties",
        title: "More than phone snaps",
        lead: (
          <>
            Graduation days are packed with proud families, gowns, mortarboards and friendship groups. A booth turns
            those moments into prints guests take home, and every photo is yours to share afterwards.
          </>
        ),
        bullets: [
          "Great for gowns, caps, families and friendship groups",
          "Strip artwork with the graduate's name, degree and year",
          "A tidy set-up that works indoors at busy venues",
          "An attendant who runs the booth while you celebrate",
        ],
        image: { src: "/assets/gradbackdrop.png", alt: "Graduation backdrop with gold balloons, confetti and mortarboards" },
      }}
      included={{
        title: "Every graduation package includes",
        items: [
          "Strips with the graduate's name, degree and \"Class of 2027\"",
          "Mortarboards, scrolls and signs as props",
          "Unlimited photos and instant prints",
          "An attendant for the whole booking",
          "USB of every photo, plus an online gallery from 3 hours",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a graduation?",
        text: (
          <>
            For a family party, the Selfie Pod fits the whole family and the friendship groups in one shot. For a
            graduation ball or a department reception, the Glam Booth&rsquo;s black and white portraits look smart with
            gowns and formal wear.
          </>
        ),
        recommended: "Selfie Pod, or Glam Booth for balls",
      }}
      sections={[
        {
          eyebrow: "Dates",
          title: "When Swansea graduates",
          body: (
            <p>
              UWTSD&rsquo;s Swansea ceremonies are usually in mid July at the Brangwyn Hall, and Swansea
              University&rsquo;s summer ceremonies are in the last full week of July at the Bay Campus, with winter
              ceremonies in December. Parties follow on the same days, so those weeks are booked first.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "Who Books Us",
          title: "Families, departments and schools",
          body: (
            <>
              <p>Families hosting a party at home, in a restaurant or at a hotel after the ceremony.</p>
              <p>University departments and societies, for receptions and graduation balls.</p>
              <p>Sixth forms and colleges, for leavers&rsquo; celebrations alongside the prom.</p>
            </>
          ),
        },
      ]}
      pricing={{ title: "Graduation packages" }}
      faqTitle="Graduation photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Celebrating a graduation?",
        text: "Tell us the date, the venue and who is graduating, and we will come back with availability and a quote.",
      }}
      related={["/events/proms", "/events/21st-birthday", "/packages"]}
    />
  );
}

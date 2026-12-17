import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

export default function EighteenthBirthdayPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "18th Birthdays",
        title: "18TH BIRTHDAY PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "Turning 18 is a big one, and the photo booth is the part everyone remembers. Friends pile in with props, take home their strips, and the birthday guest gets every photo afterwards.",
        image: "/assets/hero-banner-2.webp",
      }}
      intro={{
        eyebrow: "18th Parties",
        title: "The part everyone remembers",
        lead: (
          <>
            We bring the booth, the props and an attendant to 18th birthday parties across Swansea (Abertawe), Neath,
            Port Talbot, Llanelli, Bridgend and the rest of South Wales.
          </>
        ),
        bullets: [
          "A custom strip with the name, \"18\" and your colours",
          "Props for every friendship group",
          "Unlimited prints, so nobody goes home without one",
          "Every photo on a USB afterwards, plus an online gallery from 3 hours",
        ],
        image: { src: "/assets/boothimg4.webp", alt: "Friends in sombreros and party wigs posing in front of a pink sequin backdrop" },
      }}
      included={{
        title: "Every 18th package includes",
        items: [
          "The booth and an attendant for the whole booking",
          "Unlimited photos and instant prints",
          "A custom strip with the name, \"18\" and your colours",
          "Props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits an 18th?",
        text: (
          <>
            The Selfie Pod. Its open design fits big friendship groups in one shot and the prints come out in seconds,
            so the queue keeps moving. For a smaller, dressier party, the Glam Booth&rsquo;s black and white portraits are
            a lovely alternative.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "Venues",
          title: "Clubs, halls and homes",
          body: (
            <p>
              Rugby and social clubs, community halls, function rooms, restaurants and back gardens. The booth needs
              about 3 m by 3 m of flat floor near a socket; outdoors, it goes under a tent or marquee on stable, level
              ground.
            </p>
          ),
        },
        {
          eyebrow: "For Parents",
          title: "Easy for parents",
          body: (
            <>
              <p>The attendant sets up, stays for the whole booking and packs down, so there is nothing for you to run on the night.</p>
              <p>Our props suit all ages, so grandparents and younger cousins can join in too.</p>
            </>
          ),
          cta: { href: "/quickquote", label: "Get a Quote" },
        },
      ]}
      pricing={{ title: "18th birthday packages" }}
      faqTitle="18th birthday photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Planning an 18th?",
        text: "Tell us the date, the venue and roughly how many guests, and we will come back with availability and a quote.",
      }}
      related={["/events/21st-birthday", "/events/birthdays", "/events/proms"]}
    />
  );
}

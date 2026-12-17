import Link from "next/link";
import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

const linkStyle = { color: "var(--color-accent)" };

export default function ClubNightsPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Club Presentation Nights",
        title: "PHOTO BOOTHS FOR CLUB PRESENTATION NIGHTS",
        description:
          "End the season in style. A photo booth at your rugby, cricket or football club presentation night gives players, families and supporters a strip to remember the year by.",
        image: "/assets/hero-banner-1.webp",
      }}
      intro={{
        eyebrow: "For Clubs",
        title: "Made for the clubhouse",
        lead: (
          <>
            We bring the booth, the props and an attendant to club presentation nights and functions across Swansea
            (Abertawe), Neath, Port Talbot, Llanelli, Bridgend and the valleys.
          </>
        ),
        // TODO(confirm): DBS checks not in place yet (COMPLIANCE.dbsChecked in config/site.ts). Add a DBS line for junior nights only once done.
        bullets: [
          "Strips with the club crest, the season and \"Player of the Year\"",
          "Team and squad photos for the club's social media",
          "One invoice to the club treasurer",
          "Fits in the corner of the clubhouse function room",
        ],
        image: { src: "/assets/enclosed.jpeg", alt: "Enclosed photo booth lit up in blue in a function room" },
      }}
      included={{
        title: "Every club night package includes",
        items: [
          "Custom strip with the club crest and season",
          "Unlimited photos and instant prints",
          "An attendant for the whole booking",
          "Props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a club night?",
        text: (
          <>
            The Selfie Pod. Its open design fits a whole front row in one shot, and the prints come out in seconds, so
            the queue keeps moving between the awards.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "The Season",
          title: "When presentation nights happen",
          body: (
            <p>
              Rugby presentation nights run at the end of the season in April and May, football in May, and cricket in
              September. Many clubs hold theirs on the same few Saturdays, so book once your date is set.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "All Year",
          title: "One booth for every club function",
          body: (
            <p>
              Clubs host members&rsquo; parties all year, and the same booth works for all of them: an{" "}
              <Link href="/events/18th-birthday" style={linkStyle}>18th</Link>, a{" "}
              <Link href="/events/21st-birthday" style={linkStyle}>21st</Link>, a{" "}
              <Link href="/events/weddings" style={linkStyle}>wedding reception</Link> or the Christmas do.
            </p>
          ),
        },
      ]}
      pricing={{ title: "Club night packages" }}
      faqTitle="Club presentation night questions"
      faqs={FAQS}
      cta={{
        title: "Booking your club's presentation night?",
        text: "Tell us the club, the date and the venue, and we will come back with availability and a quote for the treasurer.",
      }}
      related={["/events/18th-birthday", "/events/21st-birthday", "/packages"]}
    />
  );
}

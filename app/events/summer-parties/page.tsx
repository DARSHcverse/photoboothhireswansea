import Link from "next/link";
import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

const linkStyle = { color: "var(--color-accent)" };

export default function SummerPartiesPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "Summer Parties",
        title: "SUMMER PARTY PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "Staff summer parties, family fun days, school fairs and garden parties. A photo booth gives every guest something to do together and a strip to take home.",
        image: "/assets/boothimg2.webp",
      }}
      availability="Summer weekends in Swansea are busy, so send your date as soon as it is set"
      intro={{
        eyebrow: "June to August",
        title: "Made for summer events",
        lead: (
          <>
            We bring the booth, the props and an attendant to summer events across Swansea (Abertawe), Gower and South
            Wales, from June to August.
          </>
        ),
        bullets: [
          "Staff summer parties and family fun days",
          "School summer fairs",
          "Garden and marquee parties",
          "Community events and festivals",
          "Branded strips for companies and organisers",
        ],
        image: { src: "/assets/corporate.webp", alt: "Two friends in a party hat and novelty glasses posing with props" },
      }}
      included={{
        title: "Every summer party package includes",
        items: [
          "Custom strip design with your event name, logo or colours",
          "Unlimited photos and instant prints",
          "An attendant for the whole booking",
          "Props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a summer party?",
        text: (
          <>
            The Selfie Pod. Its open design fits families and big groups in one shot, and the prints come out in
            seconds, so the queue keeps moving on a busy fun day.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      sections={[
        {
          eyebrow: "Outdoors",
          title: "Garden and marquee parties",
          body: (
            <p>
              The booth works outdoors under a tent, gazebo or marquee on stable, level ground, with power nearby. We
              can&rsquo;t set up in the open air or on sand, so tell us your set-up when you enquire and we will check
              it works.
            </p>
          ),
        },
        {
          eyebrow: "Busy Summer",
          title: "Swansea's summer books early",
          body: (
            <p>
              Swansea&rsquo;s summer calendar is full, from Swansea Pride in May to the Wales Airshow on 24 and 25 July
              2027, so summer weekends book early. Send us your date as soon as it is set.
            </p>
          ),
          cta: { href: "/quickquote", label: "Check Your Date" },
        },
        {
          eyebrow: "For Businesses",
          title: "Branded strips for companies",
          body: (
            <p>
              For a staff party or a company fun day, every strip can carry your logo and event name. See our{" "}
              <Link href="/events/corporate" style={linkStyle}>corporate photo booths</Link> and{" "}
              <Link href="/events/brand-activations" style={linkStyle}>brand activations</Link>.
            </p>
          ),
        },
      ]}
      pricing={{ title: "Summer party packages" }}
      faqTitle="Summer party photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Planning a summer party?",
        text: "Tell us the date, the venue and whether you will be indoors or under a marquee, and we will come back with availability and a quote.",
      }}
      related={["/events/corporate", "/events/brand-activations", "/packages"]}
    />
  );
}

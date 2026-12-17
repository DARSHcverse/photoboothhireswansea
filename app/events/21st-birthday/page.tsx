import Link from "next/link";
import EventLanding from "../../components/EventLanding";
import { FAQS } from "./faqs";

const linkStyle = { color: "var(--color-accent)" };

export default function TwentyFirstBirthdayPage() {
  return (
    <EventLanding
      hero={{
        eyebrow: "21st Birthdays",
        title: "21ST BIRTHDAY PHOTO BOOTH HIRE IN SWANSEA",
        description:
          "A 21st only happens once. A photo booth gets every guest involved, from school friends to grandparents, and everyone leaves with a strip.",
        image: "/assets/boothimg7.webp",
      }}
      intro={{
        eyebrow: "21st Parties",
        title: "Everyone leaves with a strip",
        lead: (
          <>
            We bring the booth, the props and an attendant to 21st birthday parties across Swansea (Abertawe) and South
            Wales, at clubs, hotels, restaurants and halls.
          </>
        ),
        bullets: [
          "A custom strip with the name, \"21\" and your colours",
          "Props for every age, from school friends to grandparents",
          "Unlimited prints throughout the party",
          "Every photo on a USB afterwards, plus an online gallery from 3 hours",
        ],
        image: { src: "/assets/photobooth.webp", alt: "Three friends in party dresses posing with a picture-frame prop" },
      }}
      included={{
        title: "Every 21st package includes",
        items: [
          "The booth and an attendant for the whole booking",
          "Unlimited photos and instant prints",
          "A custom strip with the name, \"21\" and your colours",
          "Props and a backdrop",
          "USB of every photo, plus an online gallery from 3 hours",
          "Guest book and extra prints (4 and 5 hours)",
          "Strip wording in English, Welsh or both",
        ],
      }}
      booth={{
        title: "Which booth suits a 21st?",
        text: (
          <>
            For a big, lively party, the Selfie Pod fits large groups in one shot. For a dressier evening, the Glam
            Booth&rsquo;s black and white portraits look stunning. In a smaller room, the Enclosed Booth gets even the
            shyest guests involved.
          </>
        ),
        recommended: "Selfie Pod or Glam Booth",
      }}
      sections={[
        {
          eyebrow: "Make It Yours",
          title: "Make it yours",
          body: (
            <>
              <p>We design the strip to match your theme and colours, with the name and &ldquo;21&rdquo;.</p>
              <p>
                Choose a backdrop from our <Link href="/backdrop" style={linkStyle}>backdrop range</Link>, and the
                booth that suits the room. <Link href="/photobooths" style={linkStyle}>Compare the booths</Link>.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Other Milestones",
          title: "30ths to 60ths too",
          body: (
            <p>
              The same booth works for every milestone, from 18ths to 60ths. See all our{" "}
              <Link href="/events/birthdays" style={linkStyle}>birthday party photo booths</Link>.
            </p>
          ),
        },
      ]}
      pricing={{
        title: "21st birthday packages",
        note: "Four hours includes a guest book: a keepsake to read with the speeches.",
      }}
      faqTitle="21st birthday photo booth questions"
      faqs={FAQS}
      cta={{
        title: "Planning a 21st?",
        text: "Tell us the date, the venue and roughly how many guests, and we will come back with availability and a quote.",
      }}
      related={["/events/18th-birthday", "/events/engagement-parties", "/packages"]}
    />
  );
}

import LocationLanding from "../components/LocationLanding";
import { FAQS } from "./faqs";

export default function NeathPortTalbotPage() {
  return (
    <LocationLanding
      hero={{
        eyebrow: "Neath and Port Talbot",
        title: "PHOTO BOOTH HIRE IN NEATH AND PORT TALBOT",
        description:
          "Weddings, 18ths, proms and club functions across Neath, Port Talbot and the valleys, with an attendant, unlimited prints and free travel from Swansea.",
        image: "/assets/hero-banner-1.webp",
      }}
      intro={{
        eyebrow: "Neath Port Talbot",
        title: "Clubs, halls and celebrations",
        body: (
          <>
            <p>
              Neath Port Talbot (Castell-nedd Port Talbot) is just along the coast from our Swansea base. From
              Aberavon to the top of the Neath valley, the area&rsquo;s rugby and social clubs, hotels and community
              halls host many of its birthdays, weddings and presentation nights.
            </p>
            <p>
              We bring the booth, the props and an attendant, and the booth fits neatly in the corner of a function
              room. Every guest takes home a strip.
            </p>
          </>
        ),
        image: { src: "/assets/boothimg4.webp", alt: "Friends in sombreros and party wigs posing in front of a pink sequin backdrop" },
      }}
      towns={{
        title: "Towns we cover",
        list: ["Neath (Castell-nedd)", "Port Talbot", "Briton Ferry", "Skewen", "Bryncoch", "Aberavon", "Baglan", "Margam", "Pontardawe", "Glynneath", "Seven Sisters", "Resolven"],
      }}
      venues={{
        title: "Venues in the area",
        body: (
          <p>
            Rugby and social clubs, hotels, community and welfare halls, and the venues around Margam. The booth needs
            about 3 m by 3 m of flat floor near a socket.
          </p>
        ),
      }}
      travel={{
        title: "Free travel across the county",
        body: (
          <p>
            Every town on this page is within 25 miles of Swansea, so travel is free, from Briton Ferry and Aberavon
            to Glynneath and Seven Sisters.
          </p>
        ),
      }}
      booth={{
        title: "Which booth suits a club or hall?",
        text: (
          <>
            The Selfie Pod. Its open design fits a whole team or family in one shot, and the prints come out in
            seconds, so the queue keeps moving.
          </>
        ),
        recommended: "Selfie Pod",
      }}
      popular={{ title: "Popular in Neath and Port Talbot", hrefs: ["/events/18th-birthday", "/events/rugby-club-presentation-nights", "/events/weddings"] }}
      pricingTitle="Neath and Port Talbot packages"
      faqTitle="Neath and Port Talbot questions"
      faqs={FAQS}
      cta={{
        title: "Planning an event in Neath or Port Talbot?",
        text: "Tell us your date and venue, and we will come back with availability and a quote. Travel across the county is free.",
      }}
      related={["/", "/events/rugby-club-presentation-nights", "/photo-booth-hire-south-wales", "/packages"]}
    />
  );
}

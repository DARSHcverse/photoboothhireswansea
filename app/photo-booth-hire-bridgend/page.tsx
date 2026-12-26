import LocationLanding from "../components/LocationLanding";
import { FAQS } from "./faqs";

export default function BridgendPage() {
  return (
    <LocationLanding
      hero={{
        eyebrow: "Bridgend",
        title: "PHOTO BOOTH HIRE IN BRIDGEND",
        description:
          "Weddings, 18ths, proms and club functions in Bridgend, Porthcawl, Maesteg and the valleys, with an attendant and unlimited prints.",
        image: "/assets/boothimg7.webp",
      }}
      intro={{
        eyebrow: "Bridgend County",
        title: "From Porthcawl to the valleys",
        body: (
          <>
            <p>
              Bridgend (Pen-y-bont ar Ogwr) is just over 20 miles east of Swansea along the M4. The county runs from
              the seaside hotels of Porthcawl to the clubs and halls of Maesteg and the Garw and Ogmore valleys.
            </p>
            <p>
              We bring the booth, the props and an attendant, set up before your guests arrive and pack down at the
              end. Every guest takes home a strip.
            </p>
          </>
        ),
        image: { src: "/assets/enclosed.jpeg", alt: "Enclosed photo booth lit up in blue in a function room" },
      }}
      towns={{
        title: "Towns we cover",
        list: ["Bridgend (Pen-y-bont ar Ogwr)", "Porthcawl", "Maesteg", "Pyle", "Kenfig Hill", "Pencoed", "Garw Valley", "Ogmore Valley"],
        note: "Travel may apply to Pencoed and the Garw and Ogmore valleys; the rest are free.",
      }}
      venues={{
        title: "Venues in the area",
        body: (
          <p>
            Seaside and country hotels, golf clubs, rugby and social clubs, and community halls. The booth needs about
            3 m by 3 m of flat floor near a socket.
          </p>
        ),
      }}
      travel={{
        title: "Travel to Bridgend",
        body: (
          <p>
            Bridgend town, Porthcawl, Maesteg, Pyle and Kenfig Hill are within 25 miles of Swansea, so travel is free.
            Pencoed and the Garw and Ogmore valleys are about 25 miles away, so travel may apply. We confirm it in your
            quote, before you book.
          </p>
        ),
      }}
      booth={{
        title: "Which booth suits a Bridgend event?",
        text: (
          <>
            For a wedding at a seaside or country hotel, the Glam Booth&rsquo;s black and white portraits look stunning.
            For a club function or an 18th, the Selfie Pod fits big groups and keeps the queue moving.
          </>
        ),
        recommended: "Glam Booth for weddings, Selfie Pod for parties",
      }}
      popular={{ title: "Popular in Bridgend", hrefs: ["/events/weddings", "/events/birthdays", "/events/rugby-club-presentation-nights"] }}
      pricingTitle="Bridgend packages"
      faqTitle="Bridgend questions"
      faqs={FAQS}
      cta={{
        title: "Planning an event in Bridgend?",
        text: "Tell us your date and venue, and we will come back with availability and a quote, with any travel included.",
      }}
      related={["/", "/events/weddings", "/photo-booth-hire-south-wales", "/packages"]}
    />
  );
}

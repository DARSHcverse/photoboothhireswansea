import LocationLanding from "../components/LocationLanding";
import { FAQS } from "./faqs";

export default function GowerPage() {
  return (
    <LocationLanding
      hero={{
        eyebrow: "Gower and Mumbles",
        title: "PHOTO BOOTH HIRE IN GOWER AND MUMBLES",
        description:
          "Weddings, parties and celebrations on the Gower peninsula and in Mumbles, with an attendant, unlimited prints and free travel from Swansea.",
        image: "/assets/wedding.webp",
      }}
      intro={{
        eyebrow: "Gower and Mumbles",
        title: "Celebrations on the peninsula",
        body: (
          <>
            <p>
              Gower (Gŵyr) was the UK&rsquo;s first Area of Outstanding Natural Beauty, and its hotels, barns and
              clifftop venues host some of the loveliest weddings in South Wales. Mumbles (Y Mwmbwls), at the start of
              the peninsula, is just as popular for parties and celebrations.
            </p>
            <p>
              We bring the booth, the props and an attendant, set up before your guests arrive and pack down when
              the night is over. Every guest takes home a strip, and you get every photo afterwards.
            </p>
          </>
        ),
        image: { src: "/assets/flowerbackdrop.png", alt: "Floral wall backdrop with pink, white and lilac roses" },
      }}
      towns={{
        title: "Where we go on Gower",
        list: ["Mumbles", "Langland", "Caswell", "Bishopston", "Pennard", "Oxwich", "Port Eynon", "Reynoldston", "Rhossili", "Llanrhidian", "Three Crosses"],
      }}
      venues={{
        title: "Gower venues",
        body: (
          <p>
            Country house hotels, beach and clifftop venues, barns and marquees, and golf clubs. The booth goes
            indoors, or in a marquee on stable, level ground; never on sand.
          </p>
        ),
      }}
      travel={{
        title: "Free travel on Gower",
        body: (
          <p>
            All of Gower and Mumbles is within 25 miles of Swansea, so there is no travel charge, even at the far end
            of the peninsula in Rhossili.
          </p>
        ),
      }}
      booth={{
        title: "Which booth suits a Gower celebration?",
        text: (
          <>
            For a wedding, the Glam Booth&rsquo;s black and white portraits suit a country house or clifftop setting.
            For a big party, the Selfie Pod fits the whole group in one shot.
          </>
        ),
        recommended: "Glam Booth for weddings, Selfie Pod for parties",
      }}
      popular={{ title: "Popular on Gower", hrefs: ["/events/weddings", "/events/engagement-parties", "/events/summer-parties"] }}
      pricingTitle="Gower and Mumbles packages"
      faqTitle="Gower and Mumbles questions"
      faqs={FAQS}
      cta={{
        title: "Celebrating on Gower?",
        text: "Tell us your date and venue, and we will come back with availability and a quote. Travel on Gower is free.",
      }}
      related={["/", "/events/weddings", "/photo-booth-hire-south-wales", "/packages"]}
    />
  );
}

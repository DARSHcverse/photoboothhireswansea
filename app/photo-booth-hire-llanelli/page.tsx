import LocationLanding from "../components/LocationLanding";
import { FAQS } from "./faqs";

export default function LlanelliPage() {
  return (
    <LocationLanding
      hero={{
        eyebrow: "Llanelli and Carmarthenshire",
        title: "PHOTO BOOTH HIRE IN LLANELLI AND CARMARTHENSHIRE",
        description:
          "Weddings, birthdays and club nights in Llanelli, Burry Port, Ammanford and across Carmarthenshire, with an attendant and unlimited prints.",
        image: "/assets/boothimg5.webp",
      }}
      intro={{
        eyebrow: "Llanelli and Carmarthenshire",
        title: "Just over the Loughor",
        body: (
          <>
            <p>
              Llanelli is a short drive west of Swansea, and Carmarthenshire (Sir Gâr) stretches from the Burry Port
              coast up to Ammanford and Carmarthen (Caerfyrddin). Rugby is at the heart of the town, and its clubs and
              stadium function suites host many of its biggest parties.
            </p>
            <p>
              We bring the booth, the props and an attendant, and every guest takes home a strip. Most of the area is
              inside our free travel zone.
            </p>
          </>
        ),
        image: { src: "/assets/photobooth.webp", alt: "Three friends in party dresses posing with a picture-frame prop" },
      }}
      towns={{
        title: "Towns we cover",
        list: ["Llanelli", "Burry Port", "Pembrey", "Kidwelly", "Llangennech", "Pontarddulais", "Ammanford", "Carmarthen (Caerfyrddin)"],
        note: "Travel may apply to Kidwelly and Carmarthen; every other town here is free.",
      }}
      venues={{
        title: "Venues in the area",
        body: (
          <p>
            Rugby clubs and stadium function suites such as Parc y Scarlets, hotels, social clubs, community halls and
            country venues. The booth needs about 3 m by 3 m of flat floor near a socket.
          </p>
        ),
      }}
      travel={{
        title: "Free to Llanelli and Ammanford",
        body: (
          <p>
            Llanelli, Burry Port, Pembrey, Llangennech, Pontarddulais and Ammanford are all within 25 miles of Swansea,
            so travel is free. Kidwelly is about 25 miles away, so travel may apply; Carmarthen and venues further west
            are beyond that. Either way, we quote any travel before you book.
          </p>
        ),
      }}
      booth={{
        title: "Which booth suits a Llanelli party?",
        text: (
          <>
            For a busy club or stadium suite, the Selfie Pod fits big groups in one shot. For a wedding or a dressier
            evening, the Glam Booth&rsquo;s black and white portraits look stunning.
          </>
        ),
        recommended: "Selfie Pod or Glam Booth",
      }}
      popular={{ title: "Popular in Llanelli and Carmarthenshire", hrefs: ["/events/birthdays", "/events/weddings", "/events/eid"] }}
      pricingTitle="Llanelli and Carmarthenshire packages"
      faqTitle="Llanelli and Carmarthenshire questions"
      faqs={FAQS}
      cta={{
        title: "Planning an event in Llanelli?",
        text: "Tell us your date and venue, and we will come back with availability and a quote, with any travel included.",
      }}
      related={["/", "/events/birthdays", "/photo-booth-hire-south-wales", "/packages"]}
    />
  );
}

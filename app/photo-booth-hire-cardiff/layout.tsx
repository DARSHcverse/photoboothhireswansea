import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";

const SITE_URL = "https://www.photoboothhireswansea.co.uk";
const CARDIFF_DOMAIN = "https://www.photoboothhirecardiff.co.uk";

/**
 * This page is served at the Cardiff domain root as well as at
 * /photo-booth-hire-cardiff on the main site. The Cardiff domain is the
 * canonical home so it can rank for Cardiff searches in its own right.
 */
const PAGE_URL = CARDIFF_DOMAIN;

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Hire Cardiff & the Vale | From £250" },
  description:
    "Photo booth hire in Cardiff, Penarth and the Vale. Selfie Pod, Glam and Enclosed booths, attendant included. From £250, travel quoted upfront.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    // The Cardiff domain home: its own site name, matching its canonical domain.
    siteName: "Photo Booth Hire Cardiff",
    title: "Photo Booth Hire Cardiff & the Vale | From £250",
    description:
      "Photo booth hire in Cardiff, Penarth and the Vale. Selfie Pod, Glam and Enclosed booths, attendant included. From £250, travel quoted upfront.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Photo Booth Hire Cardiff — PBH" }],
  },
};

/**
 * Cardiff-specific structured data. The root layout's LocalBusiness is the
 * Swansea business; this Service tells Google the same business serves
 * Cardiff, and `areaServed` mirrors the areas the page itself names.
 */
const cardiffServiceNode = serviceSchema({
  name: "Photo Booth Hire Cardiff",
  serviceType: "Photo Booth Hire",
  description:
    "Photo booth hire in Cardiff and the surrounding South Wales area for weddings, corporate events, proms and parties.",
  url: PAGE_URL,
  areaServed: ["Cardiff", "Cardiff Bay", "Penarth", "Barry", "Caerphilly", "Pontypridd", "Vale of Glamorgan"],
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Photo Booth Hire Cardiff",
      item: PAGE_URL,
    },
  ],
};

export default function CardiffLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[cardiffServiceNode, faqPageSchema(FAQS), breadcrumbSchema]} />
      {children}
    </>
  );
}

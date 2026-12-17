import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const SITE_URL = "https://www.photoboothhireswansea.co.uk";
const PAGE_URL = `${SITE_URL}/events/corporate`;

export const metadata: Metadata = {
  title: { absolute: "Corporate Event Photo Booth Hire Swansea & South Wales" },
  description:
    "Branded photo booths for staff summer parties, awards nights and corporate events in Swansea and South Wales. Attendant and one clear invoice. From £250.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Corporate Event Photo Booth Hire Swansea & South Wales",
    description:
      "Branded photo booths for staff summer parties, awards nights and corporate events in Swansea and South Wales. Attendant and one clear invoice. From £250.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Corporate photo booth hire Swansea Cardiff" }],
  },
};


const serviceNode = serviceSchema({
  name: "Corporate Photo Booth Hire Swansea",
  serviceType: "Corporate Photo Booth Hire",
  description: "Corporate photo booth hire in Swansea and South Wales with branded prints, invoicing and a professional attendant.",
  url: PAGE_URL,
});

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Corporate Photo Booth Hire", PAGE_URL)]} />
      {children}
    </>
  );
}


import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/events/weddings";

export const metadata: Metadata = {
  title: { absolute: "Wedding Photo Booth Hire Swansea & Gower | From £250" },
  description:
    "Wedding photo booths for Swansea, Gower and South Wales venues. Attendant, unlimited prints, custom strips and a guest book with 4 and 5 hour packages.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Wedding Photo Booth Hire Swansea & Gower | From £250",
    description:
      "Wedding photo booths for Swansea, Gower and South Wales venues. Attendant, unlimited prints, custom strips and a guest book with 4 and 5 hour packages.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Wedding photo booth hire Swansea South Wales" }],
  },
};

const serviceNode = serviceSchema({
  name: "Wedding Photo Booth Hire Swansea",
  serviceType: "Wedding Photo Booth Hire",
  description: "Wedding photo booth hire for Swansea, Gower and South Wales venues, with an attendant and unlimited prints.",
  url: PAGE_URL,
});

export default function WeddingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Wedding Photo Booth Hire", PAGE_URL)]} />
      {children}
    </>
  );
}

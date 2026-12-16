import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/events/christmas-parties";

export const metadata: Metadata = {
  title: { absolute: "Christmas Party Photo Booth Hire Swansea & Cardiff" },
  description:
    "Christmas party photo booth hire across Swansea and Cardiff. Festive backdrops, props, branded prints and attendant. Book Christmas 2027 dates early.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Christmas Party Photo Booth Hire Swansea & Cardiff",
    description:
      "Christmas party photo booth hire across Swansea and Cardiff. Festive backdrops, props, branded prints and attendant. Book Christmas 2027 dates early.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Christmas party photo booth hire Swansea" }],
  },
};


const serviceNode = serviceSchema({
  name: "Christmas Party Photo Booth Hire Swansea",
  serviceType: "Christmas Party Photo Booth Hire",
  description: "Christmas party photo booth hire in Swansea and South Wales for corporate and private festive events.",
  url: PAGE_URL,
});

export default function ChristmasLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Christmas Party Photo Booth Hire", PAGE_URL)]} />
      {children}
    </>
  );
}


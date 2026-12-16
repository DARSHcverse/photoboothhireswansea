import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/events/brand-activations";

export const metadata: Metadata = {
  title: { absolute: "Brand Activation Photo Booth Hire | South Wales" },
  description:
    "Branded photo booth activations for launches and pop-ups in South Wales. Custom overlays, start screens and print templates, with a pro attendant.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Brand Activation Photo Booth Hire | South Wales",
    description:
      "Branded photo booth activations for launches and pop-ups in South Wales. Custom overlays, start screens and print templates, with a pro attendant.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Brand activation photo booth Swansea" }],
  },
};


const serviceNode = serviceSchema({
  name: "Brand Activation Photo Booth Hire Swansea",
  serviceType: "Brand Activation Photo Booth Hire",
  description: "Brand activation photo booth hire in Swansea and South Wales with fully branded prints and start screens.",
  url: PAGE_URL,
});

export default function BrandActivationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Brand Activation Photo Booth", PAGE_URL)]} />
      {children}
    </>
  );
}


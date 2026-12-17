import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const SITE_URL = "https://www.photoboothhireswansea.co.uk";
const PAGE_URL = `${SITE_URL}/events/proms`;

export const metadata: Metadata = {
  title: { absolute: "Prom Photo Booth Hire Swansea | Year 11 & Sixth Form" },
  description:
    "Photo booths for Year 11 proms and sixth-form leavers' balls in Swansea and South Wales. School-branded strips, unlimited prints and an online gallery.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Prom Photo Booth Hire Swansea | Year 11 & Sixth Form",
    description:
      "Photo booths for Year 11 proms and sixth-form leavers' balls in Swansea and South Wales. School-branded strips, unlimited prints and an online gallery.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Prom photo booth hire Swansea Wales" }],
  },
};


const serviceNode = serviceSchema({
  name: "Prom Photo Booth Hire Swansea",
  serviceType: "Prom Photo Booth Hire",
  description: "Photo booth hire for Year 11 proms and sixth-form leavers' balls in Swansea and South Wales.",
  url: PAGE_URL,
});

export default function PromsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Prom Photo Booth Hire", PAGE_URL)]} />
      {children}
    </>
  );
}


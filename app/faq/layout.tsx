import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import { FAQS } from "./faqs";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/faq";

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Hire FAQs | Swansea & South Wales" },
  description:
    "Answers on photo booth hire in Swansea: what's included, space needed, travel, payment and timings. Still unsure? Get a free quote.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Photo Booth Hire Swansea",
    title: "Photo Booth Hire FAQs | Swansea & South Wales",
    description: "Answers on photo booth hire in Swansea: what's included, space needed, travel, payment and timings. Still unsure? Get a free quote.",
    url: PAGE_URL,
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={faqPageSchema(FAQS)} />
      {children}
    </>
  );
}

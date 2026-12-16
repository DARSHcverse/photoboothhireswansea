import type { Metadata } from "next";
import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { FAQS } from "./faqs";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/events/birthdays";

export const metadata: Metadata = {
  title: { absolute: "Birthday Party Photo Booth Hire Swansea" },
  description:
    "Photo booth hire for 18th, 21st, 30th, 40th and 50th birthdays in Swansea and South Wales. Props, instant prints and attendant included. From £250.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Birthday Party Photo Booth Hire Swansea",
    description:
      "Photo booth hire for 18th, 21st, 30th, 40th and 50th birthdays in Swansea and South Wales. Props, instant prints and attendant included. From £250.",
    url: PAGE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Birthday party photo booth hire Swansea" }],
  },
};


const serviceNode = serviceSchema({
  name: "Birthday Party Photo Booth Hire Swansea",
  serviceType: "Birthday Party Photo Booth Hire",
  description: "Birthday party photo booth hire in Swansea and South Wales with unlimited prints, props and an attendant.",
  url: PAGE_URL,
});

export default function BirthdaysLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Birthday Party Photo Booth Hire", PAGE_URL)]} />
      {children}
    </>
  );
}


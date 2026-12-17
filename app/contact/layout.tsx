import type { Metadata } from "next";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/contact";

export const metadata: Metadata = {
  title: { absolute: "Contact Photobooth Hire Swansea | WhatsApp or Email" },
  description:
    "WhatsApp or email Photobooth Hire Swansea about your wedding, prom, party or corporate event. Fast replies on availability and pricing.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Contact Photobooth Hire Swansea | WhatsApp or Email",
    description: "WhatsApp or email Photobooth Hire Swansea about your wedding, prom, party or corporate event. Fast replies on availability and pricing.",
    url: PAGE_URL,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

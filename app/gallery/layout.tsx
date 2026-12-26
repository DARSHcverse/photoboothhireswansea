import type { Metadata } from "next";
import { BUSINESS_NAME } from "@/config/site";

const DESCRIPTION =
  "Prints and setups from real events by our sister business, The Shan Booth, in Melbourne.";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/gallery";

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Gallery | Photobooth Hire Swansea" },
  description:
    DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Photo Booth Gallery | Photobooth Hire Swansea",
    description: DESCRIPTION,
    url: PAGE_URL,
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}

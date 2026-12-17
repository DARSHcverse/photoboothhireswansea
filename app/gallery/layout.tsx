import type { Metadata } from "next";
import { PRE_LAUNCH, BUSINESS_NAME } from "@/config/site";

const DESCRIPTION = PRE_LAUNCH
  ? "Example photo booth prints and setups. Current photos are from our sister business, The Shan Booth, Australia."
  : "Example photo booth prints and setups from our sister business, The Shan Booth, Australia.";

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

import type { Metadata } from "next";
import { PRE_LAUNCH, BUSINESS_NAME } from "@/config/site";

const DESCRIPTION = PRE_LAUNCH
  ? "Example photo booth prints and setups. Current photos are from our sister business, The Shan Booth, Australia. UK event photos added from March 2027."
  : "Example photo booth prints and setups from our sister business, The Shan Booth, Australia. UK event photos are added after each Swansea booking.";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/gallery";

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Gallery | Example Event Photos | PBH" },
  description:
    DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Photo Booth Gallery | Example Event Photos | PBH",
    description: DESCRIPTION,
    url: PAGE_URL,
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}

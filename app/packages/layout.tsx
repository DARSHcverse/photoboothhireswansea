import type { Metadata } from "next";
import { preload } from "react-dom";
import { JsonLd } from "../components/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { BUSINESS_NAME } from "@/config/site";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/packages";

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Hire Prices Swansea | From £250" },
  description:
    "Clear photo booth hire prices for Swansea and South Wales, 2 to 5 hours. Attendant, unlimited prints and custom design in every package.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Photo Booth Hire Prices Swansea | From £250",
    description: "Clear photo booth hire prices for Swansea and South Wales, 2 to 5 hours. Attendant, unlimited prints and custom design in every package.",
    url: PAGE_URL,
  },
};

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Packages",
  serviceType: "Photo Booth Hire",
  description:
    "Selfie Pod, Glam Booth and Enclosed Booth hire from 2 to 5 hours, with an attendant, unlimited prints and a custom strip design in every package.",
  url: PAGE_URL,
});

/** Must match the --hero-bg url in app/packages/page.tsx. */
const HERO_BG = "/assets/packages.webp";

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  // The hero image is a CSS background, which the browser finds late, and it
  // is the LCP element. Same fix as PageHero: hint it with high priority.
  preload(HERO_BG, { as: "image", fetchPriority: "high" });
  return (
    <>
      <JsonLd data={serviceNode} />
      {children}
    </>
  );
}

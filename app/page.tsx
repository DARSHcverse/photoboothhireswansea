import type { Metadata } from "next";
import HomeContent from "./HomeContent";
import PopularNow from "./components/PopularNow";
import { JsonLd } from "./components/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { BUSINESS_NAME } from "@/config/site";

const SITE_URL = "https://www.photoboothhireswansea.co.uk";

export const metadata: Metadata = {
  title: { absolute: "Photo Booth Hire Swansea & South Wales | Photobooth Hire Swansea" },
  description:
    "Photo booth hire in Swansea, Gower and South Wales for weddings, proms, graduations and parties. Attendant and unlimited prints included. From £250.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Photo Booth Hire Swansea & South Wales | Photobooth Hire Swansea",
    description:
      "Photo booth hire in Swansea, Gower and South Wales for weddings, proms, graduations and parties. Attendant and unlimited prints included. From £250.",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Photo booth hire in Swansea and South Wales" }],
  },
};

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Swansea",
  serviceType: "Photo Booth Hire",
  description:
    "Selfie Pod, Glam and Enclosed photo booth hire in Swansea and South Wales, with an attendant and unlimited prints.",
  url: SITE_URL,
});

// Regenerate hourly so the "Popular right now" block follows the date
// (config/seasons.ts) without a redeploy.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceNode} />
      <HomeContent popular={<PopularNow />} />
    </>
  );
}

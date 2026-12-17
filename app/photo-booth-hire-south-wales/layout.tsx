import { JsonLd } from "../components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { HUB_HREF } from "@/config/areas";

export const metadata = pageMetadata({
  path: HUB_HREF,
  title: "Photo Booth Hire South Wales | Swansea, Gower, Neath & More",
  description:
    "Photo booth hire across South Wales from our Swansea base: Gower, Neath, Port Talbot, Llanelli, Bridgend and Cardiff. Free travel within 25 miles.",
  ogAlt: "Photo booth hire across South Wales",
});

const serviceNode = serviceSchema({
  name: "Photo Booth Hire South Wales",
  serviceType: "Photo Booth Hire",
  description: "Photo booth hire across South Wales from a Swansea base, with an attendant and unlimited prints.",
  url: `${SITE_URL}${HUB_HREF}`,
});

const breadcrumb = breadcrumbSchema([
  ["Home", SITE_URL],
  ["South Wales", `${SITE_URL}${HUB_HREF}`],
]);

export default function SouthWalesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, breadcrumb]} />
      {children}
    </>
  );
}

import { JsonLd } from "../components/JsonLd";
import { areaBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { areaByHref } from "@/config/areas";
import { FAQS } from "./faqs";

const PATH = "/photo-booth-hire-bridgend";

export const metadata = pageMetadata({
  path: PATH,
  title: "Photo Booth Hire Bridgend, Porthcawl & Maesteg",
  description:
    "Photo booth hire in Bridgend, Porthcawl, Maesteg and Pencoed for weddings, 18ths, proms and club functions. Attendant and unlimited prints included.",
  ogAlt: "Photo booth hire in Bridgend, Porthcawl and Maesteg",
});

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Bridgend",
  serviceType: "Photo Booth Hire",
  description: "Photo booth hire in Bridgend, Porthcawl, Maesteg and Pencoed for weddings, birthdays, proms and club functions.",
  url: `${SITE_URL}${PATH}`,
  areaServed: areaByHref(PATH)?.areaServed,
});

export default function BridgendLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), areaBreadcrumb("Bridgend", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

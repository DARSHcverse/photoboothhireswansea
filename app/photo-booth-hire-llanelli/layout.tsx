import { JsonLd } from "../components/JsonLd";
import { areaBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { areaByHref } from "@/config/areas";
import { FAQS } from "./faqs";

const PATH = "/photo-booth-hire-llanelli";

export const metadata = pageMetadata({
  path: PATH,
  title: "Photo Booth Hire Llanelli & Carmarthenshire",
  description:
    "Photo booth hire in Llanelli, Burry Port, Ammanford and Carmarthenshire for weddings, birthdays and club nights. Attendant and unlimited prints.",
  ogAlt: "Photo booth hire in Llanelli and Carmarthenshire",
});

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Llanelli and Carmarthenshire",
  serviceType: "Photo Booth Hire",
  description: "Photo booth hire in Llanelli and Carmarthenshire for weddings, birthdays and club nights, with an attendant and unlimited prints.",
  url: `${SITE_URL}${PATH}`,
  areaServed: areaByHref(PATH)?.areaServed,
});

export default function LlanelliLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), areaBreadcrumb("Llanelli and Carmarthenshire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

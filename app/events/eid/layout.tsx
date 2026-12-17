import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/eid";

export const metadata = pageMetadata({
  path: PATH,
  title: "Eid Photo Booth Hire Swansea & South Wales",
  description:
    "Photo booths for Eid al-Fitr and Eid al-Adha parties and community events in Swansea and South Wales. Eid Mubarak strips, family props, unlimited prints.",
  ogAlt: "Eid photo booth hire in Swansea and South Wales",
});

const serviceNode = serviceSchema({
  name: "Eid Photo Booth Hire Swansea",
  serviceType: "Eid Photo Booth Hire",
  description: "Photo booth hire for Eid al-Fitr and Eid al-Adha parties and community events in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function EidLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Eid Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

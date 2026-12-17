import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/christenings-and-communions";

export const metadata = pageMetadata({
  path: PATH,
  title: "Christening & Communion Photo Booth Hire Swansea",
  description:
    "Photo booths for christenings, naming days and First Holy Communion parties in Swansea. Soft colours, family-friendly props and unlimited prints.",
  ogAlt: "Christening and communion photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "Christening and Communion Photo Booth Hire Swansea",
  serviceType: "Christening and Communion Photo Booth Hire",
  description: "Photo booth hire for christenings, naming days and First Holy Communion parties in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function ChristeningsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Christening and Communion Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

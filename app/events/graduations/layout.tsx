import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/graduations";

export const metadata = pageMetadata({
  path: PATH,
  title: "Graduation Photo Booth Hire Swansea | Parties & Balls",
  description:
    "Photo booths for graduation parties, balls and department celebrations in Swansea. Mortarboard props, custom strips with your degree and year, unlimited prints.",
  ogAlt: "Graduation photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "Graduation Photo Booth Hire Swansea",
  serviceType: "Graduation Photo Booth Hire",
  description: "Photo booth hire for graduation parties, balls and department celebrations in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function GraduationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Graduation Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

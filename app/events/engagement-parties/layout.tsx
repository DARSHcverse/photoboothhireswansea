import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/engagement-parties";

export const metadata = pageMetadata({
  path: PATH,
  title: "Engagement Party Photo Booth Hire Swansea",
  description:
    "Engagement party photo booths in Swansea and South Wales with custom strips, a guest book for messages and unlimited prints. From £250.",
  ogAlt: "Engagement party photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "Engagement Party Photo Booth Hire Swansea",
  serviceType: "Engagement Party Photo Booth Hire",
  description: "Photo booth hire for engagement parties in Swansea and South Wales, with custom strips, a guest book option and unlimited prints.",
  url: `${SITE_URL}${PATH}`,
});

export default function EngagementLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Engagement Party Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

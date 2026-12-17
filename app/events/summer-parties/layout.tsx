import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/summer-parties";

export const metadata = pageMetadata({
  path: PATH,
  title: "Summer Party & Fun Day Photo Booth Hire Swansea",
  description:
    "Photo booths for summer parties, garden parties, school fairs and staff fun days in Swansea and South Wales. Branded strips, props and unlimited prints.",
  ogAlt: "Summer party photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "Summer Party Photo Booth Hire Swansea",
  serviceType: "Summer Party Photo Booth Hire",
  description: "Photo booth hire for summer parties, garden parties, school fairs and staff fun days in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function SummerPartiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Summer Party Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

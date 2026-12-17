import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/18th-birthday";

export const metadata = pageMetadata({
  path: PATH,
  title: "18th Birthday Photo Booth Hire Swansea",
  description:
    "Photo booth hire for 18th birthday parties in Swansea and South Wales. Unlimited prints, props, a custom strip with the name and an attendant all night.",
  ogAlt: "18th birthday photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "18th Birthday Photo Booth Hire Swansea",
  serviceType: "18th Birthday Photo Booth Hire",
  description: "Photo booth hire for 18th birthday parties in Swansea and South Wales, with unlimited prints and an attendant.",
  url: `${SITE_URL}${PATH}`,
});

export default function EighteenthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("18th Birthday Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/21st-birthday";

export const metadata = pageMetadata({
  path: PATH,
  title: "21st Birthday Photo Booth Hire Swansea",
  description:
    "Make the 21st one to remember. Swansea photo booth hire with unlimited prints, custom strips, props, a guest book option and an attendant. From £250.",
  ogAlt: "21st birthday photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "21st Birthday Photo Booth Hire Swansea",
  serviceType: "21st Birthday Photo Booth Hire",
  description: "Photo booth hire for 21st birthday parties in Swansea and South Wales, with unlimited prints, custom strips and an attendant.",
  url: `${SITE_URL}${PATH}`,
});

export default function TwentyFirstLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("21st Birthday Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

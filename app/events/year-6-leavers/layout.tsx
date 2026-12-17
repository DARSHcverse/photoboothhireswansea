import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/year-6-leavers";

export const metadata = pageMetadata({
  path: PATH,
  title: "Year 6 Leavers' Party Photo Booth Hire Swansea",
  description:
    "Photo booths for Year 6 leavers' parties, discos and proms at Swansea and South Wales primary schools. School strips, fun props and an attendant.",
  ogAlt: "Year 6 leavers' party photo booth hire in Swansea",
});

const serviceNode = serviceSchema({
  name: "Year 6 Leavers' Party Photo Booth Hire Swansea",
  serviceType: "Year 6 Leavers' Party Photo Booth Hire",
  description: "Photo booth hire for Year 6 leavers' parties, discos and proms at primary schools in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function Year6LeaversLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Year 6 Leavers' Party Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

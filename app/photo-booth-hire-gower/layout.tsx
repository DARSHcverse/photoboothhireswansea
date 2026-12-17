import { JsonLd } from "../components/JsonLd";
import { areaBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { areaByHref } from "@/config/areas";
import { FAQS } from "./faqs";

const PATH = "/photo-booth-hire-gower";

export const metadata = pageMetadata({
  path: PATH,
  title: "Photo Booth Hire Gower & Mumbles | Weddings & Parties",
  description:
    "Photo booth hire on Gower and in Mumbles for weddings, parties and celebrations. Free travel from Swansea, attendant and unlimited prints included.",
  ogAlt: "Photo booth hire on Gower and in Mumbles",
});

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Gower and Mumbles",
  serviceType: "Photo Booth Hire",
  description: "Photo booth hire on Gower and in Mumbles for weddings, parties and celebrations, with an attendant and unlimited prints.",
  url: `${SITE_URL}${PATH}`,
  areaServed: areaByHref(PATH)?.areaServed,
});

export default function GowerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), areaBreadcrumb("Gower and Mumbles", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

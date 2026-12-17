import { JsonLd } from "../components/JsonLd";
import { areaBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { areaByHref } from "@/config/areas";
import { FAQS } from "./faqs";

const PATH = "/photo-booth-hire-neath-port-talbot";

export const metadata = pageMetadata({
  path: PATH,
  title: "Photo Booth Hire Neath & Port Talbot",
  description:
    "Photo booth hire in Neath, Port Talbot and the valleys for weddings, 18ths, proms and club functions. Free travel within 25 miles of Swansea.",
  ogAlt: "Photo booth hire in Neath and Port Talbot",
});

const serviceNode = serviceSchema({
  name: "Photo Booth Hire Neath and Port Talbot",
  serviceType: "Photo Booth Hire",
  description: "Photo booth hire in Neath, Port Talbot and the valleys for weddings, birthdays, proms and club functions.",
  url: `${SITE_URL}${PATH}`,
  areaServed: areaByHref(PATH)?.areaServed,
});

export default function NeathPortTalbotLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), areaBreadcrumb("Neath and Port Talbot", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

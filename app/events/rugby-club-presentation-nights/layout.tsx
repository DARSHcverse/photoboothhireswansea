import { JsonLd } from "../../components/JsonLd";
import { eventBreadcrumb, faqPageSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/pageMeta";
import { SITE_URL } from "@/config/site";
import { FAQS } from "./faqs";

const PATH = "/events/rugby-club-presentation-nights";

export const metadata = pageMetadata({
  path: PATH,
  title: "Rugby Club Presentation Night Photo Booth Hire | South Wales",
  description:
    "Photo booths for rugby, cricket and football club presentation nights and functions in Swansea and South Wales. Club crest strips and unlimited prints.",
  ogAlt: "Club presentation night photo booth hire in South Wales",
});

const serviceNode = serviceSchema({
  name: "Club Presentation Night Photo Booth Hire",
  serviceType: "Club Presentation Night Photo Booth Hire",
  description: "Photo booth hire for rugby, cricket and football club presentation nights and functions in Swansea and South Wales.",
  url: `${SITE_URL}${PATH}`,
});

export default function ClubNightsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceNode, faqPageSchema(FAQS), eventBreadcrumb("Club Presentation Night Photo Booth Hire", `${SITE_URL}${PATH}`)]} />
      {children}
    </>
  );
}

import Link from "next/link";
import PageHero from "../components/PageHero";
import { BUSINESS_NAME } from "@/config/site";
import { EVENT_PAGES, SEASON_GROUPS } from "@/config/events";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/events";

export const metadata = {
  title: { absolute: "Events We Cover | Photo Booth Hire Swansea" },
  description:
    "Photo booth hire for weddings, proms, corporate events, birthdays and Christmas parties across Swansea and South Wales.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: "Events We Cover | Photo Booth Hire Swansea",
    description:
      "Photo booth hire for weddings, proms, corporate events, birthdays and Christmas parties across Swansea and South Wales.",
    url: PAGE_URL,
  },
};

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

export default function EventsPage() {
  return (
    <main>
      <PageHero eyebrow="Events" title="Events We Cover" description="We cover all event types across Swansea: weddings, corporate parties, school proms and formals, birthday celebrations, brand activations, and community events." heroBg="/assets/events.webp" />

      {SEASON_GROUPS.map(({ id, title, intro }, gi) => {
        const pages = EVENT_PAGES.filter((e) => e.group === id);
        if (pages.length === 0) return null;
        return (
          <section
            key={id}
            aria-labelledby={`season-${id}`}
            style={{ padding: gi === 0 ? "clamp(4.75rem,8vw,7.5rem) 0 0" : "clamp(3.5rem,6vw,5rem) 0 0" }}
          >
            <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
              <div className="section-heading reveal">
                <span className="eyebrow">Events by season</span>
                <h2 id={`season-${id}`} className="section-title">{title}</h2>
                <p>{intro}</p>
              </div>
              <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))" }}>
                {pages.map(({ icon, eyebrow, title: cardTitle, desc, items, href }) => (
                  <article key={href} className="reveal p-6 md:p-8 rounded-[var(--radius-xl)] flex flex-col gap-5" style={cardStyle}>
                    <div
                      className="flex items-center justify-center text-3xl rounded-[var(--radius-lg)] shrink-0 w-16 h-16"
                      style={{ background: "rgba(255,255,255,0.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
                      aria-hidden="true"
                    >{icon}</div>
                    <div className="flex-1 flex flex-col">
                      <span className="eyebrow">{eyebrow}</span>
                      <h3 className="section-title" style={{ fontSize: "clamp(1.35rem,2.4vw,1.75rem)" }}>{cardTitle}</h3>
                      <p>{desc}</p>
                      <ul className="bullet-list text-sm mb-6">
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <Link href={href} className="btn btn-primary mt-auto w-fit" aria-label={`Find out more about ${cardTitle}`}>
                        Find Out More
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <div style={{ paddingBottom: "clamp(4.75rem,8vw,7.5rem)" }} />
    </main>
  );
}

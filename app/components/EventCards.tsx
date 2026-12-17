import Link from "next/link";
import { eventByHref } from "@/config/events";

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

/**
 * A row of cards linking to event pages, read from config/events.ts.
 * Pages not in the config yet are skipped; with none to show, nothing renders.
 */
export default function EventCards({ hrefs, headingLevel = "h3" }: { hrefs: string[]; headingLevel?: "h2" | "h3" }) {
  const pages = hrefs.flatMap((href) => {
    const page = eventByHref(href);
    return page ? [page] : [];
  });
  if (pages.length === 0) return null;
  const Heading = headingLevel;
  return (
    <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))" }}>
      {pages.map(({ href, title, short, pill, accent, icon }) => (
        <article key={href} className="reveal flex flex-col gap-3 p-5 rounded-[var(--radius-lg)]" style={cardStyle}>
          <span
            className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em] px-3 py-1 rounded-full w-fit"
            style={{ color: accent, background: `color-mix(in srgb, ${accent} 12%, transparent)`, fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)" }}
          >
            <span aria-hidden="true">{icon}</span> {pill}
          </span>
          <Heading
            className="text-base font-extrabold text-white m-0"
            style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)", letterSpacing: "-0.02em" }}
          >
            {title}
          </Heading>
          <p className="text-sm m-0 flex-1">{short}</p>
          <Link href={href} className="btn btn-primary btn-light-text text-[0.82rem] min-h-[44px] mt-auto w-fit" aria-label={`Explore ${title}`}>
            Explore
          </Link>
        </article>
      ))}
    </div>
  );
}

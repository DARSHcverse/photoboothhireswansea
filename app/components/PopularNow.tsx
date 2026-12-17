import Link from "next/link";
import { featuredFor } from "@/config/seasons";

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

/**
 * Homepage "Popular right now" block, chosen by date from config/seasons.ts.
 * Server-rendered; the homepage revalidates hourly so it changes on its own.
 */
export default function PopularNow({ date = new Date() }: { date?: Date }) {
  const { heading, events } = featuredFor(date);

  return (
    <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0 0" }} aria-labelledby="popular-now-title">
      <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
        <div className="section-heading reveal">
          <span className="eyebrow">Popular right now</span>
          <h2 id="popular-now-title" className="section-title">{heading}</h2>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))" }}>
          {events.map(({ href, pill, title, short, accent }) => (
            <article key={href} className="reveal flex flex-col gap-3 p-5 rounded-[var(--radius-lg)]" style={cardStyle}>
              <span
                className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em] px-3 py-1 rounded-full w-fit"
                style={{
                  color: accent,
                  background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                  fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)",
                }}
              >
                {pill}
              </span>
              <h3
                className="text-base font-extrabold text-white m-0"
                style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)", letterSpacing: "-0.02em" }}
              >
                {title}
              </h3>
              <p className="text-sm m-0 flex-1">{short}</p>
              <Link
                href={href}
                aria-label={`Explore ${title}`}
                className="btn btn-primary btn-light-text text-[0.82rem] min-h-[44px] mt-auto w-fit"
              >
                Explore
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

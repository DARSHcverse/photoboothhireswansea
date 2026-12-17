"use client";

/**
 * The shared layout for event pages built from the SEO brief (session 2).
 * It copies the markup of /events/weddings, so new pages match the existing
 * ones exactly; each page passes only its own words, images and FAQs.
 */
import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "./PageHero";
import PriceTable from "./PriceTable";
import AvailabilityNote from "./AvailabilityNote";
import RelatedLinks from "./RelatedLinks";
import EventCards from "./EventCards";
import { useReveal } from "./useReveal";
import type { Faq } from "@/lib/schema";
import type { BoothType, Hours } from "@/lib/pricing";

export interface LandingSection {
  eyebrow: string;
  title: string;
  body: ReactNode;
  cta?: { href: string; label: string };
  /** Shown as a highlighted callout box instead of a plain card. */
  highlight?: boolean;
}

export interface EventLandingProps {
  hero: { eyebrow: string; title: string; description: string; image: string };
  availability?: string;
  intro: { eyebrow: string; title: string; lead: ReactNode; bullets: string[]; image: { src: string; alt: string } };
  included: { title: string; items: string[] };
  booth: { title: string; text: ReactNode; recommended: string };
  /** Cards after "Which booth": timing, venues, who books, and so on. */
  sections?: LandingSection[];
  /** Optional row of event cards (e.g. a hub linking its sub-pages). */
  cards?: string[];
  pricing: { title: string; popularHours?: Hours; note?: string; booths?: BoothType[] };
  faqTitle: string;
  faqs: Faq[];
  cta: { title: string; text: string };
  related: string[];
}

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

const highlightStyle = {
  ...cardStyle,
  boxShadow: "inset 0 0 0 2px var(--color-accent), 0 30px 60px rgba(0,0,0,0.3)",
};

const faqCardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 14px 34px rgba(0,0,0,0.2)",
};

function SectionCard({ section: s }: { section: LandingSection }) {
  return (
    <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={s.highlight ? highlightStyle : cardStyle}>
      <span className="eyebrow">{s.eyebrow}</span>
      <h2 className="section-title">{s.title}</h2>
      <div className="flex flex-col gap-4 [&>p]:m-0">{s.body}</div>
      {s.cta && <Link href={s.cta.href} className="btn btn-primary mt-6">{s.cta.label}</Link>}
    </div>
  );
}

export default function EventLanding(props: EventLandingProps) {
  const { hero, availability, intro, included, booth, sections = [], cards, pricing, faqTitle, faqs, cta, related } = props;
  const [open, setOpen] = useState<number | null>(null);
  useReveal([open]);

  return (
    <main>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} heroBg={hero.image} />

      {/* Hero CTA buttons */}
      <section style={{ padding: "clamp(2rem,4vw,3rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          {availability && (
            <div className="flex justify-center reveal mb-4">
              <AvailabilityNote>{availability}</AvailabilityNote>
            </div>
          )}
          <div className="flex flex-wrap gap-3 justify-center reveal">
            <Link href="/quickquote" className="btn btn-primary">Get a Free Quote</Link>
            <Link href="/packages" className="btn btn-secondary">View Packages</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "clamp(4rem,7vw,6rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-8 items-center" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          <div className="reveal">
            <span className="eyebrow">{intro.eyebrow}</span>
            <h2 className="section-title">{intro.title}</h2>
            <p>{intro.lead}</p>
            <ul className="bullet-list text-sm mb-6">
              {intro.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div className="reveal relative w-full overflow-hidden rounded-[var(--radius-xl)]" style={{ aspectRatio: "4 / 3", ...cardStyle }}>
            <Image src={intro.image.src} alt={intro.image.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {cards && cards.length > 0 && (
        <section style={{ padding: "0 0 clamp(4rem,7vw,6rem)" }}>
          <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
            <EventCards hrefs={cards} headingLevel="h2" />
          </div>
        </section>
      )}

      {/* WHAT'S INCLUDED */}
      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">What&rsquo;s Included</span>
            <h2 className="section-title">{included.title}</h2>
            <ul className="bullet-list text-sm mb-6">
              {included.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <Link href="/packages" className="btn btn-secondary">See Full Package Details</Link>
          </div>
        </div>
      </section>

      {/* WHICH BOOTH */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Which Booth</span>
            <h2 className="section-title">{booth.title}</h2>
            <p>{booth.text}</p>
            <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
              <strong style={{ color: "var(--color-accent)" }}>Recommended:</strong> {booth.recommended}
            </p>
            <Link href="/photobooths" className="btn btn-primary mt-2">Compare All Booths</Link>
          </div>
        </div>
      </section>

      {/* PAGE-SPECIFIC SECTIONS: highlighted callouts full width first, then the cards */}
      {sections.length > 0 && (
        <section style={{ padding: "0 0 clamp(4.75rem,8vw,7.5rem)" }}>
          <div className="mx-auto px-4 md:px-3 grid gap-6" style={{ maxWidth: "1240px" }}>
            {sections.filter((s) => s.highlight).map((s) => (
              <SectionCard key={s.title} section={s} />
            ))}
            {sections.some((s) => !s.highlight) && (
              <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
                {sections.filter((s) => !s.highlight).map((s) => (
                  <SectionCard key={s.title} section={s} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PRICING */}
      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">{pricing.title}</h2>
            <div className="my-6">
              <PriceTable booths={pricing.booths} popularHours={pricing.popularHours} note={pricing.note} />
            </div>
            <Link href="/packages" className="btn btn-primary">See Full Pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">{faqTitle}</h2>
          </div>
          <div className="grid gap-3 max-w-3xl mx-auto">
            {faqs.map(({ q, a }, i) => (
              <div key={q} className="reveal rounded-[var(--radius-lg)] overflow-hidden" style={faqCardStyle}>
                <h3 className="faq-q">
                  <button
                    className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left border-0 bg-transparent"
                    style={{ color: "var(--color-white)", fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)", fontSize: "1rem", fontWeight: 700 }}
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    <span>{q}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-transform duration-250"
                      style={{ color: "var(--color-accent)", background: "rgba(255,145,76,0.08)", transform: open === i ? "rotate(45deg)" : "none" }}
                    >+</span>
                  </button>
                </h3>
                <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: open === i ? "400px" : "0" }}>
                  <div className="px-5 pb-5"><p className="text-sm m-0">{a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <h2 className="section-title mx-auto" style={{ maxWidth: "32rem" }}>{cta.title}</h2>
            <p className="mx-auto mb-8" style={{ maxWidth: "28rem" }}>{cta.text}</p>
            <Link href="/quickquote" className="btn btn-light">Get a Free Quote</Link>
            <p className="text-sm mt-4 mb-0" style={{ color: "var(--color-fg-muted)" }}>
              Free travel within 25 miles of Swansea.
            </p>
            <RelatedLinks hrefs={related} />
          </div>
        </div>
      </section>
    </main>
  );
}

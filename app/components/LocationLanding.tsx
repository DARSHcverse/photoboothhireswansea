"use client";

/**
 * The shared layout for location pages (Gower, Neath Port Talbot, Llanelli,
 * Bridgend). Same markup and styles as EventLanding / /events/weddings; each
 * page passes its own intro, towns, venues, travel note and FAQs, so no copy
 * is shared between location pages.
 */
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "./PageHero";
import PriceTable from "./PriceTable";
import RelatedLinks from "./RelatedLinks";
import EventCards from "./EventCards";
import FaqList from "./FaqList";
import { useReveal } from "./useReveal";
import type { Faq } from "@/lib/schema";

export interface LocationLandingProps {
  hero: { eyebrow: string; title: string; description: string; image: string };
  intro: { eyebrow: string; title: string; body: ReactNode; image: { src: string; alt: string } };
  towns: { title: string; list: string[]; note?: ReactNode };
  venues: { title: string; body: ReactNode };
  travel: { title: string; body: ReactNode };
  booth: { title: string; text: ReactNode; recommended: string };
  popular: { title: string; hrefs: string[] };
  pricingTitle: string;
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

export default function LocationLanding(props: LocationLandingProps) {
  const { hero, intro, towns, venues, travel, booth, popular, pricingTitle, faqTitle, faqs, cta, related } = props;
  useReveal();

  return (
    <main>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} heroBg={hero.image} />

      <section style={{ padding: "clamp(2rem,4vw,3rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="flex flex-wrap gap-3 justify-center reveal">
            <Link href="/quickquote" className="btn btn-primary">Get a Free Quote</Link>
            <Link href="/packages" className="btn btn-secondary">View Packages</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "clamp(4rem,7vw,6rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-8 items-center" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          <div className="reveal flex flex-col gap-4 [&>p]:m-0">
            <span className="eyebrow">{intro.eyebrow}</span>
            <h2 className="section-title">{intro.title}</h2>
            {intro.body}
          </div>
          <div className="reveal relative w-full overflow-hidden rounded-[var(--radius-xl)]" style={{ aspectRatio: "4 / 3", ...cardStyle }}>
            <Image src={intro.image.src} alt={intro.image.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* TOWNS, VENUES, TRAVEL */}
      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-6" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Areas</span>
            <h2 className="section-title">{towns.title}</h2>
            <ul className="bullet-list text-sm mb-0" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(7rem,1fr))", columnGap: "1.5rem" }}>
              {towns.list.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {towns.note && <p className="text-sm mt-4 mb-0">{towns.note}</p>}
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Venues</span>
            <h2 className="section-title">{venues.title}</h2>
            <div className="flex flex-col gap-4 [&>p]:m-0">{venues.body}</div>
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Travel</span>
            <h2 className="section-title">{travel.title}</h2>
            <div className="flex flex-col gap-4 [&>p]:m-0">{travel.body}</div>
          </div>
        </div>
      </section>

      {/* POPULAR HERE */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">Popular Here</span>
            <h2 className="section-title">{popular.title}</h2>
          </div>
          <EventCards hrefs={popular.hrefs} />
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

      {/* PRICING */}
      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">{pricingTitle}</h2>
            <div className="my-6">
              <PriceTable />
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
          <FaqList faqs={faqs} />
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

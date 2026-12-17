"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import PriceTable from "../../components/PriceTable";
import AvailabilityNote from "../../components/AvailabilityNote";
import RelatedLinks from "../../components/RelatedLinks";
import { useReveal } from "../../components/useReveal";
import { FAQS as faqs } from "./faqs";

const whyBullets = [
  "A real camera and studio lighting, so strips look sharp even in a dim reception room",
  "Unlimited prints, with a strip designed to match your invitations",
  "A guest book where guests stick in a strip and write you a message (4 and 5 hour packages)",
  "Every photo on a USB, plus an online gallery from 3 hours",
  "An attendant who sets up, runs the booth and packs down, so you never have to think about it",
  "Free travel within 25 miles of Swansea",
];

const includedItems = [
  "Unlimited photos and instant prints",
  "Custom photo strip design with your names and wedding date",
  "An attendant for the whole booking",
  "Choice of backdrop and props",
  "USB of every photo",
  "Online gallery (3 hours and over)",
  "Guest book and extra prints (4 and 5 hours)",
  "Strip wording in English, Welsh or both",
];

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

export default function WeddingsPage() {
  const [open, setOpen] = useState<number | null>(null);
  useReveal([open]);

  return (
    <main>
      <PageHero
        eyebrow="Weddings"
        title="WEDDING PHOTO BOOTH HIRE IN SWANSEA"
        description="Your guests will remember the vows, the speeches and the first dance. The photo booth is where they make the memories they take home."
        heroBg="/assets/wedding.webp"
      />

      {/* Hero CTA buttons */}
      <section style={{ padding: "clamp(2rem,4vw,3rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="flex justify-center reveal mb-4">
            <AvailabilityNote>Summer Saturdays are the most popular, so send your date as soon as it is set</AvailabilityNote>
          </div>
          <div className="flex flex-wrap gap-3 justify-center reveal">
            <Link href="/packages" className="btn btn-primary">View Packages</Link>
            <Link href="/quickquote" className="btn btn-secondary">Get a Free Quote</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "clamp(4rem,7vw,6rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-8 items-center" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          <div className="reveal">
            <span className="eyebrow">Why Us</span>
            <h2 className="section-title">Why couples choose us</h2>
            <p>
              We bring a professional booth, a friendly attendant and unlimited prints to weddings across Swansea
              (Abertawe), Gower, Mumbles and South Wales.
            </p>
            <ul className="bullet-list text-sm mb-6">
              {whyBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div className="reveal relative w-full overflow-hidden rounded-[var(--radius-xl)]" style={{ aspectRatio: "4 / 3", ...cardStyle }}>
            <Image src="/assets/wedding2.webp" alt="Bride and groom posing with lips and heart photo booth props" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">What&rsquo;s Included</span>
            <h2 className="section-title">Every wedding package includes</h2>
            <ul className="bullet-list text-sm mb-6">
              {includedItems.map((i) => <li key={i}>{i}</li>)}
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
            <h2 className="section-title">Which booth suits a wedding?</h2>
            <p>
              Both the Selfie Pod and Glam Booth work beautifully at weddings. The Selfie Pod is fun and sociable —
              perfect for the dance floor hour. The Glam Booth gives you those timeless black and white portraits
              that feel like art. That&rsquo;s why we recommend the Glam Booth for most weddings.
            </p>
            <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
              <strong style={{ color: "var(--color-accent)" }}>Recommended:</strong> Glam Booth
            </p>
            <Link href="/photobooths" className="btn btn-primary mt-2">Compare All Booths</Link>
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">Wedding packages</h2>
            <div className="my-6">
              <PriceTable popularHours={4} note="4 hours suits most weddings, from the evening reception to the last dance." />
            </div>
            <Link href="/packages" className="btn btn-primary">See Full Pricing</Link>
          </div>
        </div>
      </section>

      {/* SUMMER WEDDINGS */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-6" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Summer 2027</span>
            <h2 className="section-title">Booking a summer wedding?</h2>
            <p>
              August is the UK&rsquo;s busiest wedding month, followed by May and September (Bridebook UK Wedding
              Report 2026). Saturdays are the most popular, so send us your date as soon as it is set. Weekday and Friday weddings
              are popular too.
            </p>
            <Link href="/quickquote" className="btn btn-primary mt-2">Check Your Date</Link>
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Venues</span>
            <h2 className="section-title">Gower, Mumbles and South Wales venues</h2>
            <p>
              We travel to hotels, barns, coastal venues and rugby clubs across Swansea,{" "}
              <Link href="/photo-booth-hire-gower" style={{ color: "var(--color-accent)" }}>Gower (Gŵyr) and Mumbles</Link>,{" "}
              <Link href="/photo-booth-hire-neath-port-talbot" style={{ color: "var(--color-accent)" }}>Neath and Port Talbot</Link>,{" "}
              <Link href="/photo-booth-hire-llanelli" style={{ color: "var(--color-accent)" }}>Llanelli</Link> and{" "}
              <Link href="/photo-booth-hire-bridgend" style={{ color: "var(--color-accent)" }}>Bridgend</Link>. The booth goes indoors, or in a marquee on stable, level
              ground. Travel is free within 25 miles of Swansea; beyond that, we quote it before you book.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Wedding photo booth questions</h2>
          </div>
          <div className="grid gap-3 max-w-3xl mx-auto">
            {faqs.map(({ q, a }, i) => (
              <div
                key={q}
                className="reveal rounded-[var(--radius-lg)] overflow-hidden"
                style={{
                  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 14px 34px rgba(0,0,0,0.2)",
                }}
              >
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
            <h2 className="section-title mx-auto" style={{ maxWidth: "32rem" }}>Ready to book your wedding photo booth?</h2>
            <p className="mx-auto mb-8" style={{ maxWidth: "28rem" }}>
              Tell us your wedding date, venue, and the kind of vibe you want and we&rsquo;ll come back with availability,
              package advice, and a tailored quote.
            </p>
            <Link href="/quickquote" className="btn btn-light">Get a Free Quote</Link>
            <p className="text-sm mt-4 mb-0" style={{ color: "var(--color-fg-muted)" }}>
              Free travel within 25 miles of Swansea.
            </p>
            <RelatedLinks hrefs={["/events/engagement-parties", "/photo-booth-hire-gower", "/packages"]} />
          </div>
        </div>
      </section>
    </main>
  );
}

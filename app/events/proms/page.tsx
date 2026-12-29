"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import PriceTable from "../../components/PriceTable";
import RelatedLinks from "../../components/RelatedLinks";
import { useReveal } from "../../components/useReveal";
import { FAQS as faqs } from "./faqs";

const schoolBullets = [
  // TODO(confirm): DBS checks not in place yet (COMPLIANCE.dbsChecked in config/site.ts). Do not claim until done.
  "Strips with the school name, crest, year group and prom date",
  "Formal backdrops that suit a black-tie prom or leavers' ball",
  "Unlimited prints, so every friendship group takes a strip home",
  "An online gallery the school can share with students and parents (3 hours and over)",
  "An attendant who runs the booth all night and keeps the queue moving",
  "One invoice to the school office",
];

const includedItems = [
  "Custom strip design with the school name and year group",
  "Unlimited photos and instant prints",
  "An attendant for the whole booking",
  "Props suited to the year group",
  "USB of every photo",
  "Online gallery (3 hours and over)",
  "Choice of backdrop to match the prom theme",
  "Strip wording in English, Welsh or both",
];

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

export default function PromsPage() {
  const [open, setOpen] = useState<number | null>(null);
  useReveal([open]);

  return (
    <main>
      <PageHero
        eyebrow="Year 11 and Sixth Form Proms"
        title="PROM PHOTO BOOTH HIRE IN SWANSEA"
        description="Photo booths for Year 11 proms and sixth-form leavers' balls across Swansea and South Wales. The night they will talk about for years, with a strip for every friendship group."
        heroBg="/assets/graduation.webp"
      />

      <section style={{ padding: "clamp(2rem,4vw,3rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="flex flex-wrap gap-3 justify-center reveal">
            <Link href="/packages" className="btn btn-primary">View Packages</Link>
            <Link href="/quickquote" className="btn btn-secondary">Get a Free Quote</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "clamp(4rem,7vw,6rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-8 items-center" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          <div className="reveal">
            <span className="eyebrow">Built For Schools</span>
            <h2 className="section-title">Built for Year 11 proms and leavers&rsquo; balls</h2>
            <p>
              Whether it is a Year 11 prom after GCSEs or a sixth-form leavers&rsquo; ball, we bring the booth, the
              attendant and unlimited prints to schools across Swansea (Abertawe) and South Wales.
            </p>
            <ul className="bullet-list text-sm mb-6">
              {schoolBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div className="reveal relative w-full overflow-hidden rounded-[var(--radius-xl)]" style={{ aspectRatio: "4 / 3", ...cardStyle }}>
            <Image src="/assets/graduation.webp" alt="Smiling student in a cap and gown celebrating" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">What&rsquo;s Included</span>
            <h2 className="section-title">Every prom package includes</h2>
            <ul className="bullet-list text-sm mb-6">
              {includedItems.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <Link href="/packages" className="btn btn-secondary">See Full Package Details</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Which Booth</span>
            <h2 className="section-title">Which booth suits a prom?</h2>
            <p>
              The Selfie Pod is a great choice for proms. It handles big groups quickly, its open design
              fits larger group shots, and the props always go down well. The Enclosed Booth works well
              for more intimate prom setups or smaller year groups.
            </p>
            <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
              <strong style={{ color: "var(--color-accent)" }}>Recommended:</strong> Selfie Pod
            </p>
            <Link href="/photobooths" className="btn btn-primary mt-2">Compare All Booths</Link>
          </div>
        </div>
      </section>

      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">Prom packages</h2>
            <div className="my-6">
              <PriceTable />
            </div>
            <Link href="/packages" className="btn btn-primary">See Full Pricing</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Prom Season</span>
            <h2 className="section-title">Prom season books early</h2>
            <p>
              Most South Wales proms fall in late June and early July, after exams finish, and there are often several
              in the same fortnight. That is why schools and prom committees usually book in the spring term. Send us
              your date and venue as soon as they are set.
            </p>
            <p>
              Planning one now? Our{" "}
              <Link href="/blog/prom-leavers-party-photo-booth-checklist-2027" className="underline">
                2027 prom photo booth checklist
              </Link>{" "}
              covers what to sort out, and when.
            </p>
            <Link href="/quickquote" className="btn btn-primary mt-2">Check Your Date</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Prom photo booth questions</h2>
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

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <h2 className="section-title mx-auto" style={{ maxWidth: "32rem" }}>Booking a prom in South Wales?</h2>
            <p className="mx-auto mb-8" style={{ maxWidth: "28rem" }}>
              Tell us your school, prom date, and venue and we&rsquo;ll come back with availability, package advice,
              and a tailored quote.
            </p>
            <Link href="/quickquote" className="btn btn-light">Get a Free Quote</Link>
            <p className="text-sm mt-4 mb-0" style={{ color: "var(--color-fg-muted)" }}>
              Free travel within 25 miles of Swansea.
            </p>
            <RelatedLinks hrefs={["/events/graduations", "/events/year-6-leavers", "/packages"]} />
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useReveal } from "../components/useReveal";
import AvailabilityNote from "../components/AvailabilityNote";
import PriceTable from "../components/PriceTable";
import { BOOTH_LABELS, NO_HIDDEN_FEES, PACKAGE_LIST, formatGBP } from "@/lib/pricing";

/* ── Data ─────────────────────────────────────────────────────────── */
// Note: metadata for /packages is set via app/packages/layout.tsx for client-page support.
// Prices and package copy live in lib/pricing.ts; nothing here may hard-code a price.
type BoothType = (typeof PACKAGE_LIST)[number]["booth"];

const addons = [
  { title: "Props Box Upgrade",        desc: "Add themed props, statement glasses, signs, and playful accessories for even bigger reactions." },
  { title: "Extra Hour",               desc: "Keep the booth running longer when you know the crowd will want more time for group shots." },
  { title: "Neon Signs",               desc: "Add extra personality to your booth space with a glowing statement backdrop moment." },
  { title: "Luxury Guest Book Styling",desc: "Perfect for weddings and milestone birthdays where keepsakes matter just as much as the photos." },
];

type FilterVal = "all" | BoothType;

/* ── Page ─────────────────────────────────────────────────────────── */
export default function PackagesPage() {
  const [filter, setFilter] = useState<FilterVal>("all");
  useReveal([filter]);

  const visible = filter === "all" ? PACKAGE_LIST : PACKAGE_LIST.filter((p) => p.booth === filter);

  const filters: Array<{ val: FilterVal; label: string }> = [
    { val: "all",      label: "All Booths" },
    { val: "open",     label: "Selfie Pod" },
    { val: "glam",     label: "Glam Booth" },
    { val: "enclosed", label: "Enclosed Booth" },
  ];

  return (
    <main>

      {/* ── Page Hero ───────────────────────────────────────────────── */}
      <section
        className="page-hero"
        style={{ ["--hero-bg" as string]: "url('/assets/packages.webp')" }}
      >
        <div className="relative z-10 mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div
            className="reveal max-w-[46rem] p-7 rounded-[var(--radius-xl)]"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01)), rgba(17,17,17,0.72)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
            }}
          >
            <span className="eyebrow">Packages &amp; Pricing</span>
            <h1 className="section-title">Packages &amp; Pricing</h1>
            <p>
              Selfie Pod, Glam Booth, and Enclosed Booth pricing in GBP for
              Swansea and surrounding area events.
            </p>
            <AvailabilityNote>
              Peak 2027 dates are filling — summer Saturdays and December go first
            </AvailabilityNote>
            {/* TODO(confirm): public liability insurance and PAT testing not in place yet (COMPLIANCE in config/site.ts). Do not claim until done. */}
          </div>
        </div>
      </section>

      {/* ── Packages Grid ───────────────────────────────────────────── */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">Choose Your Package</span>
            <h2 className="section-title">Straightforward UK pricing by booth and hire length</h2>
          </div>

          <div className="reveal mb-12">
            <PriceTable showIncluded={false} />
          </div>

          {/* Filter tabs */}
          <div className="reveal flex flex-wrap justify-center gap-2 mb-8">
            {filters.map(({ val, label }) => (
              <button
                key={val}
                className={`filter-btn${filter === val ? " active" : ""}`}
                onClick={() => setFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", alignItems: "start" }}>
            {visible.map(({ hours, booth, price, popular, desc, items }) => (
              <article
                key={`${booth}-${hours}`}
                className="reveal flex flex-col gap-4 p-6 rounded-[var(--radius-lg)]"
                style={popular ? {
                  background: "linear-gradient(180deg, rgba(255,145,76,0.14), rgba(255,110,129,0.08)), rgba(20,20,20,0.88)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  boxShadow: "inset 0 0 0 1px rgba(255,145,76,0.22), 0 24px 64px rgba(255,145,76,0.18)",
                  outline: "1.5px solid rgba(255,145,76,0.3)",
                } : {
                  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
                }}
              >
                {popular && <span className="popular-label">Most Popular</span>}
                <span className="package-badge">{hours} Hours</span>
                <div
                  className="text-[1.2rem] font-extrabold uppercase text-white"
                  style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)", letterSpacing: "-0.03em" }}
                >
                  {BOOTH_LABELS[booth]}
                </div>
                <div
                  className="font-extrabold text-white"
                  style={{ fontSize: "clamp(2.2rem,5vw,3rem)", lineHeight: 0.92, letterSpacing: "-0.06em", fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)" }}
                >
                  {formatGBP(price)}
                </div>
                <p className="text-sm m-0">{desc}</p>
                <ul className="bullet-list text-sm flex-1">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="text-center mt-6 grid gap-2 justify-items-center">
            <span className="pill-note text-xs">{NO_HIDDEN_FEES}</span>
            <span className="pill-note text-xs">Free travel within 25 miles of Swansea; further afield we confirm any travel cost with your quote, before you book.</span>
          </div>
        </div>
      </section>

      {/* ── Add-ons ─────────────────────────────────────────────────── */}
      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">Add-ons</span>
            <h2 className="section-title">Optional extras to elevate the booth</h2>
          </div>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))" }}>
            {addons.map(({ title, desc }) => (
              <article
                key={title}
                className="reveal flex flex-col gap-3 p-5 rounded-[var(--radius-lg)]"
                style={{
                  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
                }}
              >
                <h3
                  className="text-base font-extrabold text-white m-0"
                  style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)" }}
                >
                  {title}
                </h3>
                <p className="text-sm m-0">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking Info ────────────────────────────────────────────── */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div
            className="reveal flex flex-col md:flex-row gap-10 items-start p-8 md:p-12 rounded-[var(--radius-xl)]"
            style={{
              background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
            }}
          >
            <div className="flex-1">
              <span className="eyebrow">Booking Info</span>
              <h2 className="section-title">Payment details</h2>
              <p>
                No deposit is needed to book. Full payment is due on or before your event date, and we send a
                secure payment link closer to the time.
              </p>
              <ul className="bullet-list text-sm mb-6">
                <li>Your price is confirmed at booking</li>
                <li>Custom quotes available for larger or branded events</li>
                <li>Free travel within 25 miles of Swansea; travel beyond that is quoted before you book</li>
                <li>Package upgrades can be added as your plans develop</li>
              </ul>
              <Link href="/quickquote" className="btn btn-primary">Get a Custom Quote</Link>
            </div>
            <div
              className="flex items-center justify-center w-40 h-40 rounded-[var(--radius-lg)] text-5xl shrink-0"
              style={{
                background: "rgba(255,255,255,0.03)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
              }}
              aria-hidden="true"
            >
              💷
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

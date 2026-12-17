"use client";

import Link from "next/link";
import PageHero from "../components/PageHero";
import PriceTable from "../components/PriceTable";
import RelatedLinks from "../components/RelatedLinks";
import { useReveal } from "../components/useReveal";
import { AREA_PAGES, CARDIFF_SITE_URL } from "@/config/areas";

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

const headingFont = { fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)", letterSpacing: "-0.02em" };

const FREE_TOWNS = ["Swansea", "Mumbles", "Gower", "Neath", "Port Talbot", "Pontardawe", "Glynneath", "Llanelli", "Burry Port", "Ammanford", "Bridgend", "Porthcawl", "Maesteg"];
const QUOTED_TOWNS = ["Kidwelly", "Carmarthen", "Pencoed", "Garw and Ogmore valleys", "Cardiff", "Penarth", "Vale of Glamorgan"];

export default function SouthWalesPage() {
  useReveal();

  return (
    <main>
      <PageHero
        eyebrow="South Wales"
        title="PHOTO BOOTH HIRE ACROSS SOUTH WALES"
        description="From our base in Swansea (Abertawe), we bring the booth, the props and an attendant to weddings, parties and events across South Wales."
        heroBg="/assets/hero-banner-2.webp"
      />

      <section style={{ padding: "clamp(2rem,4vw,3rem) 0 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="flex flex-wrap gap-3 justify-center reveal">
            <Link href="/quickquote" className="btn btn-primary">Get a Free Quote</Link>
            <Link href="/packages" className="btn btn-secondary">View Packages</Link>
          </div>
        </div>
      </section>

      {/* AREA CARDS */}
      <section style={{ padding: "clamp(4rem,7vw,6rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">Areas We Cover</span>
            <h2 className="section-title">Where we bring the booth</h2>
          </div>
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,210px),1fr))" }}>
            {AREA_PAGES.map(({ href, name, short, title }) => (
              <article key={href} className="reveal flex flex-col gap-3 p-5 rounded-[var(--radius-lg)]" style={cardStyle}>
                <h3 className="text-base font-extrabold text-white m-0" style={headingFont}>{name}</h3>
                <p className="text-sm m-0 flex-1">{short}</p>
                <Link href={href} className="btn btn-primary btn-light-text text-[0.82rem] min-h-[44px] mt-auto w-fit" aria-label={title}>
                  Explore
                </Link>
              </article>
            ))}
            <article className="reveal flex flex-col gap-3 p-5 rounded-[var(--radius-lg)]" style={cardStyle}>
              <h3 className="text-base font-extrabold text-white m-0" style={headingFont}>Cardiff and the Vale</h3>
              <p className="text-sm m-0 flex-1">
                Cardiff, Penarth and the Vale of Glamorgan have their own site. Travel there is quoted before you book.
              </p>
              <a href={CARDIFF_SITE_URL} className="btn btn-primary btn-light-text text-[0.82rem] min-h-[44px] mt-auto w-fit" aria-label="Photo Booth Hire Cardiff (our Cardiff site)">
                Visit Cardiff Site
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* TRAVEL AND TOWNS */}
      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-6" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Travel</span>
            <h2 className="section-title">Free within 25 miles of Swansea</h2>
            <p>
              Travel is free to any venue within 25 miles of Swansea by road. That covers Gower, Mumbles, Neath, Port
              Talbot, Llanelli, Ammanford, Bridgend, Porthcawl and Maesteg.
            </p>
            <p className="m-0">
              Further afield, we work out the travel cost from your venue and include it in your quote, so you know the
              full price before you book.
            </p>
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Towns</span>
            <h2 className="section-title">Towns we cover</h2>
            <p className="text-sm mb-2"><strong>Free travel:</strong></p>
            <ul className="bullet-list text-sm mb-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(7rem,1fr))", columnGap: "1.5rem" }}>
              {FREE_TOWNS.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="text-sm mb-2"><strong>Travel may apply (quoted before you book):</strong></p>
            <ul className="bullet-list text-sm mb-0" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(7rem,1fr))", columnGap: "1.5rem" }}>
              {QUOTED_TOWNS.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">The same prices across South Wales</h2>
            <div className="my-6">
              <PriceTable />
            </div>
            <Link href="/packages" className="btn btn-primary">See Full Pricing</Link>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <h2 className="section-title mx-auto" style={{ maxWidth: "32rem" }}>Planning an event in South Wales?</h2>
            <p className="mx-auto mb-8" style={{ maxWidth: "28rem" }}>
              Tell us your date and venue, and we will come back with availability and a quote, with any travel included.
            </p>
            <Link href="/quickquote" className="btn btn-light">Get a Free Quote</Link>
            <p className="text-sm mt-4 mb-0" style={{ color: "var(--color-fg-muted)" }}>
              Free travel within 25 miles of Swansea.
            </p>
            <RelatedLinks hrefs={["/events/weddings", "/events/birthdays", "/events/corporate"]} />
          </div>
        </div>
      </section>
    </main>
  );
}

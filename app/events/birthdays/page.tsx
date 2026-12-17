"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import PriceTable from "../../components/PriceTable";
import EventCards from "../../components/EventCards";
import RelatedLinks from "../../components/RelatedLinks";
import { useReveal } from "../../components/useReveal";
import { FAQS as faqs } from "./faqs";

const introBullets = [
  "Fun themed props matched to your party theme and age group",
  "Instant prints guests take home as keepsakes from the night",
  "Custom strip design with the birthday person's name and age",
  "Works in homes, clubs, halls, restaurants and hotels, or in a marquee",
  "Flexible 2 to 5 hour packages to suit any party length",
];

const includedItems = [
  "Custom strip design with the birthday person's name and age",
  "Unlimited photos and instant prints",
  "Themed props to match the party",
  "Professional attendant for setup, hosting and pack-down",
  "USB digital images included in every package",
  "Online gallery (3+ hour packages)",
  "Choice of backdrop to match the party theme",
  "Strip wording in English, Welsh or both",
];


const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

export default function BirthdaysPage() {
  const [open, setOpen] = useState<number | null>(null);
  useReveal([open]);

  return (
    <main>
      <PageHero
        eyebrow="Birthdays and Parties"
        title="BIRTHDAY PARTY PHOTO BOOTH HIRE IN SWANSEA"
        description="18ths, 21sts, milestone birthdays and kids' parties across Swansea and South Wales. Fun props, unlimited prints and an attendant who runs the booth all night."
        heroBg="/assets/hero-banner-4.webp"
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
            <span className="eyebrow">Why Us</span>
            <h2 className="section-title">Why birthday parties book us</h2>
            <ul className="bullet-list text-sm mb-6">
              {introBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div className="reveal relative w-full overflow-hidden rounded-[var(--radius-xl)]" style={{ aspectRatio: "4 / 3", ...cardStyle }}>
            <Image src="/assets/hero-banner-4.webp" alt="Friends in hi-vis vests, Santa hats and reindeer antlers posing in a photo booth" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 clamp(4rem,7vw,6rem)" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <EventCards hrefs={["/events/18th-birthday", "/events/21st-birthday"]} headingLevel="h2" />
        </div>
      </section>

      <section style={{ padding: "0 0 clamp(4.75rem,8vw,7.5rem)" }}>
        <div className="mx-auto px-4 md:px-3 grid gap-6" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Milestones</span>
            <h2 className="section-title">Milestone birthdays</h2>
            <p>
              30th, 40th, 50th or 60th, a milestone birthday brings together friends and family who may not have
              been in the same room for years. The booth gets everyone in one photo, and each guest takes home a strip
              with the name, the number and your colours.
            </p>
            <p className="m-0">
              For a grown-up party, the Glam Booth&rsquo;s black and white portraits make a lovely keepsake. Four hours
              adds a guest book, so you go home with a strip and a message from every guest.
            </p>
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Kids&rsquo; Parties</span>
            <h2 className="section-title">Kids&rsquo; parties</h2>
            <p>
              Children love dressing up with props and seeing their strip print in seconds. A 2 hour booking suits
              most children&rsquo;s parties, and the attendant runs the booth the whole time, so parents can enjoy the
              party too.
            </p>
            <p className="m-0">
              Strips can carry the birthday child&rsquo;s name, age and party theme, from superheroes to princesses.
            </p>
          </div>
          <div className="reveal p-8 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Venues</span>
            <h2 className="section-title">Rugby clubs, social clubs and halls</h2>
            <p className="m-0">
              Many South Wales parties are held at rugby clubs, cricket clubs, social clubs and community halls. The
              booth fits in a corner of the function room: about 3 m by 3 m of flat floor near a socket. We also set
              up at homes, restaurants and hotels across Swansea (Abertawe), Neath, Port Talbot, Llanelli and Bridgend.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal p-8 md:p-12 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">What&rsquo;s Included</span>
            <h2 className="section-title">Every birthday package includes</h2>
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
            <h2 className="section-title">Which booth suits a birthday party?</h2>
            <p>
              For birthday parties the Selfie Pod is the most flexible — it fits any venue and works for any age
              group. For milestone birthdays like 40ths and 50ths where the photos need to look special, the Glam
              Booth delivers glamorous black and white portraits that feel like a treat. The Enclosed Booth is
              great for smaller, more intimate gatherings.
            </p>
            <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
              <strong style={{ color: "var(--color-accent)" }}>Recommended:</strong> Selfie Pod or Glam Booth
            </p>
            <Link href="/photobooths" className="btn btn-primary mt-2">Compare All Booths</Link>
          </div>
        </div>
      </section>

      <section className="bg-mist" style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="reveal text-center p-5 sm:p-10 md:p-14 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">Birthday packages</h2>
            <div className="my-6">
              <PriceTable />
            </div>
            <Link href="/packages" className="btn btn-primary">See Full Pricing</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Birthday photo booth questions</h2>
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
            <h2 className="section-title mx-auto" style={{ maxWidth: "32rem" }}>Ready to make it a birthday to remember?</h2>
            <p className="mx-auto mb-8" style={{ maxWidth: "28rem" }}>
              Tell us your party date, venue, and theme and we&rsquo;ll come back with availability, package advice,
              and a tailored quote.
            </p>
            <Link href="/quickquote" className="btn btn-light">Get a Free Quote</Link>
            <p className="text-sm mt-4 mb-0" style={{ color: "var(--color-fg-muted)" }}>
              Free travel within 25 miles of Swansea.
            </p>
            <RelatedLinks hrefs={["/events/18th-birthday", "/events/21st-birthday", "/events/christenings-and-communions", "/packages"]} />
          </div>
        </div>
      </section>
    </main>
  );
}

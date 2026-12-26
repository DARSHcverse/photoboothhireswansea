"use client";

import Link from "next/link";
import Logo from "./Logo";
import { FOOTER_EVENTS } from "@/config/events";
import { AREA_PAGES, CARDIFF_SITE_URL, HUB_HREF } from "@/config/areas";
import { trackCtaClick, trackPhoneClick, trackEmailClick, trackSocialClick, trackWhatsAppClick } from "@/lib/analytics";
import { BUSINESS_NAME, ENQUIRY_HOURS, EMAIL, INSTAGRAM_URL, PHONE_CALL, PHONE_WHATSAPP, CALLS_ENABLED } from "@/config/site";

const navLinks = [
  { href: "/",             label: "Homepage" },
  { href: "/photobooths",  label: "Photobooths" },
  { href: "/events",       label: "Events" },
  { href: "/packages",     label: "Packages" },
  { href: "/backdrop",     label: "Backdrop" },
  { href: "/booking",      label: "Booking" },
  { href: "/quickquote",   label: "Quick Quote" },
  { href: "/gallery",      label: "Gallery" },
  { href: "/faq",          label: "FAQ" },
  { href: "/blog",         label: "Blog" },
  { href: "/contact",      label: "Contact" },
];

// Swansea, the South Wales hub, each location page (config/areas.ts), then the Cardiff site.
const areas = [
  { href: "/",                                      label: "Photo Booth Hire Swansea" },
  { href: HUB_HREF,                                 label: "Photo Booth Hire South Wales" },
  ...AREA_PAGES.map(({ href, title }) => ({ href, label: title })),
  { href: CARDIFF_SITE_URL,                         label: "Photo Booth Hire Cardiff" },
];

// Top event pages from config/events.ts (footerRank), then the trade page.
const eventsLinks = [
  ...FOOTER_EVENTS.map(({ href, title }) => ({ href, label: title })),
  { href: "/event-managers", label: "For Event Managers" },
];
const socials = [
  {
    href: INSTAGRAM_URL,
    aria: `${BUSINESS_NAME} on Instagram`,
    label: "Instagram",
    platform: "instagram",
  },
];

/** Instagram glyph, inlined so the footer pulls in no icon dependency. */
function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div
        className="py-16"
        style={{
          background:
            "radial-gradient(circle at left top, rgba(26,111,212,0.06), transparent 24%), var(--color-canvas-dim)",
        }}
      >
        <div
          className="mx-auto px-4 grid gap-8 footer-grid"
          style={{
            maxWidth: "1240px",
          }}
        >
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Link href="/" aria-label="Go to homepage" className="footer-brand-logo inline-flex items-center">
                <Logo variant="dark" width={180} height={56} fit="contain" />
              </Link>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--color-fg-muted)" }}>
              All-inclusive photo booth hire for weddings, parties and events across Swansea and South Wales.
            </p>
            <div className="mt-4 grid gap-2 text-sm" style={{ color: "var(--color-fg-muted)" }}>
              <div className="flex items-center gap-2">
                <span aria-hidden="true">📧</span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-white transition-colors duration-200"
                  onClick={() => trackEmailClick("footer")}
                >
                  {EMAIL}
                </a>
              </div>
              {CALLS_ENABLED && (
              <div className="flex items-center gap-2">
                <span aria-hidden="true">📱</span>
                <a
                  href={PHONE_CALL.href}
                  className="hover:text-white transition-colors duration-200"
                  onClick={() => trackPhoneClick("footer")}
                >
                  {PHONE_CALL.label}: {PHONE_CALL.display}
                </a>
              </div>
              )}
              <div className="flex items-center gap-2">
                <span aria-hidden="true">💬</span>
                <a
                  href={PHONE_WHATSAPP.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                  onClick={() => trackWhatsAppClick("inline")}
                >
                  {PHONE_WHATSAPP.label}: {PHONE_WHATSAPP.display}
                </a>
              </div>
              <div className="flex items-center gap-2"><span aria-hidden="true">📍</span><span>Swansea, Wales, UK</span></div>
            </div>
          </div>

          {/* Links column */}
          <div>
            <span className="eyebrow">Explore</span>
            <div className="grid gap-2 mt-1">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Areas We Cover column */}
          <div>
            <span className="eyebrow">Areas We Cover</span>
            <div className="grid gap-2 mt-1">
              {areas.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Events We Cover column */}
          <div>
            <span className="eyebrow">Events We Cover</span>
            <div className="grid gap-2 mt-1">
              {eventsLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: "var(--color-fg-muted)" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick action card */}
          <div
            className="p-6 rounded-[var(--radius-lg)]"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.01)), rgba(38,38,38,0.72)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
            }}
          >
            <span className="eyebrow">Ready to Book?</span>
            <h3
              className="text-lg font-extrabold mb-3"
              style={{
                fontFamily: "var(--font-plus-jakarta, 'Plus Jakarta Sans', sans-serif)",
                color: "var(--color-fg)",
              }}
            >
              Check your date in a minute.
            </h3>
            <p className="text-sm mb-5" style={{ color: "var(--color-fg-muted)" }}>
              See your price instantly with a quick quote, or book your date online. Questions? WhatsApp us,
              {" "}{ENQUIRY_HOURS.label}.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/quickquote"
                className="btn btn-primary text-[0.82rem] min-h-[44px] px-4"
                onClick={() => trackCtaClick("Quick Quote", "footer")}
              >
                Quick Quote
              </Link>
              <Link
                href="/booking"
                className="btn btn-secondary text-[0.82rem] min-h-[44px] px-4"
                onClick={() => trackCtaClick("Book Now", "footer")}
              >
                Book Now
              </Link>
            </div>
            {/* Socials */}
            <div className="flex flex-wrap gap-2 mt-4">
              {socials.map(({ label, href, aria, platform }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={aria}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-bold transition-all duration-200 hover:bg-white/10"
                  style={{
                    fontFamily: "var(--font-plus-jakarta, 'Plus Jakarta Sans', sans-serif)",
                    color: "var(--color-fg-muted)",
                    background: "rgba(255,255,255,0.04)",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
                  }}
                  onClick={() => trackSocialClick(platform, "footer")}
                >
                  <InstagramIcon />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mx-auto px-4 mt-10 pt-6 text-xs"
          style={{
            maxWidth: "1240px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            color: "var(--color-fg-faint)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</span>
            <span>Photo booth hire across Swansea &amp; South Wales</span>
          </div>
          <p
            style={{
              fontSize: "0.7rem",
              color: "var(--color-fg-faint)",
              opacity: 0.6,
              textAlign: "center",
              marginTop: "4px",
            }}
          >
            {BUSINESS_NAME} is the UK sister business of The Shan Booth, Australia.
          </p>
        </div>
      </div>
    </footer>
  );
}

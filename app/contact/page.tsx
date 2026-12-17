"use client";

import { useState } from "react";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { FormInput, FormSelect, FormTextarea } from "../components/FormCard";
import { useReveal } from "../components/useReveal";
import { AREA_PAGES, CARDIFF_SITE_URL, HUB_HREF } from "@/config/areas";
import { EMAIL, PHONE_CALL, PHONE_WHATSAPP, PRE_LAUNCH, CALLS_ENABLED, ENQUIRY_HOURS, LAUNCH_DATE_ISO } from "@/config/site";

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

export default function ContactPage() {
  useReveal([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [firstName, setFirstName] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    const submittedName = String(data.fullName || "").trim().split(/\s+/)[0] || "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setFirstName(submittedName);
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <main>
        <PageHero
          eyebrow="Get in Touch"
          title="Message Sent! 👋"
          description="Thanks for reaching out — we'll be in touch shortly."
          heroBg="/assets/hero-banner-4.webp"
        />
        <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
          <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "720px" }}>
            <div className="reveal p-6 md:p-10 rounded-[var(--radius-xl)]" style={cardStyle}>
              <span className="eyebrow">Message received</span>
              <h2 className="section-title">Message Sent! 👋</h2>
              <p className="text-base mb-5">
                Thanks {firstName || "there"}! We got your message and will usually reply within minutes.
              </p>
              <p className="text-sm" style={{ color: "var(--color-fg-muted)" }}>
                Did not receive the confirmation email? Check your spam folder or contact us at{" "}
                <a href={`mailto:${EMAIL}`} style={{ color: "var(--color-accent)" }}>
                  {EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Get in Touch"
        description={PRE_LAUNCH
          ? "Now taking bookings from March 2027 across Swansea and South Wales. Whether you have a question about packages, want to check your date, or are ready to book — get in touch and Shan usually replies within minutes."
          : "Now booking 2027 and 2028 dates across Swansea and South Wales. Whether you have a question about packages, want to check your date, or are ready to book — get in touch and Shan usually replies within minutes."}
        heroBg="/assets/hero-banner-4.webp"
      />

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <p className="response-note reveal">⚡ Messages usually answered within minutes, not days.</p>
        <div className="mx-auto px-4 md:px-3 grid gap-8" style={{ maxWidth: "1240px", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>

          {/* Form card */}
          <div className="reveal p-5 md:p-8 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Enquiry Form</span>
            <h2 className="section-title">Let&rsquo;s plan your event</h2>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput id="contact-fullName" name="fullName" label="Full Name" type="text" required />
                <FormInput id="contact-email" name="email" label="Email" type="email" required />
                <FormInput id="contact-phoneNumber" name="phoneNumber" label="Phone" type="tel" required />
                <FormSelect id="contact-service" name="service" label="Event Type" options={["Wedding","Prom","Graduation","Corporate Event","Birthday Party","Other Celebration"]} />
                <FormInput id="contact-eventDate" name="eventDate" label="Event Date" type="date" min={LAUNCH_DATE_ISO} />
                <FormInput id="contact-eventLocation" name="eventLocation" label="Venue / Location" type="text" />
                <FormSelect id="contact-packageInterest" name="packageInterest" label="Package Interest" options={["Selfie Pod","Glam Booth","Enclosed Booth","Not sure yet"]} />
              </div>
              <FormTextarea id="contact-message" name="message" label="Message" placeholder="Tell us about your event, timings, guest numbers, or any styling ideas." required />
              {status === "error" && <p className="text-sm text-red-400">Something went wrong. Please try again or email us directly.</p>}
              <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send My Enquiry"}
              </button>
            </form>
          </div>

          {/* Info panel */}
          <div className="reveal p-5 md:p-8 rounded-[var(--radius-xl)]" style={cardStyle}>
            <span className="eyebrow">Contact Details</span>
            <h2 className="section-title">Speak to Shan</h2>
            <div className="grid gap-5 mb-6">
              {[
                { icon: "📧", strong: EMAIL, href: `mailto:${EMAIL}`, external: false, detail: "Email for quotes, availability, and booking questions." },
                ...(CALLS_ENABLED
                  ? [{ icon: "📱", strong: `${PHONE_CALL.label}: ${PHONE_CALL.display}`, href: PHONE_CALL.href, external: false, detail: "Call us for event enquiries and planning follow-ups." }]
                  : []),
                { icon: "💬", strong: `${PHONE_WHATSAPP.label}: ${PHONE_WHATSAPP.display}`, href: PHONE_WHATSAPP.href, external: true, detail: "Message or call us on WhatsApp. It is often the quickest way to check a date." },
                { icon: "🕘", strong: ENQUIRY_HOURS.label, href: undefined, external: false, detail: CALLS_ENABLED ? "Enquiry hours for calls and WhatsApp." : "Enquiry hours for WhatsApp." },
                { icon: "📍", strong: "Swansea, Wales, UK", href: undefined, external: false, detail: "Covering South Wales and surrounding areas." },
                { icon: "📸", strong: "@photoboothhireswansea", href: undefined, external: false, detail: "Follow on Instagram for recent events, backdrops and booth setups." },
              ].map(({ icon, strong, href, external, detail }) => (
                <div key={strong} className="flex gap-3 items-start">
                  <span className="text-xl" aria-hidden="true">{icon}</span>
                  <div>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="block text-white text-sm font-bold hover:underline"
                      >
                        {strong}
                      </a>
                    ) : (
                      <strong className="block text-white text-sm font-bold">{strong}</strong>
                    )}
                    <p className="text-sm m-0">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mb-6">
              <a
                href="https://www.instagram.com/photoboothhireswansea/"
                aria-label="Photobooth Hire Swansea on Instagram"
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-bold transition-all duration-200 hover:bg-white/10"
                style={{ color: "var(--color-fg-muted)", background: "rgba(255,255,255,0.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
              >
                Follow on Instagram
              </a>
            </div>
            <div
              className="p-6 rounded-[var(--radius-lg)] flex flex-col gap-3"
              style={{ background: "rgba(255,255,255,0.03)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
            >
              <span className="eyebrow">Areas We Cover</span>
              <p className="text-sm m-0">Free travel within 25 miles of Swansea. Further afield, travel is quoted before you book.</p>
              <ul className="grid gap-2 m-0 p-0 list-none text-sm">
                {[
                  { href: "/", label: "Swansea" },
                  ...AREA_PAGES.map(({ href, name }) => ({ href, label: name })),
                  { href: HUB_HREF, label: "South Wales" },
                  { href: CARDIFF_SITE_URL, label: "Cardiff" },
                ].map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="text-white font-bold hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}

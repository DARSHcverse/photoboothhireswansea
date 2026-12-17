import Link from "next/link";
import PageHero from "../components/PageHero";
import { CARD_PAYMENTS_ENABLED, EMAIL, PHONE_WHATSAPP } from "@/config/site";

export const metadata = {
  title: "Payment",
  alternates: { canonical: "https://www.photoboothhireswansea.co.uk/pay" },
  robots: { index: false, follow: false },
};

export default function PayPage() {
  // Card payments are off (config/site.ts): show how to pay by bank transfer.
  if (!CARD_PAYMENTS_ENABLED) {
    return (
      <main>
        <PageHero eyebrow="Payment" title="How to Pay" description="We take payment by bank transfer. No deposit is needed to book." heroBg="/assets/boothimg4.webp" />

        <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
          <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "900px" }}>
            <div
              className="reveal p-8 md:p-12 rounded-[var(--radius-xl)] flex flex-col gap-4"
              style={{
                background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
              }}
            >
              <span className="eyebrow">Bank Transfer</span>
              <h2
                className="text-2xl font-extrabold text-white m-0"
                style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)" }}
              >
                Paying for your booking
              </h2>
              <ul className="bullet-list text-sm m-0">
                <li>Once you book, we send an invoice with our bank details.</li>
                <li>Pay by bank transfer on or before your event date, using your invoice number as the reference.</li>
                <li>No deposit is needed to book.</li>
              </ul>
              <p className="text-sm m-0">
                Not booked yet? <Link href="/booking" style={{ color: "var(--color-accent)" }}>Book your date</Link>.
                Questions about your invoice? Email{" "}
                <a href={`mailto:${EMAIL}`} style={{ color: "var(--color-accent)" }}>{EMAIL}</a> or WhatsApp us on{" "}
                <a href={PHONE_WHATSAPP.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>{PHONE_WHATSAPP.display}</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHero eyebrow="Pay Here" title="Secure Payment" description="Complete your secure payment below. If you haven't yet received an invoice, please visit the booking page first." heroBg="/assets/boothimg4.webp" />

      <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
        <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "900px" }}>
          <div
            className="reveal p-8 md:p-12 rounded-[var(--radius-xl)] flex flex-col gap-4"
            style={{
              background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
            }}
          >
            <span className="eyebrow">Stripe</span>
            <h2
              className="text-2xl font-extrabold text-white m-0"
              style={{ fontFamily: "var(--font-plus-jakarta,'Plus Jakarta Sans',sans-serif)" }}
            >
              Complete your payment securely
            </h2>
            <p>
              If the Stripe environment variables are configured in Vercel, the secure payment button will load below
              automatically.
            </p>
            <div
              className="p-8 rounded-[var(--radius-lg)] flex items-center justify-center min-h-[120px]"
              style={{ background: "rgba(255,255,255,0.03)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
              data-stripe-buy-button
            >
              <p className="text-sm text-center m-0" style={{ color: "var(--color-fg-faint)" }}>
                Stripe buy button will appear here once environment variables are configured.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

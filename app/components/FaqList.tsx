"use client";

import { useState } from "react";
import { useReveal } from "./useReveal";
import type { Faq } from "@/lib/schema";

const faqCardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 14px 34px rgba(0,0,0,0.2)",
};

/** The FAQ accordion used on event and location pages (same markup as /events/weddings). */
export default function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useReveal([open]);
  return (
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
  );
}

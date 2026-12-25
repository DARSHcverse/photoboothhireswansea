import type { Metadata } from "next";
import { PRE_LAUNCH, LAUNCH_MONTH, BUSINESS_NAME } from "@/config/site";

// DEPOSIT is 0 in config/site.ts, so this copy must not mention a deposit.
const TITLE = PRE_LAUNCH
  ? "Book Your Photo Booth | Secure Your 2027 Date"
  : "Book Your Photo Booth | Swansea & South Wales";
const DESCRIPTION = PRE_LAUNCH
  ? `Book your photo booth online for Swansea, Cardiff and South Wales events from ${LAUNCH_MONTH}. Your price is confirmed at booking, with no surprises later.`
  : "Book your photo booth online for Swansea, Cardiff and South Wales events. Your price is confirmed at booking, with no surprises later.";

const PAGE_URL = "https://www.photoboothhireswansea.co.uk/booking";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: BUSINESS_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
  },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}

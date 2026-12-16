import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RevealInit from "./components/RevealInit";
import { JsonLd } from "./components/JsonLd";
import WhatsAppButton from "./components/WhatsAppButton";
import { Analytics } from "@vercel/analytics/next";
import CookieConsent from "./components/CookieConsent";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { EMAIL, PHONE_CALL } from "@/config/site";

const SITE_URL = "https://www.photoboothhireswansea.co.uk";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Photo Booth Hire Swansea & South Wales | PBH",
    template: "%s | Photo Booth Hire Swansea",
  },
  description:
    "All-inclusive photo booth hire in Swansea and South Wales. Selfie Pod, Glam and Enclosed booths with attendant and unlimited prints. Booking 2027 now.",
  keywords:
    "photo booth hire Swansea, photo booth Cardiff, wedding photo booth Swansea, prom photo booth South Wales, corporate event photo booth, Selfie Pod, Glam Booth, Enclosed Booth",
  alternates: {
    canonical: SITE_URL,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon_io/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon_io/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Photo Booth Hire Swansea",
    title: "Photo Booth Hire Swansea & South Wales | PBH",
    description:
      "All-inclusive photo booth hire in Swansea and South Wales. Selfie Pod, Glam and Enclosed booths with attendant and unlimited prints. Booking 2027 now.",
    url: SITE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Photo Booth Hire Swansea — PBH",
      },
    ],
  },
  // No `title` or `description` here on purpose: setting them at the root
  // made every inner page inherit the homepage's Twitter card. Omitting them
  // lets Next.js derive each card from that page's own title and description.
  // `site` is omitted too — @pbhswansea does not exist.
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Photo Booth Hire Swansea",
  alternateName: "PBH Swansea",
  description:
    "Professional photo booth hire in Swansea and South Wales for weddings, corporate events, proms and parties.",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon_io/android-chrome-512x512.png`,
  image: `${SITE_URL}/og-image.png`,
  telephone: PHONE_CALL.e164,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Swansea",
    addressRegion: "Wales",
    addressCountry: "GB",
  },
  areaServed: [
    "Swansea",
    "Cardiff",
    "South Wales",
    "Bridgend",
    "Neath",
    "Port Talbot",
    "Llanelli",
    "Barry",
    "Penarth",
    "Caerphilly",
    "Pontypridd",
  ],
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Cash, Credit Card",
  openingHours: "Mo-Su 09:00-21:00",
  sameAs: [
    "https://www.instagram.com/photoboothhireswansea/",
    "https://www.photoboothhirecardiff.co.uk",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${plusJakarta.variable}`}
      style={{ fontFamily: "var(--font-manrope, 'Manrope', sans-serif)" }}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Photo Booth Hire Swansea — Blog"
          href={`${SITE_URL}/blog/rss.xml`}
        />
      </head>
      <body>
        <JsonLd data={localBusinessSchema} />
        <RevealInit />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <SpeedInsights />
        <CookieConsent />
      </body>
    </html>
  );
}

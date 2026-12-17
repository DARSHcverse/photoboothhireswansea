import type { Metadata } from "next";
import { BUSINESS_NAME, SITE_URL } from "@/config/site";

/**
 * Metadata for a page built from the SEO brief: absolute title, description,
 * self-referencing canonical, Open Graph and Twitter tags, all from one call.
 */
export function pageMetadata({ path, title, description, ogAlt }: { path: string; title: string; description: string; ogAlt: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: BUSINESS_NAME,
      title,
      description,
      url,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

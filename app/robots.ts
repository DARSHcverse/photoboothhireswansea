import { MetadataRoute } from "next";
import { headers } from "next/headers";
import { resolveSiteHost } from "../lib/site-host";

/**
 * Both domains are served by this app, so robots.txt must point at the
 * sitemap of whichever host the crawler actually asked for.
 *
 * /_next/ is deliberately NOT disallowed: Googlebot needs those CSS and JS
 * files to render the pages. No `Host:` line either: it is non-standard and
 * Google ignores it. /pay is not disallowed because it carries a noindex
 * meta tag, and Google can only see that tag if it is allowed to crawl.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = resolveSiteHost((await headers()).get("host"));

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${host}/sitemap.xml`,
  };
}

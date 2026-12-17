import { MetadataRoute } from "next";
import { headers } from "next/headers";
import { getAllPostMeta, getLatestUpdate } from "../lib/blog";
import { CARDIFF_HOST, resolveSiteHost, SWANSEA_HOST } from "../lib/site-host";
import pageDates from "../data/page-dates.json";

const PAGE_DATES: Record<string, string> = pageDates;

/**
 * When a static page really last changed, from data/page-dates.json (written
 * by scripts/update-page-dates.mjs from git history before each build).
 * A route missing from that file falls back to the build date with a
 * warning: run `node scripts/update-page-dates.mjs` and commit the JSON.
 */
function pageDate(route: string): Date {
  const date = PAGE_DATES[route];
  if (date) return new Date(date);
  console.warn(`[sitemap] no date for ${route} in data/page-dates.json; using build date`);
  return new Date();
}

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/**
 * Static Swansea pages: [route, changeFrequency, priority].
 * /pay and /booking are left out on purpose (transactional, not landing pages).
 */
const STATIC_PAGES: [string, Freq, number][] = [
  ["/",                         "weekly",  1.0],
  ["/photobooths",              "monthly", 0.9],
  ["/packages",                 "monthly", 0.9],
  ["/events",                   "monthly", 0.8],
  ["/events/weddings",          "monthly", 0.9],
  ["/events/corporate",         "monthly", 0.9],
  ["/events/proms",             "monthly", 0.8],
  ["/events/graduations",       "monthly", 0.8],
  ["/events/year-6-leavers",    "monthly", 0.7],
  ["/events/birthdays",         "monthly", 0.8],
  ["/events/18th-birthday",     "monthly", 0.8],
  ["/events/21st-birthday",     "monthly", 0.8],
  ["/events/rugby-club-presentation-nights", "monthly", 0.7],
  ["/events/christenings-and-communions",    "monthly", 0.7],
  ["/events/eid",               "monthly", 0.7],
  ["/events/summer-parties",    "monthly", 0.7],
  ["/events/engagement-parties", "monthly", 0.7],
  ["/events/christmas-parties", "monthly", 0.8],
  ["/events/brand-activations", "monthly", 0.7],
  ["/event-managers",           "monthly", 0.9],
  ["/photo-booth-hire-south-wales",       "monthly", 0.8],
  ["/photo-booth-hire-gower",             "monthly", 0.8],
  ["/photo-booth-hire-neath-port-talbot", "monthly", 0.8],
  ["/photo-booth-hire-llanelli",          "monthly", 0.8],
  ["/photo-booth-hire-bridgend",          "monthly", 0.8],
  ["/gallery",                  "weekly",  0.7],
  ["/about",                    "monthly", 0.6],
  ["/faq",                      "monthly", 0.7],
  ["/contact",                  "monthly", 0.6],
  ["/how-it-works",             "monthly", 0.6],
  ["/backdrop",                 "monthly", 0.5],
  ["/quickquote",               "monthly", 0.8],
];

/**
 * Both domains are served by this app, so each one needs its own sitemap.
 * A sitemap may only list URLs on the host that serves it — Google ignores
 * cross-domain entries from an unverified sitemap.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = resolveSiteHost((await headers()).get("host"));
  const baseUrl = SWANSEA_HOST;

  const posts = getAllPostMeta();
  const latestPost = getLatestUpdate(posts);

  if (host === CARDIFF_HOST) {
    return [
      {
        url: CARDIFF_HOST,
        lastModified: pageDate("/photo-booth-hire-cardiff"),
        changeFrequency: "monthly",
        priority: 1.0,
      },
    ];
  }

  // Each page carries the date it really last changed. Stamping the build
  // date on every URL tells Google everything changed on every deploy, and
  // it learns to ignore lastmod. Blog posts carry their own `updated` date.
  const staticPages: MetadataRoute.Sitemap = STATIC_PAGES.map(([route, changeFrequency, priority]) => ({
    url: route === "/" ? baseUrl : `${baseUrl}${route}`,
    lastModified: pageDate(route),
    changeFrequency,
    priority,
  }));

  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      // The index changes when its newest post does, or when the page itself does.
      lastModified: new Date(
        Math.max(pageDate("/blog").getTime(), latestPost ? new Date(latestPost).getTime() : 0),
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated),
    changeFrequency: "monthly",
    priority: post.featured ? 0.8 : 0.7,
  }));

  return [...staticPages, ...blogIndex, ...blogPosts];
}

@AGENTS.md

## SEO plan
See docs/seo-plan/. Read checklist.json first and continue from the first item that is not done. Darshan's answers to the brief's [confirm] items are in docs/seo-plan/decisions.md and override the brief; contact details and business facts live in config/site.ts. No offers or discounts anywhere. Push work to a branch, never straight to main: until 8 January 2027 Darshan approves each change before it is merged; after that, blog posts and small SEO fixes that pass every check may be merged.

When adding or changing a page: add new pages to STATIC_PAGES in app/sitemap.ts, then run `npm run build` (or `node scripts/update-page-dates.mjs`) and commit data/page-dates.json with the change, so the sitemap's lastmod stays accurate.

Structured data: build JSON-LD with lib/schema.ts only. A page's FAQs live in its own faqs.ts, used by both the page and its FAQPage schema. Never add aggregateRating or review.
Event pages: add each new one to config/events.ts (it feeds /events, the footer and the homepage) and, if seasonal, to config/seasons.ts. New event pages use app/components/EventLanding.tsx.
Location pages: add each to config/areas.ts (footer, South Wales hub, homepage links) and build on app/components/LocationLanding.tsx.

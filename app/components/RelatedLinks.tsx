import Link from "next/link";
import { eventByHref } from "@/config/events";

/** Pages that are not event pages but are often linked as "related". */
const OTHER_PAGES: Record<string, string> = {
  "/packages": "Packages and prices",
  "/quickquote": "Get a free quote",
  "/photobooths": "Compare our booths",
  "/backdrop": "Backdrops",
};

function titleFor(href: string): string {
  const title = eventByHref(href)?.title ?? OTHER_PAGES[href];
  if (!title) throw new Error(`RelatedLinks: no title for ${href}; add it to config/events.ts or OTHER_PAGES`);
  return title;
}

/** A short row of links to related pages, resolved from config so titles stay in step. */
export default function RelatedLinks({ hrefs, heading = "You might also like" }: { hrefs: string[]; heading?: string }) {
  return (
    <nav aria-label="Related pages" className="mt-8">
      <p className="text-sm mb-3" style={{ color: "var(--color-fg-muted)" }}>{heading}</p>
      <ul className="flex flex-wrap justify-center gap-2 list-none p-0 m-0">
        {hrefs.map((href) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex items-center rounded-full px-4 py-2 text-sm font-bold"
              style={{ color: "var(--color-accent)", background: "rgba(255,145,76,0.08)", boxShadow: "inset 0 0 0 1px rgba(255,145,76,0.22)" }}
            >
              {titleFor(href)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import Link from "next/link";
import { eventByHref } from "@/config/events";
import { areaByHref, HUB_HREF } from "@/config/areas";

/** Pages that are not event pages but are often linked as "related". */
const OTHER_PAGES: Record<string, string> = {
  "/": "Photo Booth Hire Swansea",
  "/packages": "Packages and prices",
  "/quickquote": "Get a free quote",
  "/photobooths": "Compare our booths",
  "/backdrop": "Backdrops",
  "/event-managers": "For event managers",
  [HUB_HREF]: "Photo Booth Hire South Wales",
};

/**
 * A short row of links to related pages, resolved from config so titles stay in step.
 * A page that is not in config/events.ts, config/areas.ts or OTHER_PAGES yet is left out, so a page can
 * list related pages that are still to be built and they appear once they are added.
 */
export default function RelatedLinks({ hrefs, heading = "You might also like" }: { hrefs: string[]; heading?: string }) {
  const links = hrefs.flatMap((href) => {
    const title = eventByHref(href)?.title ?? areaByHref(href)?.title ?? OTHER_PAGES[href];
    return title ? [{ href, title }] : [];
  });
  if (links.length === 0) return null;
  return (
    <nav aria-label="Related pages" className="mt-8">
      <p className="text-sm mb-3" style={{ color: "var(--color-fg-muted)" }}>{heading}</p>
      <ul className="flex flex-wrap justify-center gap-2 list-none p-0 m-0">
        {links.map(({ href, title }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex items-center rounded-full px-4 py-2 text-sm font-bold"
              style={{ color: "var(--color-accent)", background: "rgba(255,145,76,0.08)", boxShadow: "inset 0 0 0 1px rgba(255,145,76,0.22)" }}
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

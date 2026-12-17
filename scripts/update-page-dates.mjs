#!/usr/bin/env node
/**
 * Writes data/page-dates.json: the date each static route last really
 * changed, for the sitemap's <lastmod>.
 *
 * A route's date is the latest git commit touching the files in its folder
 * (page, layout; not child routes) plus any shared content files listed in
 * EXTRA_DEPS. If any of those files has uncommitted changes, it is today,
 * so the JSON is already right when the change is committed.
 *
 * Runs before every build (npm "prebuild"). On a shallow clone (CI and
 * Vercel builds often are) git history cannot be trusted: every file would
 * look as if it changed in the latest commit. Then the committed JSON is
 * kept unchanged. So: commit data/page-dates.json along with page changes.
 *
 * Blog posts are not covered here; they carry their own `updated` date.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const APP = path.join(ROOT, "app");
const OUT = path.join(ROOT, "data", "page-dates.json");

/** Shared files whose content appears on a route, keyed by route. */
const EXTRA_DEPS = {
  "/": ["app/HomeContent.tsx", "lib/pricing.ts", "app/components/PopularNow.tsx", "config/seasons.ts", "config/events.ts", "config/areas.ts"],
  "/events": ["config/events.ts"],
  "/photo-booth-hire-south-wales": ["config/areas.ts"],
  "/packages": ["lib/pricing.ts"],
  "/quickquote": ["lib/pricing.ts", "app/components/PriceCalculator.tsx"],
  "/gallery": ["app/data/gallery-images.ts"],
};

/** Folders that are not pages worth dating. */
const SKIP_DIRS = new Set(["api", "components", "data"]);

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
}

/** Shared page layouts: a page that imports one also depends on it. */
const SHARED_LAYOUTS = ["app/components/EventLanding.tsx", "app/components/LocationLanding.tsx"];

function findRoutes(dir, segments = []) {
  const routes = [];
  const entries = readdirSync(dir);
  if (entries.includes("page.tsx")) {
    routes.push({ route: "/" + segments.join("/"), dir });
  }
  for (const name of entries) {
    const full = path.join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    // Dynamic ([slug]), grouped ((x)) and private (_x) folders are skipped.
    if (SKIP_DIRS.has(name) || /^[[(_]/.test(name)) continue;
    routes.push(...findRoutes(full, [...segments, name]));
  }
  return routes;
}

function filesFor({ route, dir }) {
  // The app root also holds site-wide files (root layout, robots, sitemap,
  // CSS). Those are not homepage content, so the homepage counts only its
  // page plus its EXTRA_DEPS.
  const own = route === "/" ? ["app/page.tsx"] : readdirSync(dir)
    .map((name) => path.join(dir, name))
    .filter((full) => statSync(full).isFile())
    .map((full) => path.relative(ROOT, full));
  const extra = (EXTRA_DEPS[route] ?? []).filter((f) => existsSync(path.join(ROOT, f)));
  // Pages built on a shared layout also change when that layout does.
  const page = path.join(ROOT, own.find((f) => f.endsWith("page.tsx")) ?? "");
  const shared = existsSync(page) && statSync(page).isFile()
    ? SHARED_LAYOUTS.filter((f) => readFileSync(page, "utf8").includes(path.basename(f, ".tsx")))
    : [];
  return [...own, ...extra, ...shared];
}

function lastChanged(files) {
  const dirty = git(["status", "--porcelain", "--", ...files]);
  if (dirty) return new Date().toISOString().slice(0, 10);
  const iso = git(["log", "-1", "--format=%cI", "--", ...files]);
  // Commit dates carry the committer's offset; use UTC like the dirty case
  // above so a route's date doesn't flip by a day across timezones.
  return iso ? new Date(iso).toISOString().slice(0, 10) : null;
}

function main() {
  let shallow;
  try {
    shallow = git(["rev-parse", "--is-shallow-repository"]) === "true";
  } catch {
    console.log("[page-dates] git not available; keeping committed data/page-dates.json");
    return;
  }
  if (shallow) {
    console.log("[page-dates] shallow clone; keeping committed data/page-dates.json");
    return;
  }

  const dates = {};
  for (const r of findRoutes(APP).sort((a, b) => a.route.localeCompare(b.route))) {
    const date = lastChanged(filesFor(r));
    if (date) dates[r.route] = date;
  }

  const next = JSON.stringify(dates, null, 2) + "\n";
  const prev = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
  if (next !== prev) {
    writeFileSync(OUT, next);
    console.log(`[page-dates] updated data/page-dates.json (${Object.keys(dates).length} routes)`);
  } else {
    console.log("[page-dates] data/page-dates.json is up to date");
  }
}

main();

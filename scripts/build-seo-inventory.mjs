#!/usr/bin/env node
// Builds the seo-audit/*.csv deliverables by reconciling:
//   seo-audit/raw/gsc-*.csv                    Search Console exports (Dec 7 2026)
//   seo-audit/raw/baseline-production-crawl.json  production crawl BEFORE fixes
//   seo-audit/raw/after-local-crawl.json          crawl of the fixed build
// Usage: node scripts/build-seo-inventory.mjs
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "seo-audit");
const raw = (f) => path.join(dir, "raw", f);
const ORIGIN = "https://trysarion.com";

const readCsv = (f) => {
  if (!fs.existsSync(raw(f))) return [];
  const [head, ...rows] = fs.readFileSync(raw(f), "utf8").trim().split(/\r?\n/);
  const keys = head.split(",");
  return rows.map((r) => Object.fromEntries(r.split(",").map((v, i) => [keys[i], v])));
};
const before = JSON.parse(fs.readFileSync(raw("baseline-production-crawl.json"), "utf8"));
const after = JSON.parse(fs.readFileSync(raw("after-local-crawl.json"), "utf8"));
const bMap = new Map(before.pages.map((p) => [p.path, p]));
const aMap = new Map(after.pages.map((p) => [p.path, p]));
const bSitemap = new Set(before.sitemap.urls.map((u) => new URL(u).pathname.replace(/(.)\/$/, "$1")));
const aSitemap = new Set(after.sitemap.urls.map((u) => new URL(u).pathname.replace(/(.)\/$/, "$1")));

const gsc = new Map();
for (const [file, status] of [
  ["gsc-crawled-not-indexed.csv", "Crawled - currently not indexed"],
  ["gsc-page-with-redirect.csv", "Page with redirect"],
  ["gsc-alternate-canonical.csv", "Alternative page with proper canonical tag"],
]) {
  for (const r of readCsv(file)) gsc.set(r.url, { status, lastCrawled: r.last_crawled });
}

// Post-fix behaviour of URLs that are not crawlable pages any more (verified with curl on the local build).
const AFTER_OVERRIDES = {
  "/blog/category/project-management": { status: "404", note: "0 posts — archive removed" },
  "/blog/category/productivity": { status: "404", note: "0 posts — archive removed" },
  "/blog/category/ai": { status: "404", note: "0 posts — archive removed" },
  "/resources/playbooks": { status: "404", note: "0 live resources — hub removed" },
  "/resources/calculators": { status: "308 -> /tools", note: "calculators live at /tools" },
};

function pageType(p) {
  if (p === "/") return "Homepage";
  if (/^\/(agency-crm|client-portal|project-management-for-agencies|agency-invoicing|client-management-software|agency-operations)$/.test(p)) return "Commercial hub";
  if (p === "/features") return "Feature index";
  if (p.startsWith("/features/")) return "Feature page";
  if (p === "/solutions") return "Solutions index";
  if (p.startsWith("/solutions/")) return "Industry solution";
  if (p === "/tools") return "Tools index";
  if (p.startsWith("/tools/")) return "Calculator tool";
  if (p === "/compare") return "Comparison index";
  if (p.startsWith("/compare/")) return "Comparison";
  if (p === "/resources") return "Resources index";
  if (/^\/resources\/[^/]+$/.test(p)) return "Resource category hub";
  if (p.startsWith("/resources/")) return "Resource";
  if (p === "/blog" || p.startsWith("/blog?")) return "Blog index";
  if (p.startsWith("/blog/category/")) return "Blog category archive";
  if (p.startsWith("/blog/tag/")) return "Blog tag archive";
  if (p.startsWith("/blog/author/")) return "Blog author archive";
  if (p.startsWith("/blog/")) return "Blog post";
  if (/\.(xml|woff2?|png)$|opengraph-image/.test(p)) return "Non-HTML asset";
  if (["/privacy", "/terms"].includes(p)) return "Legal";
  if (["/search", "/scorecard/assessment", "/links"].includes(p)) return "Utility";
  return "Company / marketing page";
}

function diagnose(p, b, a, g) {
  const t = pageType(p);
  const crawledJul = g?.lastCrawled?.startsWith("2026-07");
  const recrawl = crawledJul ? " Not recrawled since July: sitemap lastmod was a build timestamp on 85 URLs, so Google had no reliable change signal." : "";
  if (g?.status === "Page with redirect")
    return ["Correct 301/308 host/protocol redirect to https://trysarion.com/ (verified).", "None — redirect sources are meant to be excluded. Do NOT click Validate fix for these.", "Intentionally excluded (redirect)"];
  if (g?.status === "Alternative page with proper canonical tag") {
    if (p.includes("?ref=") && p.startsWith("/scorecard"))
      return ["Internal ScorecardLink/ScorecardBanner components appended ?ref=<placement>, creating a crawlable duplicate.", "Links now point to /scorecard; placement recorded via click event + sessionStorage. Canonical already correct.", "Intentionally excluded (duplicate, canonicalised)"];
    return ["External/legacy variant (tracking param or www host) correctly canonicalised to the clean URL.", "None — Google is honouring the canonical. Do NOT validate.", "Intentionally excluded (duplicate, canonicalised)"];
  }
  if (t === "Non-HTML asset") return ["Not an HTML page (image/font/feed). Google lists every fetched resource.", "None.", "Intentionally excluded (not a page)"];
  if (AFTER_OVERRIDES[p]?.status === "404") return [`Empty archive rendered “No articles/resources here yet” with HTTP 200 and was in the sitemap — soft-404 pattern. ${AFTER_OVERRIDES[p].note}.`, "Route now returns 404 (generateStaticParams + dynamicParams=false + notFound) and is removed from sitemap and hub links. Returns automatically when content is published.", "Intentionally excluded (404, no content)"];
  if (p === "/resources/calculators") return ["Empty category hub (“nothing here yet”) duplicating the purpose of /tools.", "Permanent 308 to /tools; removed from sitemap and resource hub.", "Intentionally excluded (redirect)"];
  if (t === "Blog tag archive") return ["Tag archives are near-duplicate subsets of category archives (82–92% 5-gram containment); 11 posts generated 14 tag URLs. Title/canonical were streamed into <body> (dynamic route).", "noindex,follow; removed from sitemap; metadata now in <head>.", "Intentionally excluded (noindex)"];
  if (p === "/search") return ["Search results page; noindex since Sep 9 2026 (intentional). GSC status predates that.", "None — will move to 'Excluded by noindex' on recrawl.", "Intentionally excluded (noindex)"];
  if (p === "/scorecard/assessment") return ["Interactive quiz step; intentional noindex,follow. Most likely the single 'Excluded by noindex tag' URL.", "None — the indexable entry point is /scorecard.", "Intentionally excluded (noindex)"];
  if (p.startsWith("/blog?page=")) return ["Paginated page 2 was canonicalised to /blog (hides posts only listed on page 2) and its metadata was streamed into <body>.", "Self-referencing canonical, 'Page 2' title, metadata in <head>; out-of-range pages now 404.", "Indexable — awaiting recrawl"];
  if (t === "Blog index" || t === "Blog category archive" || t === "Blog author archive")
    return [`Dynamic route (reads searchParams): <title>, canonical, description and robots were streamed into <body> (~21 KB after </head>). Listing pages are largely post excerpts duplicated elsewhere.${recrawl}`, "htmlLimitedBots:/.*/ puts metadata in <head>; descriptive titles/descriptions; out-of-range ?page= 404; genuine lastmod from newest post.", "Indexable — awaiting recrawl"];
  if (t === "Feature page" || t === "Feature index")
    return ["Keyword cannibalisation: since Oct 6 (commit 9a813fa) commercial hubs target the same head terms (e.g. 'Agency Invoicing Software' vs 'Agency Invoicing Software & Invoice Tracking') and took over the sitewide nav/footer links.", "Retitled to module-level intent (no head-term overlap); bidirectional links hub<->feature plus resource/tool links; lastmod 2026-12-07.", "Indexable — awaiting recrawl"];
  if (t === "Commercial hub") return ["Created Oct 6 2026 overlapping /features/* intents.", "Owns head terms; added contextual Related pages block (blog, tools, comparisons, solutions).", g ? "Indexable — awaiting recrawl" : "Indexable (GSC status not in supplied exports)"];
  if (t === "Industry solution") return [`Technically clean (200, self-canonical, ~1,060–1,330 words of page-specific content; mean Jaccard 0.13 vs siblings). Dropped Nov 14 during the Nov 2026 core update without a recrawl — a value/priority reassessment, compounded by weak internal linking (only /solutions + a few blog posts).${recrawl}`, "Linked from the commercial hubs (highest-authority pages); calculators that cite the industry now linked from it; request indexing after deploy.", "Indexable — awaiting recrawl"];
  if (t === "Calculator tool") return [`Technically clean, ~850–1,000 words + working calculator. Only 1–6 internal links, almost all from /tools (itself footer-only).${recrawl}`, "Now linked from commercial hubs, relevant industry pages and resources (reverse-derived from each tool's own related data).", "Indexable — awaiting recrawl"];
  if (t === "Resource") return [`Technically clean, ~870–1,100 words. 2–7 internal links, mainly from its category hub.${recrawl}`, "Linked from feature pages and from calculators that cite it.", "Indexable — awaiting recrawl"];
  if (t === "Resource category hub") return [`Listing hub whose text is mostly titles/excerpts repeated on /resources (83–91% containment).${recrawl}`, "Descriptive titles/descriptions with counts; empty categories removed. May reasonably remain unindexed — low priority.", "Indexable — awaiting recrawl"];
  if (t === "Blog post") return [`Informational post overlapping new commercial hub FAQs/head terms (e.g. /blog/what-is-agency-crm vs /agency-crm 'What is an agency CRM?').${recrawl}`, "Hubs now link to the post as the in-depth explainer, clarifying roles (post = informational, hub = commercial).", g ? "Indexable — awaiting recrawl" : "Indexable (GSC status not in supplied exports)"];
  if (p === "/free") return [`Lead-capture page for a Claude Code product — topically distant from the agency-software core, 352 words.${recrawl}`, "No change (product decision). Indexable; low priority.", "Indexable — awaiting recrawl"];
  return ["No defect found.", "Title improved where generic." , g ? "Indexable — awaiting recrawl" : "Indexable (GSC status not in supplied exports)"];
}

const paths = new Set([...bMap.keys(), ...aMap.keys(), ...Object.keys(AFTER_OVERRIDES)]);
for (const u of gsc.keys()) {
  const x = new URL(u);
  if (x.host === "trysarion.com" && x.protocol === "https:") paths.add(x.pathname.replace(/(.)\/$/, "$1") + x.search);
}

const q = (v) => {
  const s = v === undefined || v === null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const write = (file, header, rows) => {
  fs.writeFileSync(path.join(dir, file), [header.join(","), ...rows.map((r) => r.map(q).join(","))].join("\n") + "\n");
  console.log(`${file}: ${rows.length} rows`);
};

const inventory = [];
const comparison = [];
const excluded = [];
const priority = [];
const gscFor = (p) => gsc.get(ORIGIN + p) ?? (p === "/" ? gsc.get(ORIGIN + "/") : undefined);

for (const p of [...paths].sort()) {
  const b = bMap.get(p);
  const a = aMap.get(p);
  const g = gscFor(p);
  let [cause, fix, eligibility] = diagnose(p, b, a, g);
  // Only URLs Google reported as not indexed are "awaiting recrawl"; for the rest
  // we have no URL-level evidence (the Indexed export was not supplied).
  if (!g && eligibility === "Indexable — awaiting recrawl") eligibility = "Indexable (GSC status not in supplied exports)";
  const afterStatus = AFTER_OVERRIDES[p]?.status ?? (a ? String(a.status) : p.includes("?") ? "200 (param variant)" : "n/a");
  const verification = a?.status === 200
    ? `200; canonical ${a.canonical || "—"}; ${a.noindex ? "noindex" : "indexable"}; ${a.inSitemap ? "in sitemap" : "not in sitemap"}; ${a.inlinksAll} internal links (${a.inlinksContextual} contextual)`
    : afterStatus;
  inventory.push([
    ORIGIN + p, pageType(p), b?.status ?? "", afterStatus, a?.redirectChain || AFTER_OVERRIDES[p]?.status?.replace(/^\d+ -> /, "") || "",
    bSitemap.has(p) ? "yes" : "no", aSitemap.has(p) ? "yes" : "no", a?.robotsBlocked || b?.robotsBlocked ? "blocked" : "allowed",
    a?.metaRobots ?? b?.metaRobots ?? "", a?.xRobotsTag ?? "", a?.canonical ?? b?.canonical ?? "", g?.status?.startsWith("Alternative") ? "Other (see GSC)" : "not exported",
    a?.title ?? b?.title ?? "", a?.description ?? b?.description ?? "", a?.h1 ?? b?.h1 ?? "", a ? `${a.words} words in <main>` : "",
    a?.inlinksAll ?? "", a?.inlinksContextual ?? "", g?.status ?? "Not in supplied exports", g?.lastCrawled ?? "", eligibility, cause, fix, verification,
  ]);
  comparison.push([ORIGIN + p, b?.status ?? "", afterStatus, b?.title ?? "", a?.title ?? "", b?.canonical ?? "", a?.canonical ?? "",
    b?.noindex ? "noindex" : b ? "index" : "", a?.noindex ? "noindex" : a ? "index" : "", bSitemap.has(p) ? "yes" : "no", aSitemap.has(p) ? "yes" : "no",
    b?.inlinksAll ?? "", a?.inlinksAll ?? "", b?.inlinksContextual ?? "", a?.inlinksContextual ?? "",
    b ? (b.title && before.issues.every((i) => i.path !== p || i.check !== "title-missing") ? "head" : "body (streamed)") : "", a ? "head" : ""]);
  if (eligibility.startsWith("Intentionally")) excluded.push([ORIGIN + p, pageType(p), afterStatus, eligibility.replace("Intentionally excluded ", ""), cause, g?.status ?? ""]);
}

// GSC URLs on non-canonical hosts/protocols (http://, www.) — not crawlable paths of the apex site.
for (const [u, g] of gsc) {
  const x = new URL(u);
  if (x.host === "trysarion.com" && x.protocol === "https:") continue;
  const [cause, fix, eligibility] = diagnose(x.pathname, undefined, undefined, g);
  const target = `${ORIGIN}${x.pathname === "/" ? "/" : x.pathname}`;
  inventory.push([u, "Host/protocol variant", "301/308", "301/308", target, "no", "no", "allowed", "", "", "", g.status.startsWith("Alternative") ? target : "", "", "", "", "",
    "", "", g.status, g.lastCrawled, eligibility, cause, fix, `redirects to ${target} (verified with curl)`]);
  comparison.push([u, "301/308", "301/308", "", "", "", "", "", "", "no", "no", "", "", "", "", "", ""]);
  excluded.push([u, "Host/protocol variant", "301/308", eligibility.replace("Intentionally excluded ", ""), cause, g.status]);
}

// Priority: (1) previously indexed/known commercial+content pages that GSC lists as CNI, (2) remaining high-value commercial pages, (3) rest.
const rank = (p, g) => {
  const t = pageType(p);
  if (["Commercial hub", "Homepage", "Feature index"].includes(t)) return 1;
  if (g?.status === "Crawled - currently not indexed" && ["Industry solution", "Feature page", "Calculator tool", "Blog post"].includes(t)) return 1;
  if (["Feature page", "Comparison", "Industry solution", "Calculator tool"].includes(t) || ["/pricing", "/solutions", "/tools", "/compare"].includes(p)) return 2;
  return 3;
};
for (const a of after.pages.filter((x) => x.status === 200 && !x.noindex && x.inSitemap)) {
  const g = gscFor(a.path);
  priority.push([rank(a.path, g), ORIGIN + a.path, pageType(a.path), g?.status ?? "Not in supplied exports", g?.lastCrawled ?? "",
    rank(a.path, g) === 1 ? "Request indexing (URL Inspection) after deploy" : "Rely on sitemap resubmission; inspect if still excluded after 3 weeks"]);
}
priority.sort((x, y) => x[0] - y[0] || String(x[1]).localeCompare(String(y[1])));

write("url-inventory.csv", ["url", "page_type", "http_status_before", "http_status_after", "redirect_destination", "in_sitemap_before", "in_sitemap_after", "robots_txt",
  "meta_robots", "x_robots_tag", "declared_canonical", "google_selected_canonical", "title", "meta_description", "h1", "rendered_content", "internal_inlinks", "contextual_inlinks",
  "gsc_status_2026_12_07", "gsc_last_crawled", "indexing_eligibility", "root_cause", "fix_applied", "verification_local_build"], inventory);
write("before-after-comparison.csv", ["url", "status_before", "status_after", "title_before", "title_after", "canonical_before", "canonical_after", "robots_before", "robots_after",
  "sitemap_before", "sitemap_after", "inlinks_before", "inlinks_after", "contextual_inlinks_before", "contextual_inlinks_after", "title_location_before", "title_location_after"], comparison);
write("excluded-urls-with-reasons.csv", ["url", "page_type", "status_after", "exclusion_type", "reason", "gsc_status"], excluded);
write("priority-indexing-urls.csv", ["priority", "url", "page_type", "gsc_status_2026_12_07", "gsc_last_crawled", "action"], priority);

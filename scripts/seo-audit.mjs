#!/usr/bin/env node
// Rendered-HTML SEO audit. Crawls a running site (production, preview, or a
// local `next start`) starting from its sitemap + homepage and checks what a
// crawler actually receives — not what the source code intends.
//
// Usage:
//   node scripts/seo-audit.mjs [baseUrl] [--canonical-origin=https://trysarion.com]
//        [--out=seo-audit/crawl.json] [--max=600] [--strict]
//
// Exit code is non-zero when any CRITICAL check fails, so this can gate deploys.
// No content-length thresholds are used to fail a page: "empty" means the page
// has no H1 and essentially no body text, i.e. a broken render, not a short page.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split("=").slice(1).join("=") : dflt;
};
const BASE = (args.find((a) => !a.startsWith("--")) ?? "https://trysarion.com").replace(/\/$/, "");
const CANONICAL_ORIGIN = flag("canonical-origin", "https://trysarion.com").replace(/\/$/, "");
const OUT = flag("out", "");
const MAX = Number(flag("max", "600"));
const CONCURRENCY = Number(flag("concurrency", "6"));
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html) SarionSEOAudit/1.0";

// Paths that must never be crawlable/indexable on the marketing host.
const PRIVATE_PREFIXES = [
  "/dashboard", "/clients", "/projects", "/invoices", "/team", "/settings", "/portal/",
  "/login", "/signup", "/forgot-password", "/reset-password", "/checkout", "/p/", "/api/",
  "/scorecard/results/", "/scorecard/report/",
];
// Public pages that are intentionally noindex. Kept explicit so an accidental
// noindex anywhere else fails the audit. Exact paths, or prefixes ending in "/".
//   /search, /links          utility pages with no standalone search value
//   /scorecard/assessment    interactive quiz step (the /scorecard landing is indexable)
//   /blog/tag/               tag archives duplicate category archives (82–92% overlap)
const INTENTIONAL_NOINDEX = ["/search", "/links", "/scorecard/assessment", "/blog/tag/"];
const isIntentionalNoindex = (p) => INTENTIONAL_NOINDEX.some((x) => (x.endsWith("/") ? p.startsWith(x) : p === x));

const toCanonical = (u) => {
  const url = new URL(u, BASE);
  return CANONICAL_ORIGIN + url.pathname.replace(/\/$/, "") + url.search || CANONICAL_ORIGIN + "/";
};
const pathOf = (u) => {
  const p = new URL(u, BASE).pathname;
  return p.length > 1 ? p.replace(/\/$/, "") : "/";
};

async function fetchRaw(url) {
  const started = Date.now();
  const res = await fetch(url, { redirect: "manual", headers: { "user-agent": UA } });
  const body = res.status >= 300 && res.status < 400 ? "" : await res.text();
  return { status: res.status, headers: res.headers, body, ms: Date.now() - started };
}

async function followChain(url, limit = 6) {
  const chain = [];
  let current = url;
  for (let i = 0; i < limit; i++) {
    const r = await fetchRaw(current);
    chain.push({ url: current, status: r.status });
    if (r.status >= 300 && r.status < 400) {
      current = new URL(r.headers.get("location"), current).toString();
      if (chain.some((c) => c.url === current)) return { chain, loop: true, final: r };
      continue;
    }
    return { chain, loop: false, final: r };
  }
  return { chain, loop: false, tooLong: true, final: null };
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3] ?? "") : null;
};
const metaTags = (html) => [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
const metaContent = (html, key, val) => {
  const t = metaTags(html).filter((m) => (attr(m, key) ?? "").toLowerCase() === val);
  return t.map((m) => attr(m, "content"));
};
const stripTags = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

function parse(html) {
  const head = html.split(/<\/head>/i)[0] ?? "";
  const titles = [...head.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => stripTags(m[1]));
  const canonicals = [...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)].map((m) => attr(m[0], "href"));
  const robots = [...metaContent(html, "name", "robots"), ...metaContent(html, "name", "googlebot")].filter(Boolean);
  const description = metaContent(html, "name", "description");
  const ogTitle = metaContent(html, "property", "og:title")[0] ?? null;
  const ogImage = metaContent(html, "property", "og:image")[0] ?? null;
  const twitterCard = metaContent(html, "name", "twitter:card")[0] ?? null;
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<template[\s\S]*?<\/template>/gi, " ");
  const main = body.match(/<main[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? body;
  const mainNoChrome = main.replace(/<nav[\s\S]*?<\/nav>/gi, " ").replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  const words = stripTags(mainNoChrome).split(" ").filter((w) => /[a-z0-9]/i.test(w)).length;
  const links = [...body.matchAll(/<a\b[^>]*href=("([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
    href: decode(m[2] ?? m[3] ?? ""),
    text: stripTags(m[4]),
    inMain: false,
  }));
  const mainLinks = new Set([...mainNoChrome.matchAll(/<a\b[^>]*href=("([^"]*)"|'([^']*)')/gi)].map((m) => decode(m[2] ?? m[3] ?? "")));
  for (const l of links) l.inMain = mainLinks.has(l.href);
  const jsonLd = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const images = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => ({ src: attr(m[0], "src"), alt: attr(m[0], "alt") }));
  const softErrorText = /(page not found|404 — |this page could not be found|something went wrong|application error)/i.test(stripTags(mainNoChrome).slice(0, 600));
  return { titles, canonicals, robots, description, ogTitle, ogImage, twitterCard, h1s, words, links, jsonLd, images, softErrorText };
}

function schemaTypes(blocks) {
  const types = [];
  const errors = [];
  const walk = (n) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (n && typeof n === "object") {
      if (n["@type"]) types.push([].concat(n["@type"]).join("|"));
      Object.values(n).forEach(walk);
    }
  };
  for (const b of blocks) {
    try {
      walk(JSON.parse(b));
    } catch (e) {
      errors.push(String(e.message).slice(0, 120));
    }
  }
  return { types, errors };
}

async function sitemapUrls() {
  const r = await fetchRaw(`${BASE}/sitemap.xml`);
  if (r.status !== 200) return { status: r.status, urls: [], lastmods: [] };
  const locs = [...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const lastmods = [...r.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].trim());
  const wellFormed = r.body.trim().startsWith("<?xml") && /<urlset[\s\S]*<\/urlset>\s*$/.test(r.body.trim());
  return { status: r.status, urls: locs, lastmods, wellFormed };
}

async function robotsRules() {
  const r = await fetchRaw(`${BASE}/robots.txt`);
  const disallow = [];
  let applies = false;
  for (const line of r.body.split(/\r?\n/)) {
    const [k, ...rest] = line.split(":");
    const v = rest.join(":").trim();
    if (/^user-agent$/i.test(k.trim())) applies = v === "*" || /googlebot/i.test(v);
    else if (applies && /^disallow$/i.test(k.trim()) && v) disallow.push(v);
  }
  const sitemapLine = r.body.match(/^sitemap:\s*(.+)$/im)?.[1]?.trim() ?? null;
  return { status: r.status, disallow, sitemapLine, raw: r.body };
}
const blockedBy = (p, rules) => rules.disallow.find((d) => p === d.replace(/\/$/, "") || p.startsWith(d));

async function pool(items, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    }),
  );
  return out;
}

async function main() {
  const robots = await robotsRules();
  const sm = await sitemapUrls();
  const sitemapPaths = new Set(sm.urls.map(pathOf));
  const queue = [...new Set(["/", ...sm.urls.map(pathOf)])];
  const seen = new Set(queue);
  const pages = new Map();
  const inlinks = new Map(); // path -> Set(source paths)
  const brokenLinks = [];

  while (queue.length && pages.size < MAX) {
    const batch = queue.splice(0, CONCURRENCY * 4);
    const results = await pool(batch, async (p) => {
      try {
        const { chain, loop, tooLong, final } = await followChain(BASE + p);
        return { p, chain, loop, tooLong, final };
      } catch (e) {
        return { p, error: String(e) };
      }
    });
    for (const r of results) {
      const rec = { path: r.p, inSitemap: sitemapPaths.has(r.p) };
      pages.set(r.p, rec);
      if (r.error) {
        rec.status = 0;
        rec.error = r.error;
        continue;
      }
      rec.status = r.chain[0].status;
      rec.redirectChain = r.chain.length > 1 ? r.chain.map((c) => `${c.status} ${c.url}`).join(" -> ") : "";
      rec.redirectHops = r.chain.length - 1;
      rec.redirectLoop = r.loop;
      rec.finalStatus = r.final?.status ?? null;
      rec.robotsBlocked = blockedBy(r.p, robots) ?? "";
      if (!r.final || r.final.status !== 200 || r.chain.length > 1) continue;
      const html = r.final.body;
      const xr = r.final.headers.get("x-robots-tag") ?? "";
      const d = parse(html);
      const sd = schemaTypes(d.jsonLd);
      Object.assign(rec, {
        ms: r.final.ms,
        xRobotsTag: xr,
        metaRobots: d.robots.join(" | "),
        noindex: /noindex/i.test(xr) || d.robots.some((x) => /noindex/i.test(x)),
        canonical: d.canonicals.join(" | "),
        canonicalCount: d.canonicals.length,
        title: d.titles[0] ?? "",
        titleCount: d.titles.length,
        description: d.description[0] ?? "",
        h1: d.h1s.join(" | "),
        h1Count: d.h1s.length,
        words: d.words,
        ogTitle: d.ogTitle ?? "",
        ogImage: d.ogImage ?? "",
        twitterCard: d.twitterCard ?? "",
        schemaTypes: [...new Set(sd.types)].join(","),
        schemaErrors: sd.errors.join(";"),
        imagesMissingAlt: d.images.filter((i) => i.alt === null).length,
        softErrorText: d.softErrorText,
        localhostRefs: /localhost:\d+|127\.0\.0\.1|vercel\.app|staging\./i.test(html.replace(/<script[\s\S]*?<\/script>/gi, "")) ,
        mainLinks: 0,
      });
      const outs = new Set();
      for (const l of d.links) {
        if (!l.href || l.href.startsWith("#") || /^(mailto|tel|javascript):/i.test(l.href)) continue;
        let u;
        try {
          u = new URL(l.href, BASE + r.p);
        } catch {
          continue;
        }
        const sameSite = u.origin === BASE || u.origin === CANONICAL_ORIGIN || u.origin === CANONICAL_ORIGIN.replace("https://", "https://www.");
        if (!sameSite) continue;
        if (u.origin !== CANONICAL_ORIGIN && u.origin !== BASE) rec.linksToNonCanonicalHost = (rec.linksToNonCanonicalHost ?? 0) + 1;
        const tp = u.pathname.length > 1 ? u.pathname.replace(/\/$/, "") : "/";
        if (/\.(xml|png|jpe?g|webp|svg|pdf|zip|ico|txt|json|mp4|woff2?)$/i.test(tp)) continue;
        if (l.inMain) rec.mainLinks++;
        outs.add(tp);
        if (u.search && !/^\?(page=\d+)?$/.test(u.search)) rec.paramLinks = [...new Set([...(rec.paramLinks ?? []), tp + u.search])];
        if (!inlinks.has(tp)) inlinks.set(tp, { all: new Set(), main: new Set() });
        inlinks.get(tp).all.add(r.p);
        if (l.inMain) inlinks.get(tp).main.add(r.p);
        if (!seen.has(tp) && !blockedBy(tp, robots) && !PRIVATE_PREFIXES.some((x) => tp.startsWith(x))) {
          seen.add(tp);
          queue.push(tp);
        }
      }
      rec.outlinks = outs.size;
    }
  }

  // Post-pass checks.
  const issues = [];
  const add = (severity, check, p, detail = "") => issues.push({ severity, check, path: p, detail });
  if (robots.status !== 200) add("critical", "robots-missing", "/robots.txt", String(robots.status));
  if (robots.sitemapLine !== `${CANONICAL_ORIGIN}/sitemap.xml`) add("critical", "robots-sitemap-line", "/robots.txt", String(robots.sitemapLine));
  if (robots.disallow.includes("/")) add("critical", "robots-disallow-all", "/robots.txt");
  if (sm.status !== 200) add("critical", "sitemap-missing", "/sitemap.xml", String(sm.status));
  if (sm.status === 200 && !sm.wellFormed) add("critical", "sitemap-malformed", "/sitemap.xml");
  for (const u of sm.urls) if (!u.startsWith(CANONICAL_ORIGIN + "/") && u !== CANONICAL_ORIGIN) add("critical", "sitemap-wrong-origin", u);
  const dupSm = sm.urls.filter((u, i) => sm.urls.indexOf(u) !== i);
  for (const u of dupSm) add("major", "sitemap-duplicate", u);

  const titleMap = new Map();
  const descMap = new Map();
  for (const [p, r] of pages) {
    const internal = !r.inSitemap;
    if (r.status === 0) add("critical", "fetch-error", p, r.error);
    if (r.inSitemap && r.status !== 200) add("critical", "sitemap-non-200", p, `${r.status} ${r.redirectChain ?? ""}`);
    if (r.redirectLoop) add("critical", "redirect-loop", p, r.redirectChain);
    if ((r.redirectHops ?? 0) > 1) add("major", "redirect-chain", p, r.redirectChain);
    if (r.finalStatus && r.finalStatus >= 400 && (inlinks.get(p)?.all.size ?? 0) > 0)
      add("critical", "broken-internal-link", p, `${r.finalStatus}; linked from ${[...inlinks.get(p).all].slice(0, 5).join(", ")}`);
    if (r.status >= 300 && r.status < 400 && (inlinks.get(p)?.all.size ?? 0) > 0 && !PRIVATE_PREFIXES.some((x) => p.startsWith(x)))
      add("minor", "internal-link-to-redirect", p, `${r.redirectChain}; linked from ${[...inlinks.get(p).all].slice(0, 5).join(", ")}`);
    if (r.status !== 200 || r.redirectHops) continue;
    if (r.inSitemap && r.robotsBlocked) add("critical", "sitemap-url-robots-blocked", p, r.robotsBlocked);
    if (r.noindex && !isIntentionalNoindex(p)) add("critical", "unexpected-noindex", p, `${r.metaRobots} ${r.xRobotsTag}`);
    if (r.noindex && r.inSitemap) add("critical", "sitemap-url-noindex", p);
    if (!r.noindex) {
      const expected = p === "/" ? CANONICAL_ORIGIN : CANONICAL_ORIGIN + p;
      const canon = (r.canonical ?? "").replace(/\/$/, "") || "";
      if (r.canonicalCount === 0) add("critical", "canonical-missing", p);
      else if (r.canonicalCount > 1) add("critical", "canonical-multiple", p, r.canonical);
      else if (canon !== expected.replace(/\/$/, "")) add(r.inSitemap ? "critical" : "major", "canonical-mismatch", p, r.canonical);
      if (!r.title) add("critical", "title-missing", p);
      if (r.titleCount > 1) add("major", "title-multiple", p);
      if (!r.description) add("major", "description-missing", p);
      if (r.h1Count === 0) add("major", "h1-missing", p);
      if (r.h1Count > 1) add("minor", "h1-multiple", p, r.h1);
      if (r.h1Count === 0 && r.words < 40) add("critical", "empty-render", p, `${r.words} words`);
      if (r.softErrorText) add("critical", "soft-404-text", p);
      if (r.schemaErrors) add("critical", "jsonld-invalid", p, r.schemaErrors);
      if (!r.ogTitle) add("minor", "og-missing", p);
      if (r.localhostRefs) add("critical", "non-production-host-reference", p);
      if (r.title) titleMap.set(r.title, [...(titleMap.get(r.title) ?? []), p]);
      if (r.description) descMap.set(r.description, [...(descMap.get(r.description) ?? []), p]);
      if (!r.inSitemap && !internal) add("minor", "not-in-sitemap", p);
      if (!r.inSitemap && !PRIVATE_PREFIXES.some((x) => p.startsWith(x)) && p !== "/") add("major", "indexable-not-in-sitemap", p);
      const inl = inlinks.get(p);
      if (r.inSitemap && p !== "/" && (!inl || inl.all.size === 0)) add("major", "orphan", p, "no internal links found by crawler");
      if (r.paramLinks?.length) add("minor", "links-with-tracking-params", p, r.paramLinks.slice(0, 4).join(", "));
    }
  }
  for (const [t, ps] of titleMap) if (ps.length > 1) add("major", "duplicate-title", ps.join(", "), t);
  for (const [t, ps] of descMap) if (ps.length > 1) add("major", "duplicate-description", ps.join(", "), t.slice(0, 80));

  const summary = {
    base: BASE,
    crawledAt: new Date().toISOString(),
    pages: pages.size,
    sitemapUrls: sm.urls.length,
    critical: issues.filter((i) => i.severity === "critical").length,
    major: issues.filter((i) => i.severity === "major").length,
    minor: issues.filter((i) => i.severity === "minor").length,
  };
  for (const [p, r] of pages) {
    r.inlinksAll = inlinks.get(p)?.all.size ?? 0;
    r.inlinksContextual = inlinks.get(p)?.main.size ?? 0;
  }
  if (OUT) {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify({ summary, robots, sitemap: { ...sm, urls: sm.urls }, pages: [...pages.values()], issues }, null, 2));
  }
  console.log(JSON.stringify(summary));
  const byCheck = {};
  for (const i of issues) byCheck[`${i.severity}:${i.check}`] = (byCheck[`${i.severity}:${i.check}`] ?? 0) + 1;
  console.table(byCheck);
  for (const i of issues.filter((x) => x.severity === "critical").slice(0, 60)) console.log(`CRITICAL ${i.check} ${i.path} ${i.detail}`);
  if (summary.critical > 0 || (args.includes("--strict") && summary.major > 0)) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});

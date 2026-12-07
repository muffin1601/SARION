# 01 — SEO Audit: trysarion.com (7 Dec 2026)

## Scope and method

| Source | What it gave us |
|---|---|
| Search Console exports (root `*.xlsx`, converted to `raw/gsc-*.csv`) | URL lists + 90-day trend for **Crawled – currently not indexed (51)**, **Page with redirect (3)**, **Alternative page with proper canonical tag (3)** |
| Production crawl, 7 Dec (`raw/baseline-production-crawl.json`) | Rendered-HTML state of all 132 reachable URLs, using a Googlebot user agent |
| Git history, Jun–Dec 2026 | Every change to robots, sitemap, metadata, navigation, routes |
| Content similarity (4/5-gram shingles across all pages) | Duplicate and near-duplicate measurement |
| Post-fix crawl of a production build (`raw/after-local-crawl.json`) | Verification |

**Not available:** the Indexed (65), Blocked by robots.txt (3), Soft 404 (1) and Excluded by noindex (1) URL lists were not exported. Findings for those are inferred and marked as such.

**Stack:** Next.js 15.5.27 App Router monorepo. `apps/marketing` serves trysarion.com on Vercel; `apps/app` serves app.trysarion.com. Page code lives in the root `src/`, and the `apps/*` routes are generated re-exports.

## Baseline state (production, before fixes)

| Check | Result |
|---|---|
| Sitemap URLs | 131, all HTTP 200, all self-canonical |
| Non-200 / redirect chains / loops | 0 |
| robots.txt | Valid. Private app paths blocked; public pages allowed. Non-standard `Host:` line |
| app.trysarion.com | `Disallow: /` plus `X-Robots-Tag: noindex` — correct for a private app |
| www / http | Single 301/308 hop to `https://trysarion.com/` — correct |
| **`<title>` / canonical / robots meta in `<body>` instead of `<head>`** | **26 pages** (blog index, 8 categories, 14 tags, 3 authors) |
| **Empty archive pages in sitemap** | **5** (`/blog/category/{ai,productivity,project-management}`, `/resources/{calculators,playbooks}`) |
| **Sitemap `lastmod` = build time** | **85 of 131** URLs stamped `2026-10-08T11:55:52Z` |
| **Duplicate-intent pages** | 4 `/features/*` pages vs 4 commercial hubs targeting the same head terms |
| Tag archives | 14 URLs for 11 posts, 82–92% content containment with category/blog listings |
| Internal links carrying `?ref=` | Scorecard CTAs on several pages |
| Paginated `/blog?page=2` | Canonicalised to `/blog`; out-of-range `?page=N` returned 200 with duplicate content |
| Structured data | Valid JSON-LD on all pages (Organization/WebSite graph sitewide; SoftwareApplication, BreadcrumbList, FAQPage, BlogPosting, ItemList where relevant); no parse errors |

## What is *not* wrong

These were checked and ruled out, so they are not the cause:

- No accidental `noindex` and no `X-Robots-Tag` on public pages
- No canonical pointing to a different page
- No robots.txt block on public content
- No empty server-rendered shells: every page has its H1 and body copy in raw HTML
- Template families are **not** textual duplicates. Mean Jaccard similarity: solutions 0.13, tools 0.13, resources 0.08, features vs hubs 0.02. Content is specific and honest (it states product limitations openly).
- No deployment after 8 Oct 2026. The live sitemap's build timestamp matches commit `0527542`.

See `02-ROOT-CAUSE-ANALYSIS.md` for causes and `url-inventory.csv` for per-URL detail.

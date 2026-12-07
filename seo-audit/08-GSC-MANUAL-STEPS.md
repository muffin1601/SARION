# 08 — Google Search Console: Manual Recovery Steps

Authenticated Search Console access wasn't available, so these steps are for the site owner. Do them **after** the deploy in `09-DEPLOYMENT-AND-ROLLBACK.md` is live and `npm run seo:audit:production` passes.

## Day 0: right after deploy

1. **Export the missing lists first** (Pages → each reason → Export). They will close the 5 unresolved URLs:
   - Indexed pages (65)
   - Blocked by robots.txt (3)
   - Soft 404 (1)
   - Excluded by noindex tag (1)

   Save them into the repo root like today's files; `node scripts/build-seo-inventory.mjs` will need a small extension to read them.
2. **Resubmit the sitemap:** Sitemaps → `https://trysarion.com/sitemap.xml` → Submit. Expect **112 discovered URLs**.
3. **Inspect and request indexing, Priority 1 only.** That's 31 URLs, listed in `priority-indexing-urls.csv` where `priority = 1`. The daily quota is roughly 10–12 per property, so spread them over 3 days. For each URL:
   - URL Inspection → **Test live URL**
   - Check **Page indexing: "Page can be indexed"**, **User-declared canonical = the URL itself**, and **Crawl allowed: Yes**
   - **View tested page → HTML**: confirm `<title>` and `<link rel="canonical">` appear *before* `</head>`
   - Click **Request indexing**, **once**. Re-requesting an unchanged URL does nothing.
4. **Do not** use the Indexing API. It only supports JobPosting/BroadcastEvent pages.

## Validation buttons: click only these

| Report | Validate? | Why |
|---|---|---|
| Soft 404 | **Yes**, after deploy | Empty archives now 404/redirect |
| Crawled – currently not indexed | **Yes**, once Priority 1 URLs show improved live tests | Content and links changed. This is a quality signal, so validation may still "fail" for some pages; that's not a technical failure |
| Page with redirect | **No** | Redirects are correct. Validation will always "fail" |
| Alternative page with proper canonical | **No** | Canonicalisation is correct |
| Excluded by noindex | **No** | Intentional (`/scorecard/assessment`, `/search`, tag archives) |
| Blocked by robots.txt | **No** unless the export shows a *public marketing* URL | Legacy app paths are intentionally blocked |

## Expected GSC movement (these will look like regressions but aren't)

- **Excluded by noindex** rises by about 15: the 14 tag archives plus `/search`.
- **Not found (404)** shows 4–5: the empty archives.
- **Page with redirect** gains `/resources/calculators`.

## Weekly monitoring (about 15 minutes, every Monday)

1. Run `npm run seo:audit:production`. It must exit 0.
2. Pages report: note Indexed / CNI / Discovered counts in a running log.
3. Performance → Pages: impressions for `/agency-crm`, `/client-portal`, `/agency-invoicing`, `/project-management-for-agencies`, `/solutions/*`, `/tools/*`.
4. URL Inspection on 3 rotating Priority-1 URLs: has the "Last crawl" date moved past 2026-07-09?
5. Search Status Dashboard: note any ranking update, since quality recoveries usually land with one.

**Escalate** if 4 weeks after deploy most Priority-1 URLs still show "Last crawl: 2026-07-09". That means Google isn't revisiting despite the fixes. The next levers are external links and more distinctive first-hand content (see `04-CONTENT-QUALITY-REPORT.md`).

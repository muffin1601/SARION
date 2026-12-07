# 10 — Final SEO Verdict

## Verdict: **GO for deployment** · **NOT yet a verified indexing recovery**

The code is ready to ship. Every automated check passes on a production build, and no application, auth, billing or design code paths changed beyond link targets and titles.

Whether Google re-indexes the 45 affected pages can only be confirmed in Search Console after deploy and recrawl (`08-GSC-MANUAL-STEPS.md`). **Production has not been re-verified, because these changes are not deployed yet.**

## Test results (7 Dec 2026, final code)

| Check | Result |
|---|---|
| `npm run lint` | ✅ pass |
| `npm run typecheck:marketing` / `typecheck:app` | ✅ pass / ✅ pass |
| `npm run seo:check` (source guards, incl. 8 new) | ✅ pass |
| `npm run build:marketing` | ✅ pass (141 static pages) |
| `npm run build:app` | ✅ pass |
| `npm run seo:audit:local --strict` (rendered crawl of production build, 127 pages, 112 sitemap URLs) | ✅ **0 critical · 0 major · 0 minor** |
| Same audit against current production (before fixes) | ❌ 27 critical: proves the gate catches the real defects |
| Spot checks (curl): empty archives 404, `/resources/calculators` 308 → `/tools`, `/blog?page=2` self-canonical, `?page=3` 404, tags `noindex,follow`, homepage scorecard links clean | ✅ |
| Visual check, desktop 1280 + mobile 390 (Playwright): new Related blocks match existing card style; no horizontal overflow; no hydration errors | ✅ |
| Existing automated test suite | n/a: the repo has no unit/e2e test script beyond the SEO checks above |

## Acceptance criteria

| Criterion | Status |
|---|---|
| 100% of intended canonical public URLs technically indexable | ✅ 112/112 (local production build) |
| 100% of sitemap URLs return 200 | ✅ 112/112 |
| Zero unintended noindex / robots blocks / incorrect canonicals | ✅ |
| Zero redirect chains, broken internal links, soft-404 pages, empty SEO pages | ✅ |
| Every public page has a distinct search purpose | ✅ features vs hubs resolved; tags removed from index |
| All 51 CNI URLs individually investigated | ✅ `url-inventory.csv` |
| All 62 exclusions reconciled | ⚠️ 57/62. The remaining 5 lists weren't exported |
| Existing functionality preserved | ✅ builds pass; no auth/app logic touched. ⚠️ Live signup/login/checkout not exercised end to end |
| Critical automated SEO tests pass, and run in CI | ✅ |

## Required separation

1. **Technically indexable:** 112 URLs
2. **Confirmed indexed by Google:** unknown at URL level (GSC says 65; list not exported)
3. **Awaiting recrawl:** 45 previously-CNI URLs, improved
4. **Intentionally excluded:** 30 (`excluded-urls-with-reasons.csv`)
5. **Unresolved, need evidence:** 5 unexported GSC URLs + URL-level confirmation of the 65 indexed

## Not done / out of scope (stated plainly)

- **Core Web Vitals not audited.** No Lighthouse/CrUX run. The only measurement is crawler fetch time against production (p50 309 ms, p90 478 ms, max 1.75 s on `/blog/category/crm`, a dynamic route), which is server response only. Check field data in GSC → Core Web Vitals.
- **Pre-existing analytics CSP bug** (not SEO, not caused by this work): Microsoft Clarity's script is blocked by `script-src`, and GA4 hits to `analytics.google.com` / `www.google.com` are blocked by `connect-src`. So Clarity and part of GA4 collection probably aren't recording in production. Fixing it means changing the CSP in `apps/marketing/next.config.ts`, which needs your sign-off.
- Blog body copy wasn't edited to add in-text links. That's an editorial task.
- No new pages were created and no content was invented, per instructions.

## Changed files (summary)

- **Config:** `apps/marketing/next.config.ts`, `next.config.ts` (htmlLimitedBots, calculators redirect)
- **Indexing logic:** `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/blog/{pagination.ts,posts.ts}`, blog index/category/tag/author pages, resource category pages, `src/content/resources/resources.ts`
- **Cannibalisation and titles:** 10 feature pages + 10 hub/company page titles
- **Internal links:** `src/lib/seo/internal-links.ts`, commercial hub template + data, `related-industry-content.tsx`, `related-resource-content.tsx`, proposal estimator data
- **Duplicate URLs:** `scorecard-link.tsx`, `scorecard-banner.tsx`, `src/lib/scorecard-entry.ts`
- **Protection:** `scripts/seo-audit.mjs`, `scripts/seo-audit-local.mjs`, `scripts/seo-regression.mjs`, `scripts/build-seo-inventory.mjs`, `package.json`, `.github/workflows/ci.yml`

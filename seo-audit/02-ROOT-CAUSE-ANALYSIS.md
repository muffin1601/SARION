# 02 — Root-Cause Analysis: the mid-November indexing decline

## Timeline (evidence)

| Date | Event | Evidence |
|---|---|---|
| 8 Jul 2026 | 33 resources/comparisons/tools/solutions added in one batch | sitemap `lastmod 2026-07-08` on 33 URLs |
| 9 Jul 2026 | Google crawls almost the whole site once | 40 of the 51 CNI URLs show "Last crawled 2026-07-09" |
| 9 Sep 2026 | `/search` set to noindex; robots disallow list extended | commit `9cb7efe` |
| 6 Oct 2026 | 6 commercial hubs created (`/agency-crm`, `/client-portal`, …). **Sitewide nav/footer links switched from `/features/crm`, `/features/projects`, `/features/client-portal`, `/features/invoices` to the hubs** | commit `9a813fa`, `src/lib/marketing/navigation.ts` |
| 6–8 Oct 2026 | App split to app.trysarion.com; last production deploy | commits `450b285` … `0527542`; live sitemap build time `2026-10-08T11:55:52Z` |
| 10 Nov 2026 | **Google November 2026 core update begins** (about 2-week rollout) | Search Engine Journal / SERoundtable (links below) |
| 13 → 14 Nov | CNI count **13 → 48** | `raw/gsc-crawled-not-indexed-trend.csv` |
| 17 Nov | CNI 53 (peak); 51 on 1 Dec | same |

## Conclusion

**No deployment caused the decline.** Nothing shipped between 8 Oct and the drop. The pages that fell out were technically indexable before and after: 200, self-canonical, no noindex, not blocked.

The decline is **Google re-evaluating already-indexed pages during the November 2026 core update, without recrawling them.** Most affected URLs still show a July 9 crawl date. That pattern means Google demoted pages using stored signals, not that it fetched a broken page. "Crawled – currently not indexed" is a selection decision.

Our own site made several signals weaker than they needed to be. None of them broke a page on its own, but together they lowered the site's perceived value and crawl priority.

| # | Contributing cause | Evidence | Affected | Fixed? |
|---|---|---|---|---|
| 1 | **Self-inflicted keyword cannibalisation** (6 Oct). Hubs and feature pages target the same head terms, and the feature pages lost their sitewide links | `/features/invoices` "Agency Invoicing Software" vs `/agency-invoicing` "Agency Invoicing Software & Invoice Tracking"; same pattern for CRM, client portal, projects. `/features/dashboard` is in CNI | 4 pairs + `/features/dashboard` | ✅ Features retitled to module-level intent; bidirectional links |
| 2 | **Unreliable sitemap `lastmod`** | 85 URLs stamped with the build time on every deploy. Google ignores lastmod site-wide once it proves unreliable, so changed pages don't get prioritised for recrawl. Nothing in CNI has been recrawled since July | All | ✅ Only genuine content dates; otherwise omitted |
| 3 | **Empty archive pages served as 200** | "No articles here yet" on 3 categories; "nothing here yet" on 2 resource hubs; all 5 in the sitemap. This is the soft-404 pattern, and `/blog/category/project-management` is in CNI | 5 URLs | ✅ 404 / permanent redirect; removed from sitemap |
| 4 | **Metadata streamed into `<body>`** on dynamic routes (Next 15 streaming metadata) | `/blog` raw HTML: `</head>` at byte 2,544, `<title>` at 24,111; also canonical/robots | 26 URLs | ✅ `htmlLimitedBots: /.*/` |
| 5 | **Low-value taxonomy duplication** | 14 tag archives for 11 posts; 82–92% overlap | 14 URLs | ✅ `noindex,follow`, out of sitemap |
| 6 | **Weak internal linking to programmatic families** | Tools had 1–6 internal links, almost all from `/tools`, which was itself footer-only. Solutions had none from commercial pages | 12 tools, 8 solutions, 15 resources | ✅ Partially: hubs, industries and resources now link in; see 05 |
| 7 | **Tracking-parameter internal links** | `ScorecardLink`/`ScorecardBanner` → `/scorecard?ref=…` | 1 GSC "alternate canonical" URL | ✅ Clean links |
| 8 | Pagination canonicalised to page 1 | `/blog?page=2` canonical `/blog` | 1 URL | ✅ Self-canonical |
| 9 | Topical dilution (not changed) | `/products`, `/products/claude-code-mastery`, `/free` sell a Claude Code kit on an agency-software domain | 3 URLs | ⚠️ Product decision; noted only |
| 10 | Young domain, no evidence of external links | Not measurable from the codebase | Site-wide | ❌ Needs off-site work (see `SEO_AUTHORITY_BUILDING_PLAN.md`) |

### What the Search Console categories actually mean here

- **Page with redirect (3):** `http://trysarion.com/`, `http://www.trysarion.com/`, `https://www.trysarion.com/`. These are correct single-hop redirects. "Validation failed" happens because someone clicked *Validate fix* on URLs that are *supposed* to redirect. **No fix exists or is needed.**
- **Alternative page with proper canonical (3):** `/?ref=launches.uicomet.com` (external backlink), `www.trysarion.com/terms` (legacy host), `/scorecard?ref=home_problem` (our own link, now fixed). Google is honouring the canonical, so this is the desired outcome. Validation "failed" for the same reason as above.
- **Blocked by robots.txt (3), not exported:** most likely legacy app URLs such as `/login`, `/signup` or `/dashboard`, which were blocked intentionally. Export the list to confirm.
- **Soft 404 (1), not exported:** almost certainly one of the five empty archives in cause #3, all now 404 or redirected.
- **Excluded by noindex (1), not exported:** most likely `/scorecard/assessment` (intentional). `/search` will join it on recrawl.

### Latent risk found (not triggered in production)

`src/config/site.ts` sets `isProduction = (MARKETING_URL === "https://trysarion.com")`, and the root layout uses it for `robots.index`. If `NEXT_PUBLIC_SITE_URL`/`NEXT_PUBLIC_MARKETING_URL` is ever set to `https://www.trysarion.com` in Vercel production, **the whole site goes noindex**. Production currently serves `index, follow`. The `seo:audit:local` gate builds with the production URL and fails on any unexpected noindex. Keep the env var exactly `https://trysarion.com` (trailing slashes are stripped).

Sources: [Search Engine Journal — Google November 2026 core update](https://www.searchenginejournal.com/google-november-2026-core-update/596614), [SERoundtable — November 2026 core update](https://www.seroundtable.com/google-november-2026-core-update-42504.html)

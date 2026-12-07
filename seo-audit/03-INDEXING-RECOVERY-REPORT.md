# 03 — Indexing Recovery Report

## Reconciliation of the 57 exported URLs

All rows are in `url-inventory.csv` (column `gsc_status_2026_12_07`).

| GSC report | Count | Outcome |
|---|---|---|
| Crawled – currently not indexed | 51 | 45 indexable and improved (awaiting recrawl); 3 non-HTML assets (no action); `/search` intentionally noindex; `/blog/tag/automation` now noindex; `/blog/category/project-management` now 404 (0 posts) |
| Page with redirect | 3 | Correct host/protocol redirects. Intentionally excluded |
| Alternative page with proper canonical | 3 | Correctly canonicalised. Internal `?ref=` source removed |
| Robots-blocked (3), Soft 404 (1), noindex (1) | 5 | **Not exported.** Likely candidates are covered in `02-ROOT-CAUSE-ANALYSIS.md`. Export them to close out |
| Indexed | 65 | **Not exported.** Every page that existed before still returns 200 with the same URL, apart from the 5 empty archives and 14 noindexed tags listed in `excluded-urls-with-reasons.csv` |

### The 51 "Crawled – currently not indexed" URLs, by class

| Class | URLs | Diagnosis | Change made |
|---|---|---|---|
| Industry solutions | 8 (all of them) | Clean and substantive (≈1,060–1,330 words, Jaccard 0.13 vs siblings); demoted in core update; weakly linked | Linked from commercial hubs; calculators linked from them |
| Calculator tools | 9 of 12 | Clean; 1–6 internal links | Linked from hubs, industries, resources; median contextual links 3 → 6 |
| Resources + resource hubs | 16 | Clean articles; hubs are excerpt listings | Linked from feature pages and calculators; hubs get descriptive titles |
| Blog posts | 5 | Overlap with Oct-6 hub FAQs (e.g. "What is an agency CRM?") | Hubs now link to the post as the in-depth explainer |
| Blog taxonomy / pagination | 6 | Metadata in `<body>`; duplicate listings; one empty category | Metadata in `<head>`, self-canonical pagination, empty category 404, tag noindex |
| `/features/dashboard` | 1 | Generic title "Dashboard"; cannibalised | Retitled; links to operations hub and KPI resources |
| `/free`, `/search` | 2 | Off-topic lead page / intentional noindex | No change |
| Non-HTML (OG image, font, RSS) | 3 | Normal | None |

## Status categories, as required

| Category | Count | Source |
|---|---|---|
| 1. Technically indexable URLs (post-fix build) | **112** (all sitemap URLs: 200, self-canonical, index, robots-allowed) | `raw/after-local-crawl.json` |
| 2. Indexed URLs confirmed by Google | **Unknown at URL level.** GSC reports 65; the list was not exported | — |
| 3. URLs awaiting Google recrawl | **45** (previously CNI, now improved) | `url-inventory.csv` |
| 4. Intentionally excluded | **30** (16 noindex, 4 404, 4 redirect, 3 canonicalised, 3 non-page) | `excluded-urls-with-reasons.csv` |
| 5. Unresolved: needs evidence | **5** unexported GSC URLs (robots-blocked 3, soft-404 1, noindex 1) + the 65 indexed URLs (no URL list) | — |

## What to expect

These are evidence-based expectations, not guarantees. Google decides what to index.

- **Technical items** (head metadata, soft 404s, pagination, sitemap hygiene) take effect as soon as each URL is recrawled after deploy, usually within days for URLs you submit.
- **Quality-driven exclusions** after a core update typically recover slowly: weeks to the next core update. Some low-value listing pages (1-post categories, resource-type hubs) may reasonably stay unindexed, and that is acceptable.
- **Indexing is not claimed as fixed.** It is fixed only when URL Inspection shows "URL is on Google" — see `08-GSC-MANUAL-STEPS.md`.

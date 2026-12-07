# 06 — Sitemap Validation

Source: `src/app/sitemap.ts` (served at `/sitemap.xml` by both the marketing app and the legacy single app).

## Before → after

| | Production (before) | Fixed build |
|---|---|---|
| URLs | 131 | **112** |
| Well-formed XML (`<urlset>`) | yes | yes |
| All URLs HTTP 200 | yes | **yes (112/112)** |
| All self-canonical, indexable, robots-allowed | no: empty archives in sitemap | **yes (112/112)** |
| HTTPS + `https://trysarion.com` origin | yes | yes |
| `lastmod` = build timestamp | **85 URLs** (`2026-10-08T11:55:52Z`) | **0** |
| URLs with a genuine `lastmod` | 46 | 76 |
| URLs without `lastmod` (no reliable date) | 0 | 36 |

**Removed (19):** 14 `/blog/tag/*` (now noindex), `/blog/category/{ai,productivity,project-management}` (0 posts, now 404), `/resources/calculators` (308 → `/tools`), `/resources/playbooks` (0 resources, now 404). **Added:** none.

## `lastmod` sources (genuine dates only)

| Route type | Source |
|---|---|
| Blog posts | frontmatter `updated ?? date` |
| `/blog`, categories, authors | newest post date in that archive |
| Resources, tools, comparisons | `updatedDate ?? addedDate` |
| Resource category hubs | newest resource in the category |
| Commercial hubs, industries | `updatedDate` when set (hubs: 2026-12-07, Related block added) |
| Static pages | `STATIC_LASTMOD` map, filled only for pages whose content changed (the 10 feature pages, 2026-12-07) |

**Rule for the team:** when you substantively change a page's content, update its `updatedDate` or `STATIC_LASTMOD` entry in the same commit. Leave typo fixes alone. Omitting `lastmod` is always better than a false one.

## Exclusions (by design)

Authenticated app routes (they live on app.trysarion.com), `/api/*`, token-gated `/portal/*`, `/p/*`, `/scorecard/results/*`, `/scorecard/report/*`, `/scorecard/assessment` (noindex), `/search` (noindex), `/links` (noindex), tag archives (noindex), empty category hubs, parameter URLs, redirect sources.

## Automated validation

- `npm run seo:check` (source-level, runs in CI): no build-time dates; empty categories filtered; no tag routes; no `Host:` directive; robots never disallows `/`.
- `npm run seo:audit:local` (rendered, runs in CI after `build:marketing`) fails if any sitemap URL is non-200, redirected, noindex, robots-blocked, non-canonical, on the wrong origin, duplicated, or orphaned.
- `npm run seo:audit:production` runs the same checks against the live site after deploy.

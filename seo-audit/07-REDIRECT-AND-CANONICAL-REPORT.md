# 07 — Redirect & Canonical Report

## Host and protocol (verified with curl against production, 7 Dec)

| Request | Response | Hops |
|---|---|---|
| `http://trysarion.com/` | 308 → `https://trysarion.com/` | 1 |
| `https://www.trysarion.com/` | 301 → `https://trysarion.com/` | 1 |
| `http://www.trysarion.com/` | → `https://trysarion.com/` | single hop per GSC |
| `https://trysarion.com/` | 200, canonical `https://trysarion.com` | — |

Correct and unchanged. These three URLs are the GSC **"Page with redirect"** set. They are *meant* to be excluded. **Do not click "Validate fix" on them**: validation "fails" because they correctly still redirect.

## Application redirects (`apps/marketing/next.config.ts`)

| Source | Destination | Type | Status |
|---|---|---|---|
| `/agency-management-software`, `/all-in-one-agency-software` | `/` | 308 permanent | unchanged |
| `/resources/calculators` | `/tools` | 308 permanent | **new**: genuine equivalent (the calculators live at `/tools`) |
| Legacy app paths (`/login`, `/signup`, `/dashboard/*`, …) | `https://app.trysarion.com/…` | 307 temporary | unchanged. Robots-disallowed on the marketing host, which is probably GSC's "Blocked by robots.txt (3)". That's intentional |

- Redirect chains: **0**. Redirect loops: **0** (crawler-verified).
- No catch-all redirect to the homepage: missing pages return a real 404.
- Internal links to redirecting URLs: **0** on public pages.

## Canonicals

- Every indexable page has exactly one `<link rel="canonical">`, self-referencing, absolute, on `https://trysarion.com` (112/112 sitemap URLs, crawler-verified).
- The canonical is now in `<head>` on every route. It used to be streamed into `<body>` on 26 dynamic routes; fixed via `htmlLimitedBots`.
- `/blog?page=2` now self-canonical (was `/blog`). `?page=1` canonicalises to `/blog`. Out-of-range pages return 404.

## "Alternative page with proper canonical tag" (3)

| URL | Cause | Action |
|---|---|---|
| `https://trysarion.com/?ref=launches.uicomet.com` | External backlink with tracking parameter | None. Canonical → `/` works as intended |
| `https://www.trysarion.com/terms` | Legacy www URL | None. Redirects and is canonicalised |
| `https://trysarion.com/scorecard?ref=home_problem` | **Our own** `ScorecardLink`/`ScorecardBanner` added `?ref=` | **Fixed**: links are now `/scorecard`; placement still tracked through the click event and `sessionStorage` |

A CI guard (`seo:check`) now fails if any `href` in `src/` contains `?ref=`, `?utm_*` or `?source=`.

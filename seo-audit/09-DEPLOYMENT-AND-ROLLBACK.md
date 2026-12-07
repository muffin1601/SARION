# 09 — Deployment & Rollback

## Pre-deploy (run locally or rely on CI)

```bash
npm ci
npm run lint
npm run typecheck:marketing && npm run typecheck:app
npm run seo:check
NEXT_PUBLIC_SITE_URL=https://trysarion.com NEXT_PUBLIC_MARKETING_URL=https://trysarion.com \
NEXT_PUBLIC_APP_URL=https://app.trysarion.com npm run build:marketing
npm run seo:audit:local      # boots the build, crawls it; must exit 0
npm run build:app
```

All of these passed on 7 Dec 2026. The results are in `10-FINAL-SEO-VERDICT.md`. CI (`.github/workflows/ci.yml`) now runs `seo:audit:local` after `build:marketing`.

**Vercel env check (critical):** in the marketing project, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_MARKETING_URL` must be exactly `https://trysarion.com`. Any other value, including `www.`, makes the root layout emit sitewide `noindex` (`siteConfig.isProduction`).

## Deploy

1. Commit on a branch and open a PR. CI must be green.
2. Merge to `main`. Vercel builds `apps/marketing` and `apps/app`.
3. Watch the Vercel build log for "Generating static pages (141/141)" on the marketing project.

## Post-deploy verification (within 15 minutes)

```bash
npm run seo:audit:production          # must report critical: 0
curl -sI https://trysarion.com/resources/calculators | grep -i location   # → /tools
curl -s -o /dev/null -w "%{http_code}\n" https://trysarion.com/blog/category/ai   # → 404
curl -s https://trysarion.com/blog | grep -ob '<title\|</head>'   # <title> offset < </head> offset
curl -s https://trysarion.com/sitemap.xml | grep -c '<url>'      # → 112
```

Manual smoke test (unchanged code paths, but verify): homepage → Start Free → app.trysarion.com/signup loads; Login loads; `/pricing` CTAs; `/scorecard` → assessment → results; contact form submits.

Then follow `08-GSC-MANUAL-STEPS.md`.

## Rollback

Every change is code-only: no database migrations, no environment changes, no new dependencies.

- **Fast:** Vercel → marketing project → Deployments → previous production deployment → *Promote to Production* (instant).
- **Git:** `git revert <merge-commit>` and push. CI and Vercel redeploy.
- **Partial rollback options:**
  - Remove `htmlLimitedBots` from `apps/marketing/next.config.ts` only if it causes a measurable TTFB regression on `/blog`. Expected impact: blocking metadata on 1 + 5 + 3 + 14 dynamic routes, which are cheap to compute.
  - Revert the tag `robots` line in `src/app/(marketing)/blog/tag/[tag]/page.tsx` to re-index tags (not recommended).

**SEO note on rollback:** a rollback reintroduces the soft-404 archives and build-time `lastmod`. If you must roll back, redeploy the fixes as soon as possible rather than leaving the old state live.

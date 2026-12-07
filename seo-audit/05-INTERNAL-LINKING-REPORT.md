# 05 — Internal Linking Report

Measured by crawling rendered HTML. "Contextual" means links inside `<main>`, excluding nav and footer. Before = production; after = fixed build.

| Page type | n | Median contextual inlinks, before → after | Min, before → after |
|---|---|---|---|
| Calculator tools | 12 | 3 → 6 | 1 → 3 |
| Industry solutions | 8 | 13.5 → 14.5 | 6 → 7 |
| Resources | 15 | 5 → 6 | 2 → 3 |
| Commercial hubs | 6 | 2 → 3.5 | 0 → 3 |
| Blog posts | 11 | 19 → 21 | 15 → 16 |
| Comparisons | 8 | 8.5 → 9.5 | 4 → 4 |

Full per-URL numbers: `before-after-comparison.csv` (`inlinks_*`, `contextual_inlinks_*`).

## Changes

1. **Commercial hubs → content.** The six hubs are linked from every page via nav/footer. Each now has a "Related pages" block linking to blog explainers, calculators, comparisons and industry pages. Anchors come from each target's own title (`src/lib/seo/internal-links.ts`), so they can't drift or point at a missing page.
2. **Feature pages ↔ hubs.** Each `/features/*` page links to its owning hub plus a relevant resource or calculator. The hubs already linked back.
3. **Industry pages → calculators.** Derived in reverse from each calculator's `relatedIndustrySlugs` (`related-industry-content.tsx`).
4. **Resources → calculators.** Derived in reverse from each calculator's `relatedResourceSlugs` (`related-resource-content.tsx`). Also fixed: the proposal estimator now relates to the proposal template instead of only the CRM-migration checklist.
5. **Empty categories removed from blog index and resource hub links**, so there are no links to 404s.
6. **Scorecard CTAs** link to the clean `/scorecard` URL.

## Orphans and broken links

- **Orphan sitemap pages:** 0 before, 0 after. Every sitemap URL has at least one internal link.
- **Broken internal links:** 0 after (crawler-verified, 127 pages).
- **Internal links to redirects:** 0 public. Login/Start Free buttons go straight to `app.trysarion.com`.

## Remaining weak spots (honest)

- `/tools` hub has 2 contextual links (homepage and agency-operations hub), plus the footer.
- Resource-type hubs (`/resources/templates` etc.) have 1 contextual link each, from `/resources`. They're listing pages, so this is acceptable.
- Biggest remaining lever: **blog posts linking to solutions and calculators within the body copy.** That's an editorial edit to the MDX, best done by the author.

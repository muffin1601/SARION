# 04 — Content Quality & Cannibalisation Report

## Measured duplication (production, before fixes)

5-gram containment = share of the smaller page's text found in the other page. Jaccard = symmetric overlap. Both measured on `<main>` text.

| Family | Pages | Mean Jaccard | Worst pair | Verdict |
|---|---|---|---|---|
| Industry solutions | 8 | 0.13 | design ↔ creative 0.19 | Distinct |
| Calculator tools | 12 | 0.13 | profit ↔ proposal-value 0.24 | Distinct |
| Resources | 15 | 0.08 | two prompt libraries 0.16 | Distinct |
| Features vs commercial hubs | 15 | 0.02 | — | Textually distinct, but **same search intent** (see below) |
| Comparisons | 8 | 0.17 | asana ↔ clickup 0.44 | Acceptable: shared feature matrix, distinct analysis |
| Blog tag archives | 14 | — | 82–92% containment in category/blog listings | **Duplicate** → noindex |

No page was rewritten to inflate word count, and no content was invented. The existing copy is specific, accurate and honest about product limits. For example, the solutions FAQ says "Sarion isn't a media review tool", which is a positive quality signal.

## Intent ownership (keyword cannibalisation resolved)

| Search intent | Owner (indexable, sitewide-linked) | Supporting page, new intent |
|---|---|---|
| agency CRM / CRM for agencies | `/agency-crm` | `/features/crm` → "Client Records, Notes & History: Sarion CRM Features" |
| project management software for agencies | `/project-management-for-agencies` | `/features/projects` → "Client Project Tracking: Status, Due Dates & Checklists" |
| client portal for agencies | `/client-portal` | `/features/client-portal` → "Client Portal Features: Branding, Project Status, Files & Invoices" |
| agency invoicing software | `/agency-invoicing` | `/features/invoices` → "Invoice Features: Create, Send & Track Overdue Payments" |
| agency dashboard (software) | `/features/dashboard` → "Agency Dashboard: Revenue, Projects & Overdue Invoices in One View" | `/resources/templates/agency-dashboard-template` (template intent) |
| what is an agency CRM (informational) | `/blog/what-is-agency-crm` | `/agency-crm` links to it as the explainer |
| CRM for {industry} | `/solutions/{industry}` | — |

Every new title restates what that page's existing H1 and description already say. No claims were added.

## Other title fixes (generic → descriptive)

`/features`, `/pricing`, `/compare`, `/solutions`, `/integrations`, `/enterprise`, `/security`, `/resources`, `/about`, `/portal-demo`, `/blog`, blog categories, authors, resource category hubs. See `before-after-comparison.csv` → `title_before` / `title_after`.

## Not changed (deliberately)

- **No pages deleted** and no slugs changed.
- **No minimum-word-count rules.** Pages were removed from the index only for structural reasons: zero content items (empty archives) or measured duplication (tags).
- `/products`, `/products/claude-code-mastery`, `/free`: off-topic for an agency-software domain, but that's a business decision, so they're flagged only.
- **Structured data:** valid everywhere (0 parse errors; Organization, WebSite, SoftwareApplication, BreadcrumbList, BlogPosting, ItemList, FAQPage, HowTo). FAQPage (77 pages) and HowTo (12 tools) are harmless, but Google no longer shows rich results for them on commercial sites. They don't help indexing.

## Recommended next content work (not implemented: needs product/editorial input)

1. Add first-hand detail to each industry page: real screenshots per workflow and one worked example per industry. Do this only from real usage.
2. Merge or expand the 1-post blog categories (`operations`, `automation`, `agency-growth`) as more posts are written. Don't create posts just to fill categories.
3. Add the remaining planned pillar posts per `SEO_CONTENT_PLAN.csv` to give the solutions/tools clusters informational support.

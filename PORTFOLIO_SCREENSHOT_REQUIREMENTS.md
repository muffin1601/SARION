# Portfolio Screenshot Requirements

_Generated from `src/content/portfolio/projects/*.ts` by `npx tsx scripts/portfolio-screenshot-report.ts`. Re-run after adding screenshots or changing screenshot config._

## How screenshots are used

- Save each file at `public/portfolio/projects/<slug>/<filename>` using **exactly** the filename below.
- Format: **WebP** (preferred) or PNG, captured at 2× device pixel ratio where possible. Keep each file under ~400 KB.
- Until a file exists, the site shows a neutral placeholder naming the module — never a broken image. After adding files, rebuild (`npm run build:marketing`) or restart dev.
- `cover` screenshots are the project card thumbnail **and** the case-study hero image. Others appear in the case-study gallery (click-to-expand lightbox) and, when linked, beside module descriptions.
- Frames are cropped to the stated aspect ratio from the **top**, so keep the important content in the upper part of the capture.
- Optional dark-theme variants: add `darkFile` to the screenshot entry; the site swaps it with the theme.

## Universal privacy rules (all private company systems)

Use a sanitized demo/staging dataset. Before capturing, remove or replace:

- Real company, customer, supplier and employee names
- Prices, quantities, invoice values and any real financial figures
- Email addresses, phone numbers, GST/tax IDs, street addresses and GPS coordinates of real people or sites
- Internal URLs, hostnames, environment banners, browser bookmarks/extensions and OS notifications
- API keys, tokens, database names or anything shown in developer tools

## Status: 43 screenshots configured, 43 present, 0 essential missing

| Project | File | Essential | Present |
|---|---|---|---|
| Sarion | `sarion/dashboard.webp` | Yes | ✅ |
| Sarion | `sarion/clients.webp` | Yes | ✅ |
| Sarion | `sarion/projects.webp` | Optional | ✅ |
| Sarion | `sarion/invoices.webp` | Yes | ✅ |
| Sarion | `sarion/portal.webp` | Optional | ✅ |
| Sarion | `sarion/team.webp` | Optional | ✅ |
| Sarion | `sarion/automations.webp` | Optional | ✅ |
| Sarion | `sarion/recurring.webp` | Optional | ✅ |
| Sarion | `sarion/subscription.webp` | Optional | ✅ |
| Enterprise ERP | `enterprise-erp/dashboard.webp` | Yes | ✅ |
| Enterprise ERP | `enterprise-erp/projects.webp` | Yes | ✅ |
| Enterprise ERP | `enterprise-erp/purchase-order.webp` | Yes | ✅ |
| Enterprise ERP | `enterprise-erp/inventory.webp` | Yes | ✅ |
| Enterprise ERP | `enterprise-erp/running-bill.webp` | Optional | ✅ |
| Enterprise ERP | `enterprise-erp/permissions.webp` | Optional | ✅ |
| Enterprise ERP | `enterprise-erp/project-financials.webp` | Optional | ✅ |
| Enterprise ERP | `enterprise-erp/purchase-order-detail.webp` | Optional | ✅ |
| Enterprise ERP | `enterprise-erp/reports.webp` | Optional | ✅ |
| Enterprise CRM | `enterprise-crm/leads.webp` | Yes | ✅ |
| Enterprise CRM | `enterprise-crm/pipeline.webp` | Yes | ✅ |
| Enterprise CRM | `enterprise-crm/quotation.webp` | Yes | ✅ |
| Enterprise CRM | `enterprise-crm/reports.webp` | Optional | ✅ |
| Enterprise CRM | `enterprise-crm/followups.webp` | Optional | ✅ |
| GPS Field Operations | `field-operations/visit-mobile.webp` | Yes | ✅ |
| GPS Field Operations | `field-operations/route.webp` | Yes | ✅ |
| GPS Field Operations | `field-operations/claims.webp` | Yes | ✅ |
| GPS Field Operations | `field-operations/log-mobile.webp` | Optional | ✅ |
| GPS Field Operations | `field-operations/review.webp` | Optional | ✅ |
| Commerce & Financial Pricing | `commerce-pricing/pricing.webp` | Yes | ✅ |
| Commerce & Financial Pricing | `commerce-pricing/quotation.webp` | Yes | ✅ |
| Commerce & Financial Pricing | `commerce-pricing/storefront.webp` | Optional | ✅ |
| Commerce & Financial Pricing | `commerce-pricing/ingestion.webp` | Optional | ✅ |
| Commerce & Order Management | `commerce-platform/admin.webp` | Yes | ✅ |
| Commerce & Order Management | `commerce-platform/orders.webp` | Yes | ✅ |
| Commerce & Order Management | `commerce-platform/products.webp` | Optional | ✅ |
| Commerce & Order Management | `commerce-platform/storefront.webp` | Optional | ✅ |
| Sarion Studio | `sarion-studio/render.webp` | Yes | ✅ |
| Sarion OS | `sarion-os/dashboard.webp` | Yes | ✅ |
| Sarion OS | `sarion-os/tasks.webp` | Optional | ✅ |
| Sarion OS | `sarion-os/permissions.webp` | Optional | ✅ |
| Sarion Stays | `sarion-stays/calendar.webp` | Yes | ✅ |
| Sarion Stays | `sarion-stays/properties.webp` | Optional | ✅ |
| Product Customizer | `product-customizer/editor.webp` | Yes | ✅ |

## Sarion: Multi-Tenant SaaS Platform

Folder: `public/portfolio/projects/sarion/` · Case study: `/portfolio/projects/sarion`

### `dashboard.webp` — Agency dashboard ✅

- **Capture:** /dashboard
- **Must be visible:** KPI tiles; Revenue chart; Priorities list
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Revenue, outstanding invoices, active projects and priorities in one view.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Agency dashboard — Revenue, outstanding invoices, active projects and priorities in one view.
- **Dark variant:** `dashboard-dark.webp`

### `clients.webp` — Client CRM ✅

- **Capture:** /clients
- **Must be visible:** Client table; Health indicators; Filters
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Client list with status, health and value.
- **Appears in:** Case-study gallery and the “Agency CRM” module card
- **Priority:** Essential
- **Alt text (configured):** Client CRM — Client list with status, health and value.
- **Dark variant:** `clients-dark.webp`

### `projects.webp` — Projects ✅

- **Capture:** /projects
- **Must be visible:** Project list; Status; Client association
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Project delivery tracking across clients.
- **Appears in:** Case-study gallery and the “Projects & tasks” module card
- **Priority:** Optional
- **Alt text (configured):** Projects — Project delivery tracking across clients.
- **Dark variant:** `projects-dark.webp`

### `invoices.webp` — Invoices ✅

- **Capture:** /invoices
- **Must be visible:** Invoice list; Status badges; Totals
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Invoices with status and totals.
- **Appears in:** Case-study gallery and the “Invoicing & recurring billing” module card
- **Priority:** Essential
- **Alt text (configured):** Invoices — Invoices with status and totals.
- **Dark variant:** `invoices-dark.webp`

### `portal.webp` — Client portal ✅

- **Capture:** /portal/[token] (demo workspace)
- **Must be visible:** Agency branding; Project progress; Invoices
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** What an agency's client sees: projects, proposals and invoices.
- **Appears in:** Case-study gallery and the “Client portal” module card
- **Priority:** Optional
- **Alt text (configured):** Client portal — What an agency's client sees: projects, proposals and invoices.
- **Dark variant:** `portal-dark.webp`

### `team.webp` — Team ✅

- **Capture:** /team
- **Must be visible:** Members; Roles; Invite action
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Team members, roles and invitations.
- **Appears in:** Case-study gallery and the “Team & subscriptions” module card
- **Priority:** Optional
- **Alt text (configured):** Team — Team members, roles and invitations.
- **Dark variant:** `team-dark.webp`

### `automations.webp` — Automation builder ✅

- **Capture:** /automations/new
- **Must be visible:** Trigger selector; Conditions; Action steps
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Trigger, conditions and actions for a workflow rule.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Automation builder — Trigger, conditions and actions for a workflow rule.

### `recurring.webp` — Recurring billing ✅

- **Capture:** /recurring/[id]
- **Must be visible:** Schedule; Generated invoices per cycle
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Subscription schedule with generated billing cycles.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Recurring billing — Subscription schedule with generated billing cycles.

### `subscription.webp` — New subscription ✅

- **Capture:** New subscription
- **Must be visible:** Billing schedule
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Recurring billing setup with auto-invoice and reminders.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** New subscription — Recurring billing setup with auto-invoice and reminders.

## Enterprise Resource Planning & Operations System

Folder: `public/portfolio/projects/enterprise-erp/` · Case study: `/portfolio/projects/enterprise-erp` · **Private company system — sanitize everything**

### `dashboard.webp` — Operations dashboard ✅

- **Capture:** ERP home / dashboard
- **Must be visible:** Module navigation; Summary panels
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Overview of projects, procurement and stock.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Operations dashboard — Overview of projects, procurement and stock.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `projects.webp` — Project management ✅

- **Capture:** Projects list or project detail
- **Must be visible:** Project list; Status; Material requirements
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Project list with status and material planning.
- **Appears in:** Case-study gallery and the “Project management” module card
- **Priority:** Essential
- **Alt text (configured):** Project management — Project list with status and material planning.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `purchase-order.webp` — Purchase order ✅

- **Capture:** Purchase order detail
- **Must be visible:** Line items; Approval/receipt status
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Purchase order with line items and receipt status.
- **Appears in:** Case-study gallery and the “Procurement” module card
- **Priority:** Essential
- **Alt text (configured):** Purchase order — Purchase order with line items and receipt status.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `inventory.webp` — Stock ledger ✅

- **Capture:** Inventory / stock ledger
- **Must be visible:** Movement history; Running balance
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Inventory movements that make up a stock position.
- **Appears in:** Case-study gallery and the “Inventory” module card
- **Priority:** Essential
- **Alt text (configured):** Stock ledger — Inventory movements that make up a stock position.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `running-bill.webp` — Running bill ✅

- **Capture:** Running bill detail
- **Must be visible:** Bill items; Cumulative progress
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Progressive project billing.
- **Appears in:** Case-study gallery and the “Running bills & project accounting” module card
- **Priority:** Optional
- **Alt text (configured):** Running bill — Progressive project billing.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `permissions.webp` — Role permissions ✅

- **Capture:** Roles & permissions settings
- **Must be visible:** Permission matrix or list; Role names
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Permission keys grouped by role.
- **Appears in:** Case-study gallery and the “Roles & permissions” module card
- **Priority:** Optional
- **Alt text (configured):** Role permissions — Permission keys grouped by role.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `project-financials.webp` — Project financials ✅

- **Capture:** Project detail
- **Must be visible:** Money position; Material status
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Client and supplier money position for a project.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Project financials — Client and supplier money position for a project.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `purchase-order-detail.webp` — Purchase order detail ✅

- **Capture:** Purchase order detail
- **Must be visible:** Receipt status; Financial summary
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Receipt status, financial summary and related documents.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Purchase order detail — Receipt status, financial summary and related documents.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `reports.webp` — Reports ✅

- **Capture:** Reports
- **Must be visible:** Report list
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Commercial reports exportable to CSV.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Reports — Commercial reports exportable to CSV.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

## Enterprise CRM & Sales Automation System

Folder: `public/portfolio/projects/enterprise-crm/` · Case study: `/portfolio/projects/enterprise-crm` · **Private company system — sanitize everything**

### `leads.webp` — Lead management ✅

- **Capture:** Leads list
- **Must be visible:** Lead table; Source; Stage; Assignee
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Lead list with source, stage and owner.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Lead management — Lead list with source, stage and owner.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Lead names, phone numbers and company names

### `pipeline.webp` — Sales pipeline ✅

- **Capture:** Pipeline / follow-ups
- **Must be visible:** Stage columns or filters; Follow-up dates
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Pipeline stages with follow-up status.
- **Appears in:** Case-study gallery and the “Sales pipeline” module card
- **Priority:** Essential
- **Alt text (configured):** Sales pipeline — Pipeline stages with follow-up status.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `quotation.webp` — Quotation ✅

- **Capture:** Quotation detail or builder
- **Must be visible:** Line items; Tax breakdown
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Quotation with line items and GST.
- **Appears in:** Case-study gallery and the “Quotations” module card
- **Priority:** Essential
- **Alt text (configured):** Quotation — Quotation with line items and GST.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `reports.webp` — Reports ✅

- **Capture:** Reports / analytics
- **Must be visible:** Charts or summary tables
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Sales and pipeline reporting.
- **Appears in:** Case-study gallery and the “Analytics & reporting” module card
- **Priority:** Optional
- **Alt text (configured):** Reports — Sales and pipeline reporting.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `followups.webp` — Follow-ups ✅

- **Capture:** Today's follow-ups
- **Must be visible:** Follow-up queue
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Due and upcoming lead follow-ups.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Follow-ups — Due and upcoming lead follow-ups.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

## GPS-Based Field Operations & Expense Management System

Folder: `public/portfolio/projects/field-operations/` · Case study: `/portfolio/projects/field-operations` · **Private company system — sanitize everything**

### `visit-mobile.webp` — Site visit capture ✅

- **Capture:** Mobile: new site visit
- **Must be visible:** GPS status; Geofence result; Submit action
- **Viewport:** 390 × 844 (mobile) · **Aspect ratio:** 9:16
- **Purpose:** Mobile visit capture with GPS verification.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Site visit capture — Mobile visit capture with GPS verification.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Real coordinates and site names

### `route.webp` — Route verification ✅

- **Capture:** Route / trip detail
- **Must be visible:** Map with route; Computed road distance
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Verified road route and distance for a trip.
- **Appears in:** Case-study gallery and the “Routing & distance” module card
- **Priority:** Essential
- **Alt text (configured):** Route verification — Verified road route and distance for a trip.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Employee home locations and real addresses

### `claims.webp` — Reimbursement claims ✅

- **Capture:** Claims list
- **Must be visible:** Distance; Calculated amount; Status
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Claims with verified distance and computed amount.
- **Appears in:** Case-study gallery and the “Expenses & reimbursement” module card
- **Priority:** Essential
- **Alt text (configured):** Reimbursement claims — Claims with verified distance and computed amount.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `log-mobile.webp` — Log a visit ✅

- **Capture:** Mobile: log a visit
- **Must be visible:** Location selection; Transport mode
- **Viewport:** 390 × 844 (mobile) · **Aspect ratio:** 9:16
- **Purpose:** Mobile location selection, GPS capture and transport mode.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Log a visit — Mobile location selection, GPS capture and transport mode.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `review.webp` — Admin review ✅

- **Capture:** Admin review queue
- **Must be visible:** Claim details; Approve/reject actions
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Administrator reviewing a claim with route evidence.
- **Appears in:** Case-study gallery and the “Administrative review” module card
- **Priority:** Optional
- **Alt text (configured):** Admin review — Administrator reviewing a claim with route evidence.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

## B2B/B2C Commerce & Financial Pricing System

Folder: `public/portfolio/projects/commerce-pricing/` · Case study: `/portfolio/projects/commerce-pricing` · **Private company system — sanitize everything**

### `pricing.webp` — Pricing breakdown ✅

- **Capture:** Product pricing / cost breakdown
- **Must be visible:** Each cost component; Margin; Tax; Final price
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Landed-cost build-up from supplier cost to sell price.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Pricing breakdown — Landed-cost build-up from supplier cost to sell price.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Real supplier costs and margins — use sample values

### `quotation.webp` — B2B quotation ✅

- **Capture:** Quotation builder or PDF
- **Must be visible:** Line items; Totals and tax
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Quotation priced from the engine.
- **Appears in:** Case-study gallery and the “B2B quotations” module card
- **Priority:** Essential
- **Alt text (configured):** B2B quotation — Quotation priced from the engine.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `storefront.webp` — B2C checkout ✅

- **Capture:** Cart / checkout
- **Must be visible:** Cart; Price summary
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Customer checkout flow.
- **Appears in:** Case-study gallery and the “B2C commerce” module card
- **Priority:** Optional
- **Alt text (configured):** B2C checkout — Customer checkout flow.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `ingestion.webp` — PDF/OCR ingestion ✅

- **Capture:** Product import / OCR review
- **Must be visible:** Source document; Extracted fields
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Extracted product data awaiting review.
- **Appears in:** Case-study gallery and the “Product ingestion” module card
- **Priority:** Optional
- **Alt text (configured):** PDF/OCR ingestion — Extracted product data awaiting review.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Supplier names and supplier price lists

## E-Commerce & Order Management Platform

Folder: `public/portfolio/projects/commerce-platform/` · Case study: `/portfolio/projects/commerce-platform` · **Private company system — sanitize everything**

### `admin.webp` — Admin dashboard ✅

- **Capture:** Admin dashboard
- **Must be visible:** Order summary; Navigation to modules
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Back-office overview of orders and inventory.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Admin dashboard — Back-office overview of orders and inventory.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `orders.webp` — Order management ✅

- **Capture:** Orders list
- **Must be visible:** Order status; Payment status
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Order list with payment and fulfilment status.
- **Appears in:** Case-study gallery and the “Orders & payments” module card
- **Priority:** Essential
- **Alt text (configured):** Order management — Order list with payment and fulfilment status.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks; Customer names and addresses

### `products.webp` — Product & inventory ✅

- **Capture:** Product edit
- **Must be visible:** Quantity tiers; Stock level
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Product editor with tier pricing and stock.
- **Appears in:** Case-study gallery and the “Catalogue & inventory” module card
- **Priority:** Optional
- **Alt text (configured):** Product & inventory — Product editor with tier pricing and stock.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

### `storefront.webp` — Storefront ✅

- **Capture:** Product page
- **Must be visible:** Tier pricing display; Add to cart
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Customer-facing product page.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Storefront — Customer-facing product page.
- **Remove / sanitize:** Company, customer, supplier and employee names (use sanitized demo data); Prices, quantities, invoice values and any real financial figures; Email addresses, phone numbers, GST/tax IDs and street addresses; Internal URLs, hostnames, environment banners and browser bookmarks

## Sarion Studio: AI Media Automation Engine

Folder: `public/portfolio/projects/sarion-studio/` · Case study: `/portfolio/projects/sarion-studio`

### `render.webp` — Rendered composition ✅

- **Capture:** Remotion preview / rendered frame
- **Must be visible:** Themed frame; Word-level captions
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Remotion composition with themed captions.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Rendered composition — Remotion composition with themed captions.

## Sarion OS: Team Operations Platform

Folder: `public/portfolio/projects/sarion-os/` · Case study: `/portfolio/projects/sarion-os`

### `dashboard.webp` — Operations dashboard ✅

- **Capture:** Dashboard
- **Must be visible:** Targets; Tasks; Meetings
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Team targets, tasks and upcoming meetings.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Operations dashboard — Team targets, tasks and upcoming meetings.

### `tasks.webp` — Team pulse ✅

- **Capture:** Tasks
- **Must be visible:** Tasks; Assignees; Status
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Team capacity, progress and recent activity.
- **Appears in:** Case-study gallery and the “Teams & tasks” module card
- **Priority:** Optional
- **Alt text (configured):** Team pulse — Team capacity, progress and recent activity.

### `permissions.webp` — Permissions ✅

- **Capture:** Settings / roles
- **Must be visible:** Roles; Permissions
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Role permissions configuration.
- **Appears in:** Case-study gallery
- **Priority:** Optional
- **Alt text (configured):** Permissions — Role permissions configuration.

## Sarion Stays: Hospitality Management System

Folder: `public/portfolio/projects/sarion-stays/` · Case study: `/portfolio/projects/sarion-stays`

### `calendar.webp` — Availability calendar ✅

- **Capture:** Availability calendar
- **Must be visible:** Calendar grid; Blocked dates
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Unit availability with synchronized bookings.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Availability calendar — Unit availability with synchronized bookings.
- **Remove / sanitize:** Guest names

### `properties.webp` — Channel sync ✅

- **Capture:** Properties
- **Must be visible:** Properties; Units
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Blocked dates and iCal feeds synchronized from booking channels.
- **Appears in:** Case-study gallery and the “Properties & units” module card
- **Priority:** Optional
- **Alt text (configured):** Channel sync — Blocked dates and iCal feeds synchronized from booking channels.

## Interactive Product Customization System

Folder: `public/portfolio/projects/product-customizer/` · Case study: `/portfolio/projects/product-customizer`

### `editor.webp` — Design editor ✅

- **Capture:** Editor
- **Must be visible:** Canvas with template; Colour controls; Text/image tools
- **Viewport:** 1440 × 900 (desktop) · **Aspect ratio:** 16:10
- **Purpose:** Canvas editor with recoloring and layer tools.
- **Appears in:** Project card thumbnail (home + /portfolio/projects) and case-study hero
- **Priority:** Essential
- **Alt text (configured):** Design editor — Canvas editor with recoloring and layer tools.

## Optional: demo videos

Any project can show a short demo video at the top of its gallery. Add the file to the project folder (MP4/H.264, ≤ 60 s, ≤ 15 MB, no audio required) and set `video: { file, title, poster? }` in the project's data file.

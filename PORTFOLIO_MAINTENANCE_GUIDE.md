# Portfolio Maintenance Guide

The portfolio lives inside the Sarion marketing app at `trysarion.com/portfolio`. Every page is rendered from typed data files, so day-to-day updates never require editing page layouts.

## Where things live

| What | File |
|---|---|
| Name, designation, email, links, About text, overview metrics, resume path | `src/content/portfolio/profile.ts` |
| Professional experience | `src/content/portfolio/experience.ts` |
| Technical skills | `src/content/portfolio/skills.ts` |
| Project filter categories | `src/content/portfolio/categories.ts` |
| One file per case study (content, diagram, screenshots, metrics) | `src/content/portfolio/projects/<slug>.ts` |
| Project list and order | `src/content/portfolio/projects/index.ts` |
| Data model and field documentation | `src/content/portfolio/types.ts` |
| Screenshots and videos | `public/portfolio/projects/<slug>/` |
| CV PDF | `public/portfolio/resume/Sana_Arif_SDE_CV.pdf` |
| Routes | `src/app/portfolio/**` (canonical). `apps/marketing/src/app/portfolio/**` is **generated**, so don't edit it |
| Components and styles | `src/components/portfolio/*` (CSS Modules over Sarion's `--m-*` tokens) |

After **adding or removing a route file** under `src/app/portfolio`, run `npm run routes:workspaces` to regenerate the marketing workspace wrappers. Content-only edits don't need this.

## Preview locally

```bash
npm run dev --workspace @sarion/marketing      # http://localhost:3000/portfolio
# or a production check:
npm run build:marketing && (cd apps/marketing && npx next start -p 3210)
```

The marketing workspace copies the root `public/` folder at dev and build start (`prepare:assets`). **Restart dev after adding new images or the CV.**

## Add or replace screenshots

1. Check `PORTFOLIO_SCREENSHOT_REQUIREMENTS.md` for the exact filename, what to show and what to redact.
2. Save the file to `public/portfolio/projects/<slug>/<filename>`. WebP is preferred; keep it under about 400 KB.
3. Restart dev or rebuild. The placeholder is replaced automatically. Missing files are detected at build time, so a missing file never shows as a broken image.
4. Re-run `npx tsx scripts/portfolio-screenshot-report.ts` to refresh the checklist.

To **change a caption, alt text, aspect ratio or order**, edit the matching `shot({...})` entry in the project's data file. To add a **dark-theme variant**, add `darkFile: "name-dark.webp"` to that entry.

To **add a new screenshot**, append a new `shot({...})` entry with a unique `id`. To show it beside a module, set that module's `screenshotId` to the same `id`.

## Replace a project thumbnail

The thumbnail is the screenshot with `role: "cover"` (it is also the case-study hero image). Either overwrite that file, or move `role: "cover"` to a different entry.

## Update a case study

Open `src/content/portfolio/projects/<slug>.ts` and edit the relevant field:

- `summary` → card text. `description` → hero lede.
- `overview`, `problem`, `solution`, `contributions`, `modules`, `challenges` → page sections, in that order.
- `architecture` → the diagram. Use `kind: "layers"` for tiered systems or `kind: "pipeline"` for processing flows. Node `tone` controls the colour key (`client`, `app`, `service`, `data`, `security`, `external`).
- `techStack` → grouped technology table. Only list what the project actually uses.
- `metrics` → verified figures only, each with a `scope` attributing it to a system. Leave empty rather than estimating.
- `notes` → accuracy caveats shown under Highlights (for example, "not yet in production").
- `related` → slugs of 2–3 related case studies.
- `seo.title` / `seo.description` → page title and meta description.

Private employer systems keep `confidential: true`: no `liveUrl`, sanitized screenshots only.

## Add a new project

1. Copy an existing file in `src/content/portfolio/projects/` to `<new-slug>.ts` and rewrite its content.
2. Import it in `projects/index.ts` and add it to the array. Set `rank` for its position, and `flagship: true` to feature it in the main-page bento grid and the "Flagship projects" group.
3. Create `public/portfolio/projects/<new-slug>/`.
4. Rebuild. The route, sitemap entry, Open Graph image and filters are generated automatically.
5. Re-run the screenshot report script.

## Replace the CV PDF

Overwrite `public/portfolio/resume/Sana_Arif_SDE_CV.pdf`, keeping the same file name, and update `RESUME.updated` in `profile.ts`. If the PDF is missing, `/portfolio/resume` shows a "request by email" notice instead of broken download buttons.

The on-page resume preview is generated from `profile.ts`, `experience.ts`, `skills.ts` and the flagship projects. Keep those in sync with the PDF.

## Update technical skills

Edit `src/content/portfolio/skills.ts`: add a string to a group's `skills`, or add a `{ label, skills }` group. There are no proficiency levels by design.

## Update professional experience

Edit `src/content/portfolio/experience.ts`. Entries are listed most recent first. `projects` holds case-study slugs; only list projects whose attribution to that employer is confirmed. When you change jobs, also review `OVERVIEW_METRICS` and `ABOUT` in `profile.ts`, and bump `PORTFOLIO_LASTMOD` in `src/app/sitemap.ts`.

## SEO notes

- Canonicals are `https://trysarion.com/portfolio…`. JSON-LD: `ProfilePage` + `Person`, `CollectionPage`, `CreativeWork` per case study, and `BreadcrumbList`.
- Sitemap entries come from `getProjects()` in `src/app/sitemap.ts`. Their `lastModified` is the fixed `PORTFOLIO_LASTMOD` date. Never use a build-time date (`npm run seo:check` enforces this).
- `robots.ts` and the existing Sarion pages are untouched.

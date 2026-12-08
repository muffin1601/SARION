/**
 * Generates PORTFOLIO_SCREENSHOT_REQUIREMENTS.md from the portfolio project
 * data, so the checklist always matches what the site expects.
 *
 *   npx tsx scripts/portfolio-screenshot-report.ts
 */
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";

import { PROJECTS } from "../src/content/portfolio/projects";

const root = process.cwd();
const lines: string[] = [];
const push = (s = "") => lines.push(s);

const all = PROJECTS.flatMap((p) => p.screenshots.map((s) => ({ p, s })));
const present = (slug: string, file: string) =>
  existsSync(path.join(root, "public", "portfolio", "projects", slug, file));
const missingEssential = all.filter(({ p, s }) => s.essential && !present(p.slug, s.file));

push("# Portfolio Screenshot Requirements");
push();
push(
  "_Generated from `src/content/portfolio/projects/*.ts` by `npx tsx scripts/portfolio-screenshot-report.ts`. Re-run after adding screenshots or changing screenshot config._",
);
push();
push("## How screenshots are used");
push();
push(
  "- Save each file at `public/portfolio/projects/<slug>/<filename>` using **exactly** the filename below.",
);
push(
  "- Format: **WebP** (preferred) or PNG, captured at 2× device pixel ratio where possible. Keep each file under ~400 KB.",
);
push(
  "- Until a file exists, the site shows a neutral placeholder naming the module — never a broken image. After adding files, rebuild (`npm run build:marketing`) or restart dev.",
);
push(
  "- `cover` screenshots are the project card thumbnail **and** the case-study hero image. Others appear in the case-study gallery (click-to-expand lightbox) and, when linked, beside module descriptions.",
);
push(
  "- Frames are cropped to the stated aspect ratio from the **top**, so keep the important content in the upper part of the capture.",
);
push(
  "- Optional dark-theme variants: add `darkFile` to the screenshot entry; the site swaps it with the theme.",
);
push();
push("## Universal privacy rules (all private company systems)");
push();
push("Use a sanitized demo/staging dataset. Before capturing, remove or replace:");
push();
push("- Real company, customer, supplier and employee names");
push("- Prices, quantities, invoice values and any real financial figures");
push(
  "- Email addresses, phone numbers, GST/tax IDs, street addresses and GPS coordinates of real people or sites",
);
push(
  "- Internal URLs, hostnames, environment banners, browser bookmarks/extensions and OS notifications",
);
push("- API keys, tokens, database names or anything shown in developer tools");
push();
push(
  `## Status: ${all.length} screenshots configured, ${all.filter(({ p, s }) => present(p.slug, s.file)).length} present, ${missingEssential.length} essential missing`,
);
push();
push("| Project | File | Essential | Present |");
push("|---|---|---|---|");
for (const { p, s } of all) {
  push(
    `| ${p.shortTitle} | \`${p.slug}/${s.file}\` | ${s.essential ? "Yes" : "Optional"} | ${present(p.slug, s.file) ? "✅" : "—"} |`,
  );
}
push();

for (const p of PROJECTS) {
  push(`## ${p.title}`);
  push();
  push(
    `Folder: \`public/portfolio/projects/${p.slug}/\` · Case study: \`/portfolio/projects/${p.slug}\`${p.confidential ? " · **Private company system — sanitize everything**" : ""}`,
  );
  push();
  for (const s of [...p.screenshots].sort((a, b) => a.order - b.order)) {
    const where =
      s.role === "cover"
        ? "Project card thumbnail (home + /portfolio/projects) and case-study hero"
        : `Case-study gallery${p.modules.some((m) => m.screenshotId === s.id) ? ` and the “${p.modules.find((m) => m.screenshotId === s.id)!.name}” module card` : ""}`;
    push(`### \`${s.file}\` — ${s.title}${present(p.slug, s.file) ? " ✅" : ""}`);
    push();
    push(`- **Capture:** ${s.capture.page}`);
    push(`- **Must be visible:** ${s.capture.mustShow.join("; ")}`);
    push(`- **Viewport:** ${s.capture.viewport} · **Aspect ratio:** ${s.aspect}`);
    push(`- **Purpose:** ${s.description}`);
    push(`- **Appears in:** ${where}`);
    push(`- **Priority:** ${s.essential ? "Essential" : "Optional"}`);
    push(`- **Alt text (configured):** ${s.alt}`);
    if (s.capture.redact.length) push(`- **Remove / sanitize:** ${s.capture.redact.join("; ")}`);
    if (s.darkFile) push(`- **Dark variant:** \`${s.darkFile}\``);
    push();
  }
  if (p.video) push(`Optional video: \`${p.video.file}\` (${p.video.title})\n`);
}

push("## Optional: demo videos");
push();
push(
  "Any project can show a short demo video at the top of its gallery. Add the file to the project folder (MP4/H.264, ≤ 60 s, ≤ 15 MB, no audio required) and set `video: { file, title, poster? }` in the project's data file.",
);
push();

writeFileSync(path.join(root, "PORTFOLIO_SCREENSHOT_REQUIREMENTS.md"), lines.join("\n"));
console.log(
  `Wrote PORTFOLIO_SCREENSHOT_REQUIREMENTS.md (${all.length} screenshots, ${missingEssential.length} essential missing)`,
);

import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllPosts, getActiveCategorySlugs, getPostsByAuthor, getPostsByCategory, latestPostDate } from "@/lib/blog/posts";
import { CATEGORIES } from "@/content/categories";
import { AUTHORS } from "@/content/authors/authors";
import { RESOURCES, getActiveResourceCategorySlugs } from "@/content/resources/resources";
import { RESOURCE_CATEGORIES } from "@/content/resources/categories";
import { INDUSTRIES } from "@/content/solutions/industries";
import { COMPARISONS } from "@/content/compare/comparisons";
import { getToolEntries } from "@/content/tools/tools";
import { COMMERCIAL_PAGES } from "@/content/seo/commercial-pages";
import { getProjects } from "@/lib/portfolio/projects";

type Route = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  /** Only set from a genuine content date. Never `new Date()`: a lastmod that
   *  changes on every build teaches Google to ignore lastmod for the whole site. */
  lastModified?: string | Date;
};

/**
 * Dates of the last substantive content edit for hand-built pages. Update the
 * entry in the same commit as a real content change (not a typo or title tweak).
 * Pages without an entry simply omit <lastmod>, which is better than a false one.
 * `npm run seo:check` fails if this file ever uses a build-time timestamp.
 */
const STATIC_LASTMOD: Record<string, string> = {
  "/features": "2026-12-07",
  "/features/crm": "2026-12-07",
  "/features/projects": "2026-12-07",
  "/features/client-portal": "2026-12-07",
  "/features/invoices": "2026-12-07",
  "/features/dashboard": "2026-12-07",
  "/features/team-collaboration": "2026-12-07",
  "/features/reporting": "2026-12-07",
  "/features/activity-timeline": "2026-12-07",
  "/features/tasks": "2026-12-07",
};

/** Last substantive content edit of the portfolio (Sana Arif). Bump with real content changes. */
const PORTFOLIO_LASTMOD = "2026-12-08";

const latest = (...dates: (string | Date | undefined)[]) => {
  const times = dates.filter(Boolean).map((d) => new Date(d as string | Date).getTime());
  return times.length ? new Date(Math.max(...times)) : undefined;
};

// Only canonical, indexable, public marketing + legal URLs belong here.
// Excluded on purpose: authenticated app routes (app.trysarion.com), token-gated
// pages, /search and /scorecard/assessment (noindex), blog tag archives
// (noindex), and taxonomy/category hubs that currently have no content.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: Route[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/features", changeFrequency: "monthly", priority: 0.9 },
    { path: "/features/crm", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/projects", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/client-portal", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/invoices", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/dashboard", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/team-collaboration", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/reporting", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/activity-timeline", changeFrequency: "monthly", priority: 0.7 },
    { path: "/features/tasks", changeFrequency: "monthly", priority: 0.7 },
    { path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
    { path: "/products", changeFrequency: "monthly", priority: 0.7 },
    { path: "/products/claude-code-mastery", changeFrequency: "monthly", priority: 0.7 },
    { path: "/free", changeFrequency: "monthly", priority: 0.5 },
    { path: "/scorecard", changeFrequency: "monthly", priority: 0.8 },
    { path: "/portal-demo", changeFrequency: "monthly", priority: 0.6 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/resources", changeFrequency: "monthly", priority: 0.7 },
    { path: "/compare", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools", changeFrequency: "monthly", priority: 0.8 },
    { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
    { path: "/security", changeFrequency: "monthly", priority: 0.6 },
    { path: "/trust", changeFrequency: "monthly", priority: 0.6 },
    { path: "/changelog", changeFrequency: "weekly", priority: 0.5 },
    { path: "/roadmap", changeFrequency: "monthly", priority: 0.5 },
    { path: "/integrations", changeFrequency: "monthly", priority: 0.6 },
    { path: "/customers", changeFrequency: "monthly", priority: 0.5 },
    { path: "/case-studies", changeFrequency: "monthly", priority: 0.5 },
    { path: "/why-sarion", changeFrequency: "monthly", priority: 0.6 },
    { path: "/enterprise", changeFrequency: "monthly", priority: 0.6 },
    { path: "/startup-program", changeFrequency: "monthly", priority: 0.5 },
    { path: "/partners", changeFrequency: "monthly", priority: 0.4 },
    { path: "/affiliate", changeFrequency: "monthly", priority: 0.4 },
    { path: "/status", changeFrequency: "monthly", priority: 0.3 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ].map((r) => ({ ...r, lastModified: STATIC_LASTMOD[r.path] }) as Route);

  const posts = getAllPosts();
  const blogRoutes: Route[] = [
    { path: "/blog", changeFrequency: "weekly", priority: 0.8, lastModified: latestPostDate(posts) },
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: post.pillar ? 0.8 : 0.6,
      lastModified: post.updated ?? post.date,
    })),
  ];

  const active = getActiveCategorySlugs();
  const categoryRoutes: Route[] = CATEGORIES.filter((c) => active.has(c.slug)).map((c) => ({
    path: `/blog/category/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
    lastModified: latestPostDate(getPostsByCategory(c.slug)),
  }));

  const authorRoutes: Route[] = AUTHORS.filter((a) => getPostsByAuthor(a.id).length > 0).map((a) => ({
    path: `/blog/author/${a.id}`,
    changeFrequency: "monthly",
    priority: 0.3,
    lastModified: latestPostDate(getPostsByAuthor(a.id)),
  }));

  const liveResources = RESOURCES.filter((r) => r.status === "live");
  const resourceRoutes: Route[] = liveResources.map((r) => ({
    path: `/resources/${r.category}/${r.slug}`,
    changeFrequency: "monthly",
    priority: r.featured ? 0.7 : 0.5,
    lastModified: r.updatedDate ?? r.addedDate,
  }));

  const activeResourceCategories = getActiveResourceCategorySlugs();
  const resourceCategoryRoutes: Route[] = RESOURCE_CATEGORIES.filter((c) => activeResourceCategories.has(c.slug)).map((c) => ({
    path: `/resources/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
    lastModified: latest(...liveResources.filter((r) => r.category === c.slug).map((r) => r.updatedDate ?? r.addedDate)),
  }));

  const solutionRoutes: Route[] = INDUSTRIES.map((industry) => ({
    path: `/solutions/${industry.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
    lastModified: industry.updatedDate,
  }));

  const comparisonRoutes: Route[] = COMPARISONS.map((c) => ({
    path: `/compare/${c.slug}`,
    changeFrequency: "monthly",
    priority: c.featured ? 0.8 : 0.6,
    lastModified: c.updatedDate ?? c.addedDate,
  }));

  const toolRoutes: Route[] = getToolEntries().map(({ content }) => ({
    path: `/tools/${content.slug}`,
    changeFrequency: "monthly",
    priority: content.featured ? 0.8 : 0.6,
    lastModified: content.updatedDate ?? content.addedDate,
  }));

  const commercialRoutes: Route[] = COMMERCIAL_PAGES.map((page) => ({
    path: `/${page.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
    lastModified: page.updatedDate,
  }));

  // Personal engineering portfolio, served on the marketing domain.
  const portfolioRoutes: Route[] = [
    { path: "/portfolio", changeFrequency: "monthly", priority: 0.6, lastModified: PORTFOLIO_LASTMOD },
    { path: "/portfolio/projects", changeFrequency: "monthly", priority: 0.5, lastModified: PORTFOLIO_LASTMOD },
    { path: "/portfolio/resume", changeFrequency: "monthly", priority: 0.4, lastModified: PORTFOLIO_LASTMOD },
    ...getProjects().map((p) => ({
      path: `/portfolio/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
      lastModified: PORTFOLIO_LASTMOD,
    })),
  ];

  const routes = [
    ...staticRoutes,
    ...commercialRoutes,
    ...blogRoutes,
    ...categoryRoutes,
    ...authorRoutes,
    ...resourceCategoryRoutes,
    ...resourceRoutes,
    ...solutionRoutes,
    ...comparisonRoutes,
    ...toolRoutes,
    ...portfolioRoutes,
  ];

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    ...(r.lastModified ? { lastModified: new Date(r.lastModified) } : {}),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

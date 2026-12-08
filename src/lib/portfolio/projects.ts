import { PROJECTS } from "@/content/portfolio/projects";
import { screenshotSrc } from "@/content/portfolio/screenshots";
import type { Project, Screenshot } from "@/content/portfolio/types";

export function getProjects(): Project[] {
  return PROJECTS;
}

export function getFlagshipProjects(): Project[] {
  return PROJECTS.filter((p) => p.flagship);
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectPath(slug: string) {
  return `/portfolio/projects/${slug}`;
}

/** Previous / next in display order, wrapping around. */
export function getAdjacentProjects(slug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const n = PROJECTS.length;
  return {
    previous: PROJECTS[(index - 1 + n) % n],
    next: PROJECTS[(index + 1) % n],
  };
}

/** Curated `related` slugs first, then category matches, capped at three. */
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const picked = project.related
    .map((slug) => getProject(slug))
    .filter((p): p is Project => Boolean(p) && p!.slug !== project.slug);
  if (picked.length < limit) {
    for (const candidate of PROJECTS) {
      if (picked.length >= limit) break;
      if (candidate.slug === project.slug || picked.includes(candidate)) continue;
      if (candidate.filters.some((f) => project.filters.includes(f))) picked.push(candidate);
    }
  }
  return picked.slice(0, limit);
}

export function sortedScreenshots(project: Project): Screenshot[] {
  return [...project.screenshots].sort((a, b) => a.order - b.order);
}

export function coverScreenshot(project: Project): Screenshot | undefined {
  return project.screenshots.find((s) => s.role === "cover") ?? sortedScreenshots(project)[0];
}

export { screenshotSrc };

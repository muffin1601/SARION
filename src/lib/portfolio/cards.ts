import "server-only";

import type { ProjectCardData } from "@/components/portfolio/project-card";
import type { Project } from "@/content/portfolio/types";
import { resolveScreenshot } from "./assets";
import { coverScreenshot } from "./projects";

export function toCardData(project: Project): ProjectCardData {
  const cover = coverScreenshot(project);
  return {
    slug: project.slug,
    title: project.title,
    shortTitle: project.shortTitle,
    category: project.category,
    context: project.context,
    summary: project.summary,
    stack: project.stack,
    filters: project.filters,
    flagship: project.flagship,
    confidential: project.confidential,
    cover: cover ? resolveScreenshot(project, cover) : null,
  };
}

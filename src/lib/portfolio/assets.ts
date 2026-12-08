import "server-only";

import { existsSync } from "node:fs";
import path from "node:path";

import { screenshotSrc } from "@/content/portfolio/screenshots";
import type { Project, Screenshot } from "@/content/portfolio/types";

/**
 * Build-time check for files in the served `public/` folder. Portfolio pages
 * are statically generated, so a missing screenshot or CV is detected while
 * rendering and replaced by a placeholder — never a broken image.
 *
 * In the marketing workspace `public/` is copied from the repository root by
 * `prepare:assets` before dev/build, so `process.cwd()/public` is always the
 * folder that is actually served.
 */
const PUBLIC_DIR = path.join(process.cwd(), "public");

export function publicAssetExists(publicPath: string): boolean {
  const relative = publicPath.replace(/^\/+/, "");
  if (relative.includes("..")) return false;
  return existsSync(path.join(PUBLIC_DIR, relative));
}

/** Serializable screenshot record handed to client components. */
export interface ResolvedScreenshot {
  id: string;
  title: string;
  description: string;
  alt: string;
  aspect: Screenshot["aspect"];
  module: string;
  src: string | null;
  darkSrc: string | null;
}

export function resolveScreenshot(project: Project, shot: Screenshot): ResolvedScreenshot {
  const src = screenshotSrc(project.slug, shot.file);
  const darkSrc = shot.darkFile ? screenshotSrc(project.slug, shot.darkFile) : null;
  const hasLight = publicAssetExists(src);
  return {
    id: shot.id,
    title: shot.title,
    description: shot.description,
    alt: shot.alt,
    aspect: shot.aspect,
    module: shot.module,
    src: hasLight ? src : null,
    darkSrc: hasLight && darkSrc && publicAssetExists(darkSrc) ? darkSrc : null,
  };
}

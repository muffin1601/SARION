import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

import type { ProjectCategoryId } from "@/content/portfolio/types";
import type { ResolvedScreenshot } from "@/lib/portfolio/assets";
import { ScreenshotFrame } from "./screenshot-frame";
import { TechBadges } from "./ui";
import styles from "./project-card.module.css";

/** Serializable card model — safe to pass into client components. */
export interface ProjectCardData {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  context?: string;
  summary: string;
  stack: string[];
  filters: ProjectCategoryId[];
  flagship: boolean;
  confidential: boolean;
  cover: ResolvedScreenshot | null;
}

export type ProjectCardVariant = "default" | "wide" | "compact";

export function ProjectCard({
  project,
  variant = "default",
  headingLevel = 3,
  priority,
}: {
  project: ProjectCardData;
  variant?: ProjectCardVariant;
  headingLevel?: 2 | 3;
  priority?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const href = `/portfolio/projects/${project.slug}`;
  const stack = variant === "compact" ? project.stack.slice(0, 3) : project.stack.slice(0, 5);

  return (
    <article className={styles.card} data-variant={variant}>
      {variant !== "compact" && project.cover && (
        <div className={styles.thumb}>
          <ScreenshotFrame
            shot={project.cover}
            chrome={false}
            compact
            aspectOverride="16:10"
            priority={priority}
            sizes={
              variant === "wide"
                ? "(max-width: 900px) 100vw, 560px"
                : "(max-width: 900px) 100vw, 380px"
            }
          />
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.category}>{project.category}</span>
          {project.context && <span className={styles.context}>{project.context}</span>}
        </p>
        <Heading className={styles.title}>
          <Link href={href} className={styles.link}>
            {project.title}
          </Link>
        </Heading>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.footer}>
          <TechBadges items={stack} label={`${project.shortTitle} technologies`} />
          <span className={styles.cta} aria-hidden>
            {project.confidential && <Lock size={12} className={styles.lock} />}
            View Case Study <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

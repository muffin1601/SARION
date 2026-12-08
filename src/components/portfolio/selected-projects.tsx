import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { toCardData } from "@/lib/portfolio/cards";
import { getFlagshipProjects, getProjects } from "@/lib/portfolio/projects";
import { ProjectCard } from "./project-card";
import { SectionHeading, uiStyles } from "./ui";
import styles from "./home.module.css";

/**
 * Bento grid of flagship work (Sarion has its own section above). The first
 * and last projects span the full row in a wide layout with the rest in a
 * three-up row between them, so the grid never reads as repeated cards.
 */
export function SelectedProjects() {
  const projects = getFlagshipProjects().filter((p) => p.slug !== "sarion");

  return (
    <section id="projects" className={uiStyles.section} aria-labelledby="projects-title">
      <div className="mContainer">
        <SectionHeading
          id="projects-title"
          kicker="Selected work"
          title="Enterprise, commerce and AI systems"
          lede="Business-critical software built in production environments and as independent products. Private company systems are described without confidential data."
          action={
            <Link href="/portfolio/projects" className={uiStyles.textLink}>
              All {getProjects().length} projects <ArrowRight size={14} aria-hidden />
            </Link>
          }
        />
        <div className={styles.bento}>
          {projects.map((project, i) => {
            const wide = i === 0 || (i === projects.length - 1 && projects.length > 4);
            return (
              <div key={project.slug} className={styles.bentoCell} data-wide={wide || undefined}>
                <ProjectCard project={toCardData(project)} variant={wide ? "wide" : "default"} />
              </div>
            );
          })}
        </div>
        <div className={styles.bentoFooter}>
          <Link href="/portfolio/projects" className="mBtn mBtnSecondary">
            Browse the full project library <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

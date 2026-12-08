import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { EXPERIENCE } from "@/content/portfolio/experience";
import { getProject, projectPath } from "@/lib/portfolio/projects";
import { SectionHeading, uiStyles } from "./ui";
import styles from "./home.module.css";

export function ExperienceTimeline() {
  return (
    <section id="experience" className={uiStyles.section} aria-labelledby="experience-title">
      <div className="mContainer">
        <SectionHeading id="experience-title" kicker="Experience" title="Professional experience" />
        <ol className={styles.timeline}>
          {EXPERIENCE.map((entry) => {
            const projects = entry.projects.map(getProject).filter((p) => p !== undefined);
            return (
              <li key={`${entry.company}-${entry.role}`} className={styles.timelineItem}>
                <div className={styles.timelineWhen}>
                  <span>
                    {entry.start} – {entry.end}
                  </span>
                </div>
                <div className={styles.timelineCard}>
                  <h3 className={styles.timelineRole}>{entry.role}</h3>
                  <p className={styles.timelineCompany}>{entry.company}</p>
                  <p className={styles.timelineSummary}>{entry.summary}</p>
                  {entry.focus.length > 0 && (
                    <ul className={styles.timelineFocus}>
                      {entry.focus.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {projects.length > 0 && (
                    <div className={styles.timelineProjects}>
                      <span>Case studies</span>
                      {projects.map((p) => (
                        <Link key={p.slug} href={projectPath(p.slug)} className={uiStyles.textLink}>
                          {p.shortTitle} <ArrowRight size={14} aria-hidden />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Download, ExternalLink, Mail, Printer } from "lucide-react";

import { EXPERIENCE } from "@/content/portfolio/experience";
import { ABOUT, LINKS, PROFILE, RESUME } from "@/content/portfolio/profile";
import { SKILL_GROUPS } from "@/content/portfolio/skills";
import { getFlagshipProjects, projectPath } from "@/lib/portfolio/projects";
import { PrintButton } from "./print-button";
import styles from "./resume-preview.module.css";

/** Download / open actions, or a graceful notice when the PDF is missing. */
export function ResumeActions({ available }: { available: boolean }) {
  if (!available) {
    return (
      <div className={styles.missing} role="note">
        <p>
          The PDF version is being updated. The full resume is shown below, and a copy is available
          on request.
        </p>
        <a href={`${LINKS.email}?subject=Resume%20request`} className="mBtn mBtnPrimary">
          <Mail size={16} aria-hidden /> Request by email
        </a>
      </div>
    );
  }
  return (
    <div className={styles.actions}>
      <a href={RESUME.path} download={RESUME.downloadName} className="mBtn mBtnLg mBtnPrimary">
        <Download size={16} aria-hidden /> Download PDF
      </a>
      <a href={RESUME.path} target="_blank" rel="noopener" className="mBtn mBtnLg mBtnSecondary">
        <ExternalLink size={16} aria-hidden /> Open in new tab
      </a>
      <PrintButton className={`mBtn mBtnLg mBtnGhost ${styles.print}`}>
        <Printer size={16} aria-hidden /> Print
      </PrintButton>
    </div>
  );
}

/**
 * HTML rendition of the CV, generated from the same portfolio data. Readable
 * on every device (embedded PDFs are not, and the site's frame policy blocks
 * them) and print-friendly via the stylesheet's print rules.
 */
export function ResumePreview() {
  const projects = getFlagshipProjects();
  return (
    <article className={styles.paper} aria-label={`${PROFILE.name} — resume`}>
      <header className={styles.paperHead}>
        <h2 className={styles.paperName}>{PROFILE.name}</h2>
        <p className={styles.paperRole}>
          {PROFILE.designation} | {PROFILE.positioning}
        </p>
        <p className={styles.paperContact}>
          <span>{PROFILE.location}</span>
          <a href={LINKS.email}>{PROFILE.email}</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            linkedin.com/in/sana-arif-8b791b214
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            github.com/muffin1601
          </a>
        </p>
      </header>

      <section className={styles.block}>
        <h3>Professional summary</h3>
        <p>
          {ABOUT.lead} Skilled in full-stack development, system design, database engineering,
          secure APIs, cloud computing, business automation and software modernization.
        </p>
      </section>

      <section className={styles.block}>
        <h3>Technical skills</h3>
        <dl className={styles.skills}>
          {SKILL_GROUPS.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.block}>
        <h3>Professional experience</h3>
        {EXPERIENCE.map((e) => (
          <div key={`${e.company}-${e.role}`} className={styles.job}>
            <div className={styles.jobHead}>
              <p>
                <strong>{e.role}</strong> | {e.company}
              </p>
              <p className={styles.jobDates}>
                {e.start} – {e.end}
              </p>
            </div>
            {e.focus.length > 0 && (
              <ul>
                {e.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className={styles.block}>
        <h3>Key projects</h3>
        <ul className={styles.projects}>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={projectPath(p.slug)}>
                <strong>{p.shortTitle}</strong>
              </Link>
              {p.context ? ` (${p.context})` : ""} — {p.summary}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.block}>
        <h3>Education</h3>
        <div className={styles.jobHead}>
          <p>
            <strong>{PROFILE.education.degree}</strong> — {PROFILE.education.institution}
          </p>
          <p className={styles.jobDates}>{PROFILE.education.period}</p>
        </div>
      </section>
    </article>
  );
}

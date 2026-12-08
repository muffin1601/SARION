import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Info, Lock, Mail } from "lucide-react";

import { LINKS } from "@/content/portfolio/profile";
import type { Project, TechGroup } from "@/content/portfolio/types";
import type { ResolvedScreenshot } from "@/lib/portfolio/assets";
import { toCardData } from "@/lib/portfolio/cards";
import { ProjectCard } from "./project-card";
import { ScreenshotFrame } from "./screenshot-frame";
import { TechBadges } from "./ui";
import styles from "./case-study.module.css";

export const CASE_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Business problem" },
  { id: "solution", label: "Engineering solution" },
  { id: "contributions", label: "My contributions" },
  { id: "architecture", label: "Architecture" },
  { id: "modules", label: "Core modules" },
  { id: "challenges", label: "Challenges" },
  { id: "gallery", label: "Gallery" },
  { id: "stack", label: "Technology" },
  { id: "highlights", label: "Highlights" },
] as const;

export function CaseHero({
  project,
  cover,
}: {
  project: Project;
  cover: ResolvedScreenshot | null;
}) {
  return (
    <header className={styles.hero}>
      <div className="mContainer">
        <p className={styles.heroCategory}>{project.category}</p>
        <h1 className={styles.heroTitle}>{project.title}</h1>
        <p className={styles.heroLede}>{project.description}</p>

        <dl className={styles.heroMeta}>
          {project.context && (
            <div>
              <dt>Context</dt>
              <dd>{project.context}</dd>
            </div>
          )}
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className={styles.heroStack}>
            <dt>Stack</dt>
            <dd>
              <TechBadges
                items={project.stack}
                label={`${project.shortTitle} primary stack`}
                strong
              />
            </dd>
          </div>
        </dl>

        <div className={styles.heroActions}>
          {project.liveUrl && (
            <a href={project.liveUrl} className="mBtn mBtnPrimary">
              Visit {project.shortTitle} <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
          <Link href={LINKS.projects} className="mBtn mBtnSecondary">
            <ArrowLeft size={16} aria-hidden /> All projects
          </Link>
          {project.confidential && (
            <span className={styles.private}>
              <Lock size={13} aria-hidden /> Private company system — described without confidential
              data
            </span>
          )}
        </div>

        {cover && (
          <div className={styles.heroShot}>
            <ScreenshotFrame
              shot={cover}
              priority
              sizes="(max-width: 1120px) 100vw, 1072px"
              label={cover.title}
            />
          </div>
        )}
      </div>
    </header>
  );
}

export function CaseToc({ available }: { available: Set<string> }) {
  return (
    <nav className={styles.toc} aria-label="Case study sections">
      <p className={styles.tocTitle}>On this page</p>
      <ol>
        {CASE_SECTIONS.filter((s) => available.has(s.id)).map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CaseSection({
  id,
  index,
  title,
  lede,
  children,
}: {
  id: string;
  index: number;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.sectionHead}>
        <span className={styles.sectionIndex}>{String(index).padStart(2, "0")}</span>
        <h2 id={`${id}-title`} className={styles.sectionTitle}>
          {title}
        </h2>
      </div>
      {lede && <p className={styles.sectionLede}>{lede}</p>}
      {children}
    </section>
  );
}

export function Overview({ project }: { project: Project }) {
  return (
    <div className={styles.overview}>
      <div className={styles.prose}>
        {project.overview.paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
      <aside className={styles.audience}>
        <h3>Who uses it</h3>
        <ul>
          {project.overview.audience.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export function PointGrid({
  points,
  tone,
}: {
  points: { title: string; body: string }[];
  tone: "problem" | "solution";
}) {
  return (
    <ul className={styles.points} data-tone={tone}>
      {points.map((p) => (
        <li key={p.title} className={styles.point}>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function Contributions({ items }: { items: string[] }) {
  return (
    <ol className={styles.contributions}>
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ol>
  );
}

export function Modules({
  project,
  shots,
}: {
  project: Project;
  shots: Map<string, ResolvedScreenshot>;
}) {
  return (
    <div className={styles.modules}>
      {project.modules.map((m) => {
        const shot = m.screenshotId ? shots.get(m.screenshotId) : undefined;
        return (
          <article key={m.name} className={styles.module} data-has-shot={shot ? true : undefined}>
            {shot && (
              <div className={styles.moduleShot}>
                <ScreenshotFrame
                  shot={shot}
                  chrome={false}
                  compact
                  aspectOverride="16:10"
                  sizes="(max-width: 720px) 100vw, 360px"
                />
              </div>
            )}
            <div className={styles.moduleBody}>
              <h3>{m.name}</h3>
              <p>{m.description}</p>
              <TechBadges items={m.capabilities} label={`${m.name} capabilities`} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Challenges({ items }: { items: Project["challenges"] }) {
  return (
    <div className={styles.challenges}>
      {items.map((c, i) => (
        <article key={c.title} className={styles.challenge}>
          <h3>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {c.title}
          </h3>
          <dl>
            <div>
              <dt>Problem</dt>
              <dd>{c.problem}</dd>
            </div>
            <div>
              <dt>Technical solution</dt>
              <dd>{c.solution}</dd>
            </div>
            <div>
              <dt>Outcome</dt>
              <dd>{c.outcome}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

const GROUP_ORDER: TechGroup[] = [
  "Frontend",
  "Backend",
  "Database",
  "Infrastructure",
  "Security",
  "Testing",
  "Integrations",
  "AI & Media",
];

export function StackTable({ stack }: { stack: Project["techStack"] }) {
  return (
    <dl className={styles.stack}>
      {GROUP_ORDER.filter((g) => stack[g]?.length).map((g) => (
        <div key={g} className={styles.stackRow}>
          <dt>{g}</dt>
          <dd>
            <TechBadges items={stack[g]!} label={`${g} technologies`} strong />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Highlights({ project }: { project: Project }) {
  return (
    <div className={styles.highlightsWrap}>
      {project.metrics.length > 0 && (
        <dl className={styles.metrics}>
          {project.metrics.map((m) => (
            <div key={m.label} className={styles.metric}>
              <dd className={styles.metricValue}>{m.value}</dd>
              <dt className={styles.metricLabel}>{m.label}</dt>
              <dd className={styles.metricScope}>{m.scope}</dd>
            </div>
          ))}
        </dl>
      )}
      {project.notes?.map((n) => (
        <p key={n} className={styles.note}>
          <Info size={15} aria-hidden /> {n}
        </p>
      ))}
    </div>
  );
}

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section className={styles.related} aria-labelledby="related-title">
      <div className="mContainer">
        <h2 id="related-title" className={styles.relatedTitle}>
          Related case studies
        </h2>
        <div className={styles.relatedGrid}>
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={toCardData(p)} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseNavigation({ previous, next }: { previous: Project; next: Project }) {
  return (
    <div className={styles.caseNav}>
      <nav aria-label="More case studies">
        <div className={`mContainer ${styles.caseNavInner}`}>
          <Link
            href={`/portfolio/projects/${previous.slug}`}
            className={styles.adjacent}
            rel="prev"
          >
            <span className={styles.adjacentLabel}>
              <ArrowLeft size={14} aria-hidden /> Previous project
            </span>
            <span className={styles.adjacentTitle}>{previous.shortTitle}</span>
          </Link>
          <Link href={LINKS.projects} className={styles.allProjects}>
            Back to all projects
          </Link>
          <Link
            href={`/portfolio/projects/${next.slug}`}
            className={`${styles.adjacent} ${styles.adjacentNext}`}
            rel="next"
          >
            <span className={styles.adjacentLabel}>
              Next project <ArrowRight size={14} aria-hidden />
            </span>
            <span className={styles.adjacentTitle}>{next.shortTitle}</span>
          </Link>
        </div>
      </nav>
      <aside className={`mContainer ${styles.cta}`} aria-label="Contact">
        <div>
          <h2 className={styles.ctaTitle}>Discuss this project or a role</h2>
          <p className={styles.ctaText}>
            Happy to walk through the architecture and decisions in more depth.
          </p>
        </div>
        <div className={styles.ctaActions}>
          <a href={LINKS.email} className="mBtn mBtnPrimary">
            <Mail size={16} aria-hidden /> Contact me
          </a>
          <Link href={LINKS.resume} className="mBtn mBtnSecondary">
            <FileText size={16} aria-hidden /> View resume
          </Link>
        </div>
      </aside>
    </div>
  );
}

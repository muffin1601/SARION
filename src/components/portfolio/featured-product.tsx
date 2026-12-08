import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { resolveScreenshot } from "@/lib/portfolio/assets";
import { coverScreenshot, getProject, projectPath } from "@/lib/portfolio/projects";
import { ScreenshotFrame } from "./screenshot-frame";
import { SectionHeading, TechBadges, uiStyles } from "./ui";
import styles from "./home.module.css";

const CAPABILITIES = [
  "Agency CRM",
  "Client portals",
  "Projects & tasks",
  "Proposals",
  "Invoicing & recurring billing",
  "Time tracking",
  "Workflow automation",
  "Subscription management",
  "Financial dashboards",
];

const HIGHLIGHTS = [
  {
    title: "Multi-tenant architecture",
    body: "One shared schema with application-level tenant isolation on every query.",
  },
  {
    title: "Event-driven automation",
    body: "Rules evaluated after each triggering transaction commits.",
  },
  {
    title: "Idempotent recurring billing",
    body: "A unique constraint per billing cycle makes re-runs safe.",
  },
  {
    title: "Secure subscription webhooks",
    body: "HMAC-verified, ledger-backed Lemon Squeezy events.",
  },
  {
    title: "Modular architecture",
    body: "Typed services shared across independently built workspaces.",
  },
  {
    title: "Independent deployments",
    body: "Marketing and application ship as separate Next.js deployments.",
  },
];

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Better Auth",
  "Lemon Squeezy",
  "Resend",
  "Docker",
  "GitHub Actions",
];

/** Dedicated Sarion showcase on the main portfolio page. */
export function FeaturedProduct() {
  const project = getProject("sarion");
  if (!project) return null;
  const cover = coverScreenshot(project);

  return (
    <section
      id="sarion"
      className={`${uiStyles.section} ${uiStyles.sectionAlt}`}
      aria-labelledby="sarion-title"
    >
      <div className="mContainer">
        <SectionHeading
          id="sarion-title"
          kicker="Featured product · Founder & Software Engineer"
          title="Sarion — a multi-tenant SaaS platform for agency operations"
          lede="An independently developed product I founded, designed and engineered end to end. Agencies run clients, delivery, billing and automation from one workspace, and give their own clients a secure portal."
        />

        <div className={styles.sarionGrid}>
          <div className={styles.sarionShot}>
            {cover && (
              <ScreenshotFrame
                shot={resolveScreenshot(project, cover)}
                label="app.trysarion.com"
                sizes="(max-width: 980px) 100vw, 760px"
              />
            )}
          </div>

          <div className={styles.sarionAside}>
            <h3 className={styles.asideTitle}>Product scope</h3>
            <ul className={styles.capabilities}>
              {CAPABILITIES.map((c) => (
                <li key={c}>
                  <Check size={14} aria-hidden /> {c}
                </li>
              ))}
            </ul>
            <h3 className={styles.asideTitle}>Stack</h3>
            <TechBadges items={STACK} label="Sarion technology stack" />
            <div className={styles.sarionActions}>
              <a href={project.liveUrl} className="mBtn mBtnPrimary">
                Visit Sarion <ArrowUpRight size={16} aria-hidden />
              </a>
              <Link href={projectPath(project.slug)} className="mBtn mBtnSecondary">
                View Case Study <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <ul className={styles.highlights} aria-label="Sarion engineering highlights">
          {HIGHLIGHTS.map((h, i) => (
            <li key={h.title} className={styles.highlight}>
              <span className={styles.highlightIndex}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{h.title}</h3>
              <p>{h.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

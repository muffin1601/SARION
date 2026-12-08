import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { LINKS, PROFILE } from "@/content/portfolio/profile";
import { GitHubIcon, LinkedInIcon } from "./icons";
import styles from "./home.module.css";

/**
 * The engineering layers this work spans, each tied to systems that exercise
 * it. Rendered as a stacked architecture composition — not a fake dashboard.
 */
const LAYERS = [
  {
    layer: "Interface",
    items: ["React", "Next.js", "PWA", "Canvas"],
    systems: "Sarion · Field Ops · Customizer",
  },
  {
    layer: "API & Services",
    items: ["REST", "Server actions", "Webhooks", "Scheduled jobs"],
    systems: "CRM · Sarion · ERP",
  },
  {
    layer: "Security",
    items: ["RBAC", "RLS", "HMAC", "Tenant isolation"],
    systems: "Sarion · ERP · Sarion OS",
  },
  {
    layer: "Data",
    items: ["PostgreSQL", "Firestore", "MongoDB", "pgvector"],
    systems: "ERP · CRM · AI Copilot",
  },
  {
    layer: "Automation & AI",
    items: ["Event engine", "RAG", "OCR", "Whisper"],
    systems: "Sarion · AI Copilot · Studio",
  },
  {
    layer: "Cloud & Delivery",
    items: ["Docker", "GitHub Actions", "Firebase", "Supabase"],
    systems: "Sarion · ERP · Sarion OS",
  },
];

export function PortfolioHero() {
  return (
    <section className={styles.hero} aria-labelledby="portfolio-title">
      <div className={`mContainer ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.heroMeta}>
            <span className={styles.statusDot} aria-hidden />
            {PROFILE.positioning}
          </p>
          <h1 id="portfolio-title" className={styles.heroTitle}>
            {PROFILE.name}
            <span className={styles.heroDesignation}>{PROFILE.designation}</span>
          </h1>
          <p className={styles.heroLede}>{PROFILE.intro}</p>
          <p className={styles.heroSub}>
            Architecture, frontend, backend, databases, security, automation and cloud
            infrastructure — designed and shipped as complete products.
          </p>
          <div className={styles.heroActions}>
            <Link href={LINKS.projects} className="mBtn mBtnLg mBtnPrimary">
              Explore My Projects <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href={LINKS.resume} className="mBtn mBtnLg mBtnSecondary">
              <Download size={16} aria-hidden /> Download Resume
            </Link>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`mBtn mBtnLg mBtnGhost ${styles.heroLinkedIn}`}
            >
              <LinkedInIcon width={16} height={16} /> LinkedIn
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`mBtn mBtnLg mBtnGhost ${styles.heroLinkedIn}`}
            >
              <GitHubIcon width={16} height={16} /> GitHub
            </a>
          </div>
          <p className={styles.heroLocation}>
            <MapPin size={14} aria-hidden /> {PROFILE.location}
          </p>
        </div>

        <figure className={styles.stack} aria-label="Engineering layers covered across projects">
          <figcaption className={styles.stackHead}>
            <span>System composition</span>
            <span className={styles.stackHeadRight}>Layer · Built in</span>
          </figcaption>
          <ol className={styles.stackList}>
            {LAYERS.map((row, i) => (
              <li
                key={row.layer}
                className={styles.stackRow}
                style={{ animationDelay: `${120 + i * 70}ms` }}
              >
                <span className={styles.stackIndex} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={styles.stackBody}>
                  <span className={styles.stackLayer}>{row.layer}</span>
                  <span className={styles.stackItems}>
                    {row.items.map((item) => (
                      <span key={item} className={styles.stackChip}>
                        {item}
                      </span>
                    ))}
                  </span>
                </div>
                <span className={styles.stackSystems}>{row.systems}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}

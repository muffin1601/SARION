import Image from "next/image";
import Link from "next/link";

import { LINKS, PROFILE } from "@/content/portfolio/profile";
import styles from "./portfolio-footer.module.css";

export function PortfolioFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`mContainer ${styles.inner}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{PROFILE.name}</p>
          <p className={styles.role}>
            {PROFILE.designation} · {PROFILE.location}
          </p>
        </div>
        <nav className={styles.links} aria-label="Portfolio footer">
          <Link href="/portfolio">Portfolio</Link>
          <Link href={LINKS.projects}>Projects</Link>
          <Link href={LINKS.resume}>Resume</Link>
          <a href={LINKS.email}>Email</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </div>
      <div className={`mContainer ${styles.bottom}`}>
        <p>© 2026 {PROFILE.name}</p>
        <a href={LINKS.sarion} className={styles.sarion} aria-label="Sarion — trysarion.com">
          <span>Hosted on</span>
          <Image
            src="/light-theme-logo-SARION.png"
            alt="Sarion"
            width={73}
            height={24}
            className={styles.logoLight}
          />
          <Image
            src="/dark-theme-logo-SARION.png"
            alt="Sarion"
            width={63}
            height={24}
            className={styles.logoDark}
          />
        </a>
      </div>
    </footer>
  );
}

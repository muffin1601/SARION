"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { ThemeToggle } from "@/components/marketing/theme-toggle";
import { LINKS, PROFILE } from "@/content/portfolio/profile";
import styles from "./portfolio-nav.module.css";

const NAV = [
  { label: "About", href: "/portfolio#about" },
  { label: "Experience", href: "/portfolio#experience" },
  { label: "Projects", href: "/portfolio/projects", match: "/portfolio/projects" },
  { label: "Technical Skills", href: "/portfolio#skills" },
  { label: "Resume", href: "/portfolio/resume", match: "/portfolio/resume" },
  { label: "Contact", href: "/portfolio#contact" },
];

/** Portfolio-specific navigation, in the Sarion visual language. */
export function PortfolioNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (match?: string) => Boolean(match && pathname?.startsWith(match));

  return (
    <header className={styles.nav}>
      <a href="#main" className={`mBtn mBtnPrimary ${styles.skip}`}>
        Skip to content
      </a>
      <div className={`mContainer ${styles.row}`}>
        <Link
          href="/portfolio"
          className={styles.brand}
          aria-label={`${PROFILE.name} — portfolio home`}
        >
          <span className={styles.mark} aria-hidden>
            SA
          </span>
          <span className={styles.brandText}>
            <span className={styles.name}>{PROFILE.name}</span>
            <span className={styles.role}>{PROFILE.designation}</span>
          </span>
        </Link>

        <nav className={styles.links} aria-label="Portfolio">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.link}
              data-active={isActive(item.match) || undefined}
              aria-current={isActive(item.match) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <a href={LINKS.sarion} className={styles.sarion}>
            Sarion <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="portfolio-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav id="portfolio-mobile-nav" className={styles.mobile} aria-label="Portfolio">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              data-active={isActive(item.match) || undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className={styles.mobileRow}>
            <a href={LINKS.sarion} className={styles.sarion}>
              Visit Sarion <ArrowUpRight size={14} aria-hidden />
            </a>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}

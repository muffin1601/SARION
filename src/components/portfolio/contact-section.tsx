import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";

import { LINKS, PROFILE } from "@/content/portfolio/profile";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { uiStyles } from "./ui";
import styles from "./home.module.css";

export function ContactSection() {
  const items = [
    {
      label: "Email",
      value: PROFILE.email,
      href: LINKS.email,
      icon: <Mail size={18} aria-hidden />,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "in/sana-arif-8b791b214",
      href: LINKS.linkedin,
      icon: <LinkedInIcon width={18} height={18} />,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/muffin1601",
      href: LINKS.github,
      icon: <GitHubIcon width={18} height={18} />,
      external: true,
    },
    {
      label: "Resume",
      value: "Preview & download PDF",
      href: LINKS.resume,
      icon: <FileText size={18} aria-hidden />,
      internal: true,
    },
    {
      label: "Sarion",
      value: "trysarion.com",
      href: LINKS.sarion,
      icon: <ArrowUpRight size={18} aria-hidden />,
      external: false,
    },
  ];

  return (
    <section id="contact" className={uiStyles.section} aria-labelledby="contact-title">
      <div className={`mContainer ${styles.contact}`}>
        <div className={styles.contactCopy}>
          <span className={uiStyles.kicker}>Contact</span>
          <h2 id="contact-title" className={styles.contactTitle}>
            Let&rsquo;s talk about the systems you are building.
          </h2>
          <p className={styles.contactLede}>
            For engineering roles and technical conversations, email is the fastest way to reach me.
          </p>
          <a href={LINKS.email} className="mBtn mBtnLg mBtnPrimary">
            <Mail size={16} aria-hidden /> {PROFILE.email}
          </a>
        </div>
        <ul className={styles.contactList}>
          {items.map((item) => {
            const content = (
              <>
                <span className={styles.contactIcon}>{item.icon}</span>
                <span className={styles.contactText}>
                  <span className={styles.contactLabel}>{item.label}</span>
                  <span className={styles.contactValue}>{item.value}</span>
                </span>
                <ArrowUpRight size={16} className={styles.contactArrow} aria-hidden />
              </>
            );
            return (
              <li key={item.label}>
                {item.internal ? (
                  <Link href={item.href} className={styles.contactItem}>
                    {content}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className={styles.contactItem}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {content}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

import styles from "./ui.module.css";

export { styles as uiStyles };

export function SectionHeading({
  kicker,
  title,
  lede,
  id,
  as: Heading = "h2",
  action,
}: {
  kicker?: string;
  title: string;
  lede?: string;
  id?: string;
  as?: "h1" | "h2";
  action?: ReactNode;
}) {
  const heading = (
    <div className={styles.heading}>
      {kicker && <span className={styles.kicker}>{kicker}</span>}
      <Heading id={id} className={styles.title}>
        {title}
      </Heading>
      {lede && <p className={styles.lede}>{lede}</p>}
    </div>
  );
  if (!action) return heading;
  return (
    <div className={styles.headingRow}>
      {heading}
      {action}
    </div>
  );
}

export function TechBadges({
  items,
  strong,
  label,
}: {
  items: readonly string[];
  strong?: boolean;
  label?: string;
}) {
  return (
    <ul className={styles.badges} aria-label={label ?? "Technologies"}>
      {items.map((item) => (
        <li key={item} className={`${styles.badge} ${strong ? styles.badgeStrong : ""}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

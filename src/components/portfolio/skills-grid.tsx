import { SKILL_GROUPS } from "@/content/portfolio/skills";
import { SectionHeading, TechBadges, uiStyles } from "./ui";
import styles from "./home.module.css";

export function SkillsGrid() {
  return (
    <section
      id="skills"
      className={`${uiStyles.section} ${uiStyles.sectionAlt}`}
      aria-labelledby="skills-title"
    >
      <div className="mContainer">
        <SectionHeading
          id="skills-title"
          kicker="Technical skills"
          title="Technical expertise"
          lede="Grouped by the layer of the system they belong to."
        />
        <div className={styles.skills}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className={styles.skillGroup}>
              <h3 className={styles.skillLabel}>{group.label}</h3>
              <TechBadges items={group.skills} label={`${group.label} skills`} strong />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

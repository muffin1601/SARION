import { ABOUT, OVERVIEW_METRICS, PROFILE } from "@/content/portfolio/profile";
import { SectionHeading, uiStyles } from "./ui";
import styles from "./home.module.css";

/** Compact, attributed metrics strip. */
export function EngineeringOverview() {
  return (
    <section className={styles.metricsBand} aria-label="Engineering overview">
      <div className="mContainer">
        <dl className={styles.metrics}>
          {OVERVIEW_METRICS.map((m) => (
            <div key={m.label} className={styles.metric}>
              <dt className={styles.metricLabel}>{m.label}</dt>
              <dd className={styles.metricValue}>{m.value}</dd>
              <dd className={styles.metricScope}>{m.scope}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className={uiStyles.section} aria-labelledby="about-title">
      <div className={`mContainer ${styles.aboutGrid}`}>
        <div>
          <SectionHeading
            id="about-title"
            kicker="About"
            title="Engineering complete business software"
          />
          <dl className={styles.aboutFacts}>
            <div>
              <dt>Education</dt>
              <dd>
                {PROFILE.education.degree}
                <span>
                  {PROFILE.education.institution} · {PROFILE.education.period}
                </span>
              </dd>
            </div>
            <div>
              <dt>Independent product</dt>
              <dd>
                {PROFILE.independentProduct.role}, {PROFILE.independentProduct.name}
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{PROFILE.location}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.aboutBody}>
          <p className={styles.aboutLead}>{ABOUT.lead}</p>
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
          <ul className={styles.focusList} aria-label="Areas of focus">
            {ABOUT.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

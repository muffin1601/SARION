import { siteConfig } from "@/config/site";
import { EXPERIENCE } from "@/content/portfolio/experience";
import { LINKS, PROFILE } from "@/content/portfolio/profile";
import { SKILL_GROUPS } from "@/content/portfolio/skills";
import type { Project } from "@/content/portfolio/types";

const PERSON_ID = `${siteConfig.url}/portfolio#person`;

/** schema.org Person for Sana Arif — referenced by @id from every portfolio page. */
export function portfolioPersonSchema() {
  const current = EXPERIENCE.find((e) => e.end === "Present");
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    jobTitle: PROFILE.designation,
    description: PROFILE.intro,
    url: `${siteConfig.url}/portfolio`,
    email: `mailto:${PROFILE.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
    sameAs: [LINKS.linkedin, LINKS.github],
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
    alumniOf: { "@type": "CollegeOrUniversity", name: PROFILE.education.institution },
    knowsAbout: SKILL_GROUPS.flatMap((g) => g.skills).slice(0, 40),
  };
}

/** ProfilePage wrapping the Person — the main /portfolio page. */
export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/portfolio#profile`,
    url: `${siteConfig.url}/portfolio`,
    name: `${PROFILE.name} — ${PROFILE.designation}`,
    mainEntity: portfolioPersonSchema(),
  };
}

/** CreativeWork for a case study; Sarion additionally links its live product. */
export function caseStudySchema(project: Project) {
  const url = `${siteConfig.url}/portfolio/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: project.title,
    headline: project.title,
    description: project.seo.description,
    url,
    genre: project.category,
    keywords: project.stack.join(", "),
    inLanguage: "en",
    author: { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name },
    about: {
      "@type": "SoftwareApplication",
      name: project.shortTitle,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      ...(project.liveUrl ? { url: project.liveUrl } : {}),
    },
  };
}

export function projectCollectionSchema(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Software projects by ${PROFILE.name}`,
    url: `${siteConfig.url}/portfolio/projects`,
    author: { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${siteConfig.url}/portfolio/projects/${p.slug}`,
      })),
    },
  };
}

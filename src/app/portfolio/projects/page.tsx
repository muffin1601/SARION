import type { Metadata } from "next";

import { BreadcrumbNav } from "@/components/marketing/breadcrumb-nav";
import { ProjectLibrary } from "@/components/portfolio/project-library";
import { SectionHeading, uiStyles } from "@/components/portfolio/ui";
import { JsonLd } from "@/components/seo/json-ld";
import { PROJECT_CATEGORIES } from "@/content/portfolio/categories";
import { toCardData } from "@/lib/portfolio/cards";
import { getProjects } from "@/lib/portfolio/projects";
import { projectCollectionSchema } from "@/lib/portfolio/schema";
import { breadcrumbSchema } from "@/lib/seo/schema";

const TITLE = "Software Projects & Case Studies";
const DESCRIPTION =
  "Software engineering case studies by Sana Arif: multi-tenant SaaS, enterprise ERP and CRM, GPS field operations, financial pricing, commerce, RAG and AI media systems.";

const OG_IMAGE = {
  url: "/portfolio/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Sana Arif — Software Development Engineer",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/portfolio/projects" },
  openGraph: {
    title: `${TITLE} | Sana Arif`,
    description: DESCRIPTION,
    url: "/portfolio/projects",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Sana Arif`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const TRAIL = [
  { name: "Portfolio", path: "/portfolio" },
  { name: "Projects", path: "/portfolio/projects" },
];

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <JsonLd id="projects-collection" data={projectCollectionSchema(projects)} />
      <JsonLd id="projects-breadcrumb" data={breadcrumbSchema(TRAIL)} />
      <section className={uiStyles.sectionTight}>
        <div className="mContainer">
          <BreadcrumbNav trail={TRAIL} />
          <div style={{ marginTop: "var(--m-space-5)" }}>
            <SectionHeading
              as="h1"
              kicker="Project library"
              title="Software I have designed and built"
              lede="Complete systems — SaaS platforms, enterprise applications, geospatial and financial software, and AI applications. Filter by category or search by technology."
            />
          </div>
          <ProjectLibrary projects={projects.map(toCardData)} categories={PROJECT_CATEGORIES} />
        </div>
      </section>
    </>
  );
}

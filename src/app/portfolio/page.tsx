import type { Metadata } from "next";

import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceTimeline } from "@/components/portfolio/experience-timeline";
import { FeaturedProduct } from "@/components/portfolio/featured-product";
import { AboutSection, EngineeringOverview } from "@/components/portfolio/overview-sections";
import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { SelectedProjects } from "@/components/portfolio/selected-projects";
import { SkillsGrid } from "@/components/portfolio/skills-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { profilePageSchema } from "@/lib/portfolio/schema";

const TITLE = "Sana Arif | Software Development Engineer & Full Stack Engineer";
const DESCRIPTION =
  "Explore Sana Arif's software engineering portfolio featuring enterprise ERP and CRM systems, multi-tenant SaaS platforms, AI applications, cloud architecture and business automation.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "profile",
    title: TITLE,
    description: DESCRIPTION,
    url: "/portfolio",
    siteName: "Sana Arif — Portfolio",
    firstName: "Sana",
    lastName: "Arif",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd id="portfolio-profile" data={profilePageSchema()} />
      <JsonLd
        id="portfolio-breadcrumb"
        data={breadcrumbSchema([{ name: "Portfolio", path: "/portfolio" }])}
      />
      <PortfolioHero />
      <EngineeringOverview />
      <AboutSection />
      <FeaturedProduct />
      <SelectedProjects />
      <ExperienceTimeline />
      <SkillsGrid />
      <ContactSection />
    </>
  );
}

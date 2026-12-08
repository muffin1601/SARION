import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbNav } from "@/components/marketing/breadcrumb-nav";
import { ArchitectureDiagram } from "@/components/portfolio/architecture-diagram";
import {
  CaseHero,
  CaseNavigation,
  CaseSection,
  CaseToc,
  Challenges,
  Contributions,
  Highlights,
  Modules,
  Overview,
  PointGrid,
  RelatedProjects,
  StackTable,
} from "@/components/portfolio/case-study";
import caseStyles from "@/components/portfolio/case-study.module.css";
import { ScreenshotGallery } from "@/components/portfolio/screenshot-gallery";
import { JsonLd } from "@/components/seo/json-ld";
import { screenshotSrc } from "@/content/portfolio/screenshots";
import { publicAssetExists, resolveScreenshot } from "@/lib/portfolio/assets";
import {
  coverScreenshot,
  getAdjacentProjects,
  getProject,
  getProjects,
  getRelatedProjects,
  sortedScreenshots,
} from "@/lib/portfolio/projects";
import { caseStudySchema } from "@/lib/portfolio/schema";
import { breadcrumbSchema } from "@/lib/seo/schema";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/portfolio/projects/${project.slug}`;
  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.seo.title} | Sana Arif`,
      description: project.seo.description,
      url,
      authors: ["Sana Arif"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.seo.title} | Sana Arif`,
      description: project.seo.description,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const shots = sortedScreenshots(project).map((s) => resolveScreenshot(project, s));
  const shotMap = new Map(shots.map((s) => [s.id, s]));
  const cover = coverScreenshot(project);
  const coverResolved = cover ? (shotMap.get(cover.id) ?? null) : null;
  const galleryShots = shots.filter((s) => s.id !== cover?.id);
  const videoSrc = project.video ? screenshotSrc(project.slug, project.video.file) : null;
  const video =
    project.video && videoSrc && publicAssetExists(videoSrc)
      ? {
          src: videoSrc,
          title: project.video.title,
          poster: project.video.poster
            ? screenshotSrc(project.slug, project.video.poster)
            : undefined,
        }
      : null;

  const { previous, next } = getAdjacentProjects(project.slug);
  const related = getRelatedProjects(project);
  const hasHighlights = project.metrics.length > 0 || (project.notes?.length ?? 0) > 0;

  const available = new Set<string>([
    "overview",
    "problem",
    "solution",
    "contributions",
    "architecture",
    "modules",
    "challenges",
    ...(galleryShots.length > 0 || video ? ["gallery"] : []),
    "stack",
    ...(hasHighlights ? ["highlights"] : []),
  ]);
  let n = 0;
  const idx = () => ++n;

  const trail = [
    { name: "Portfolio", path: "/portfolio" },
    { name: "Projects", path: "/portfolio/projects" },
    { name: project.shortTitle, path: `/portfolio/projects/${project.slug}` },
  ];

  return (
    <>
      <JsonLd id="case-study" data={caseStudySchema(project)} />
      <JsonLd id="case-study-breadcrumb" data={breadcrumbSchema(trail)} />
      <div className="mContainer" style={{ paddingTop: "var(--m-space-5)" }}>
        <BreadcrumbNav trail={trail} />
      </div>
      <CaseHero project={project} cover={coverResolved} />

      <div className={`mContainer ${caseStyles.layout}`}>
        <CaseToc available={available} />
        <div className={caseStyles.content}>
          <CaseSection id="overview" index={idx()} title="Project overview">
            <Overview project={project} />
          </CaseSection>
          <CaseSection
            id="problem"
            index={idx()}
            title="Business problem"
            lede={project.problem.intro}
          >
            <PointGrid points={project.problem.points} tone="problem" />
          </CaseSection>
          <CaseSection
            id="solution"
            index={idx()}
            title="Engineering solution"
            lede={project.solution.intro}
          >
            <PointGrid points={project.solution.points} tone="solution" />
          </CaseSection>
          <CaseSection id="contributions" index={idx()} title="My contributions">
            <Contributions items={project.contributions} />
          </CaseSection>
          <CaseSection id="architecture" index={idx()} title="System architecture">
            <ArchitectureDiagram diagram={project.architecture} />
          </CaseSection>
          <CaseSection id="modules" index={idx()} title="Core modules & features">
            <Modules project={project} shots={shotMap} />
          </CaseSection>
          <CaseSection id="challenges" index={idx()} title="Engineering challenges & solutions">
            <Challenges items={project.challenges} />
          </CaseSection>
          {available.has("gallery") && (
            <CaseSection id="gallery" index={idx()} title="Application gallery">
              <ScreenshotGallery shots={galleryShots} video={video} />
            </CaseSection>
          )}
          <CaseSection id="stack" index={idx()} title="Technology stack">
            <StackTable stack={project.techStack} />
          </CaseSection>
          {hasHighlights && (
            <CaseSection id="highlights" index={idx()} title="Engineering highlights">
              <Highlights project={project} />
            </CaseSection>
          )}
        </div>
      </div>

      <RelatedProjects projects={related} />
      <CaseNavigation previous={previous} next={next} />
    </>
  );
}

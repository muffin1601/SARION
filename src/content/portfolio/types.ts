/**
 * Portfolio content model. Every portfolio page renders from these typed
 * records, so content changes never require touching page layouts.
 * See PORTFOLIO_MAINTENANCE_GUIDE.md for how to edit them.
 */

export type ProjectCategoryId =
  | "saas"
  | "enterprise"
  | "ai"
  | "commerce"
  | "geospatial"
  | "interactive";

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: string;
}

/** Aspect ratios used by screenshot frames and placeholders (width / height). */
export type ScreenshotAspect = "16:10" | "16:9" | "4:3" | "3:2" | "9:16" | "1:1";

export interface Screenshot {
  /** Stable id, referenced by modules (`screenshotId`). */
  id: string;
  /** File name inside public/portfolio/projects/<slug>/. */
  file: string;
  /** Optional dark-theme capture inside the same folder; swapped with the theme. */
  darkFile?: string;
  title: string;
  description: string;
  alt: string;
  aspect: ScreenshotAspect;
  /** Display order inside the gallery (ascending). */
  order: number;
  /** Module the capture belongs to, shown on placeholders and captions. */
  module: string;
  /** `cover` is the card thumbnail + case-study hero image. */
  role: "cover" | "gallery";
  essential: boolean;
  /** Capture guidance — used to generate PORTFOLIO_SCREENSHOT_REQUIREMENTS.md. */
  capture: {
    page: string;
    mustShow: string[];
    viewport: string;
    redact: string[];
  };
}

export interface ProjectVideo {
  /** File inside public/portfolio/projects/<slug>/. */
  file: string;
  poster?: string;
  title: string;
}

export type DiagramTone = "client" | "app" | "service" | "data" | "security" | "external";

export interface DiagramNode {
  label: string;
  detail?: string;
  tone?: DiagramTone;
}

export interface LayeredDiagram {
  kind: "layers";
  title: string;
  caption: string;
  layers: { label: string; nodes: DiagramNode[] }[];
  /** Numbered request / data paths that explain how the layers interact. */
  flows: { title: string; steps: string[] }[];
}

export interface PipelineDiagram {
  kind: "pipeline";
  title: string;
  caption: string;
  tracks: { label: string; steps: DiagramNode[] }[];
  /** Components both tracks share (e.g. the vector store). */
  shared?: { label: string; nodes: DiagramNode[] };
  flows: { title: string; steps: string[] }[];
}

export type ArchitectureDiagram = LayeredDiagram | PipelineDiagram;

export type TechGroup =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Infrastructure"
  | "Security"
  | "Testing"
  | "Integrations"
  | "AI & Media";

export interface Metric {
  value: string;
  label: string;
  /** Attribution — which system the figure describes. */
  scope: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short name for cards, nav and breadcrumbs. */
  shortTitle: string;
  category: string;
  filters: ProjectCategoryId[];
  /** Where the work was done. Omitted when attribution is not confirmed. */
  context?: string;
  role: string;
  /** Lower ranks render first; flagship projects are ranked 1–6. */
  rank: number;
  flagship: boolean;
  /** Private company software: no live links, sanitized screenshots only. */
  confidential: boolean;
  summary: string;
  description: string;
  /** Primary stack, shown on cards and the case-study hero. */
  stack: string[];
  liveUrl?: string;
  overview: { paragraphs: string[]; audience: string[] };
  problem: { intro: string; points: { title: string; body: string }[] };
  solution: { intro: string; points: { title: string; body: string }[] };
  contributions: string[];
  architecture: ArchitectureDiagram;
  modules: { name: string; description: string; capabilities: string[]; screenshotId?: string }[];
  challenges: { title: string; problem: string; solution: string; outcome: string }[];
  techStack: Partial<Record<TechGroup, string[]>>;
  metrics: Metric[];
  /** Accuracy notes shown on the page (e.g. what is not yet in production). */
  notes?: string[];
  related: string[];
  screenshots: Screenshot[];
  video?: ProjectVideo;
  seo: { title: string; description: string };
}

export interface ExperienceEntry {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  summary: string;
  focus: string[];
  /** Case studies whose attribution to this employer is confirmed. */
  projects: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

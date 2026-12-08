import type { ProjectCategory } from "./types";

/** Filter chips on /portfolio/projects, in display order ("All" is implicit). */
export const PROJECT_CATEGORIES: ProjectCategory[] = [
  { id: "saas", label: "SaaS" },
  { id: "enterprise", label: "Enterprise Software" },
  { id: "ai", label: "AI & Automation" },
  { id: "commerce", label: "Commerce" },
  { id: "geospatial", label: "Geospatial Software" },
  { id: "interactive", label: "Interactive Software" },
];

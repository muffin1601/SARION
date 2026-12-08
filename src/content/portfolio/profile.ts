import type { Metric } from "./types";

/** Single source of truth for identity, links and the resume asset. */
export const PROFILE = {
  name: "Sana Arif",
  designation: "Software Development Engineer",
  positioning: "Full Stack Engineer | SaaS, Enterprise & AI Applications",
  experienceYears: 3,
  location: "Delhi, India",
  email: "sana38790@gmail.com",
  intro:
    "I design and develop enterprise software, multi-tenant SaaS platforms, AI-integrated applications and full-stack systems that solve complex business problems.",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Chandigarh University",
    period: "2020 – 2024",
  },
  independentProduct: { name: "Sarion", role: "Founder & Developer", url: "https://trysarion.com" },
} as const;

export const LINKS = {
  linkedin: "https://linkedin.com/in/sana-arif-8b791b214",
  github: "https://github.com/muffin1601",
  email: `mailto:${PROFILE.email}`,
  sarion: "https://trysarion.com",
  portfolio: "/portfolio",
  projects: "/portfolio/projects",
  resume: "/portfolio/resume",
} as const;

/** Replace the PDF at this path to update the downloadable CV. */
export const RESUME = {
  path: "/portfolio/resume/Sana_Arif_SDE_CV.pdf",
  downloadName: "Sana_Arif_SDE_CV.pdf",
  /** Shown next to the download button. Update when the PDF is replaced. */
  updated: "December 2026",
} as const;

/** About section. Factual, technical — no adjectives about personality. */
export const ABOUT = {
  lead: "Software Development Engineer with three years of experience building enterprise ERP and CRM systems, multi-tenant SaaS and AI-integrated applications.",
  paragraphs: [
    "I work end to end: data models and migrations, service layers and REST APIs, authentication and authorization, the interfaces people use every day, and the deployment pipeline that ships them.",
    "Most of my work sits inside business operations — procurement, inventory, project accounting, sales pipelines, billing and field reimbursements — where correctness matters more than novelty. That means transactional ledgers, idempotent payment handling, role-based access and tenant isolation are everyday concerns rather than edge cases.",
    "Alongside company work, I founded and built Sarion, a multi-tenant SaaS platform for agency operations, and I build AI applications around retrieval, document extraction and media processing.",
  ],
  focus: [
    "End-to-end application development",
    "Enterprise business systems",
    "SaaS product engineering",
    "Backend & service architecture",
    "Database design & migration",
    "Cloud infrastructure & CI/CD",
    "AI integrations & RAG",
    "Business process automation",
  ],
} as const;

/**
 * Verified figures only. Each is attributed to the system it describes so no
 * number reads as a claim about every project.
 */
export const OVERVIEW_METRICS: Metric[] = [
  { value: "3 yrs", label: "Professional software development", scope: "Since January 2024" },
  { value: "22", label: "Functional business modules", scope: "Enterprise ERP" },
  { value: "238", label: "Passing migration unit & emulator tests", scope: "Enterprise ERP" },
  { value: "~160", label: "REST API handlers", scope: "Enterprise CRM" },
  { value: "1", label: "Independent SaaS product, founded & built", scope: "Sarion" },
];

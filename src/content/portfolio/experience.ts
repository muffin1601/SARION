import type { ExperienceEntry } from "./types";

/** Most recent first. `projects` lists case-study slugs with confirmed attribution. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Watcon International",
    role: "Full Stack Engineer",
    start: "January 2026",
    end: "Present",
    summary:
      "Enterprise software development across ERP, procurement, inventory, project accounting and field operations.",
    focus: [
      "ERP architecture across 22 business domains: procurement, inventory, project accounting and financial workflows",
      "PostgreSQL-to-Firestore migration with transactional stock ledgers, granular permissions and 238 passing unit and emulator tests",
      "AI-assisted document extraction for business documents",
      "GPS-verified field operations and reimbursement PWA with offline synchronization and road-distance routing",
    ],
    projects: ["enterprise-erp", "field-operations"],
  },
  {
    company: "MF Global Services",
    role: "Full Stack Developer",
    start: "August 2024",
    end: "December 2025",
    summary: "Enterprise CRM development, REST API engineering and automated sales workflows.",
    focus: [
      "MERN-based B2B CRM with 28 database models and approximately 160 REST API handlers",
      "Marketplace lead ingestion, sales pipelines, quotations and follow-up workflows",
      "JWT authentication, role-based access and API validation",
      "Linux VPS deployments with Nginx and PM2",
    ],
    projects: ["enterprise-crm"],
  },
  {
    company: "MF Global Services",
    role: "Software Development Intern",
    start: "January 2024",
    end: "August 2024",
    summary: "Software development internship preceding the full-time Full Stack Developer role.",
    focus: [],
    projects: [],
  },
];

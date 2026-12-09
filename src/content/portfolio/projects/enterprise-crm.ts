import type { Project } from "../types";
import { shot } from "../screenshots";

const C = true;

export const enterpriseCrm: Project = {
  slug: "enterprise-crm",
  title: "Enterprise CRM & Sales Automation System",
  shortTitle: "Enterprise CRM",
  category: "Enterprise Software & Business Automation",
  filters: ["enterprise", "ai"],
  context: "MF Global Services",
  role: "Full Stack Developer",
  rank: 3,
  flagship: true,
  confidential: C,
  summary:
    "B2B CRM for lead ingestion, sales pipelines, quotations and follow-ups — and its modernization from MongoDB to PostgreSQL.",
  description:
    "A production B2B CRM that automates lead intake and sales workflows, followed by a modernization of its data layer from MongoDB to a relational PostgreSQL architecture.",
  stack: ["React", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Prisma"],
  overview: {
    paragraphs: [
      "The CRM runs the sales side of a B2B business: leads arrive from marketplaces, are assigned and followed up, converted into quotations, and tracked through a pipeline to customers.",
      "The work has two phases. The original production system is a MERN application (MongoDB, Express.js, React, Node.js). The modernization re-architects the data layer on PostgreSQL with Prisma and Supabase, using a typed Next.js codebase.",
    ],
    audience: ["Sales executives", "Sales managers", "Operations and administrators"],
  },
  problem: {
    intro: "High-volume inbound leads and quotation work were handled manually and inconsistently.",
    points: [
      {
        title: "Manual lead intake",
        body: "Marketplace leads had to be copied into the system by hand, delaying first response.",
      },
      {
        title: "Follow-ups slipping",
        body: "Without scheduled follow-ups, leads went cold between touches.",
      },
      {
        title: "Quotation consistency",
        body: "Quotations needed consistent pricing and tax treatment (GST) across the sales team.",
      },
      {
        title: "Document-model limits",
        body: "As relationships between leads, customers, quotations and vendors grew, the document model made integrity and reporting harder.",
      },
    ],
  },
  solution: {
    intro:
      "Automate intake and the sales workflow, then move the data layer to a relational model with explicit integrity.",
    points: [
      {
        title: "Automated lead ingestion",
        body: "Marketplace leads are ingested into the CRM automatically and enter the pipeline for assignment.",
      },
      {
        title: "Pipeline & follow-ups",
        body: "Leads move through defined sales stages with follow-up scheduling and history.",
      },
      {
        title: "Quotation engine",
        body: "Quotations are generated from customer and product data with GST handling.",
      },
      {
        title: "Relational modernization",
        body: "28 MongoDB models were redesigned into 47 relational models with a validation and reconciliation pipeline.",
      },
    ],
  },
  contributions: [
    "Developed the MERN-based CRM with 28 MongoDB models and approximately 160 REST API handlers.",
    "Implemented marketplace lead ingestion, sales pipelines, follow-up management and quotation workflows.",
    "Implemented JWT authentication, role-based access and API request validation.",
    "Built bulk data processing for imports and updates.",
    "Deployed and operated the application on Linux VPS infrastructure with Nginx and PM2.",
    "Designed the PostgreSQL modernization (47 relational models) and a migration validation and reconciliation pipeline.",
  ],
  architecture: {
    kind: "layers",
    title: "CRM architecture — production and modernization",
    caption:
      "The original MERN system (left in each layer) and its relational modernization (right).",
    layers: [
      {
        label: "Sources",
        nodes: [
          { label: "Marketplace leads", detail: "Automated ingestion", tone: "external" },
          { label: "Sales team", detail: "Web application", tone: "client" },
        ],
      },
      {
        label: "Interface",
        nodes: [
          { label: "React SPA", detail: "Production", tone: "client" },
          { label: "Next.js + TypeScript", detail: "Modernization", tone: "client" },
        ],
      },
      {
        label: "API",
        nodes: [
          { label: "Express.js REST API", detail: "~160 handlers", tone: "app" },
          { label: "JWT auth + RBAC", detail: "Validation", tone: "security" },
        ],
      },
      {
        label: "Services",
        nodes: [
          { label: "Lead ingestion", tone: "service" },
          { label: "Pipeline & follow-ups", tone: "service" },
          { label: "Quotations (GST)", tone: "service" },
          { label: "Bulk processing", tone: "service" },
          { label: "Reporting", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { label: "MongoDB", detail: "28 models · production", tone: "data" },
          { label: "Migration pipeline", detail: "Validate · reconcile", tone: "service" },
          { label: "PostgreSQL", detail: "47 models · Prisma · Supabase", tone: "data" },
        ],
      },
      {
        label: "Hosting",
        nodes: [{ label: "Linux VPS", detail: "Nginx · PM2", tone: "external" }],
      },
    ],
    flows: [
      {
        title: "Lead to quotation",
        steps: [
          "Marketplace lead ingested",
          "Lead assigned and enters pipeline",
          "Follow-ups scheduled and logged",
          "Quotation generated with GST",
          "Customer record created on conversion",
        ],
      },
      {
        title: "Data modernization",
        steps: [
          "Extract documents from MongoDB",
          "Transform to the relational schema",
          "Load into PostgreSQL",
          "Validate and reconcile record counts and relationships",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Lead management",
      description: "Lead capture, assignment and automated marketplace ingestion.",
      capabilities: ["Automated ingestion", "Assignment", "Lead history"],
      screenshotId: "leads",
    },
    {
      name: "Sales pipeline",
      description: "Stage-based pipeline with follow-up management.",
      capabilities: ["Stages", "Follow-ups", "Activity log"],
      screenshotId: "pipeline",
    },
    {
      name: "Quotations",
      description: "Quotation creation with GST handling.",
      capabilities: ["Quotation builder", "GST calculation"],
      screenshotId: "quotation",
    },
    {
      name: "Customers & vendors",
      description: "Customer and vendor master data.",
      capabilities: ["Customer records", "Vendor records"],
    },
    {
      name: "Analytics & reporting",
      description: "Sales and pipeline reporting.",
      capabilities: ["Pipeline reports", "Team activity"],
      screenshotId: "reports",
    },
    {
      name: "Administration",
      description: "Roles, access and bulk data operations.",
      capabilities: ["Role-based access", "Bulk import/update"],
    },
  ],
  challenges: [
    {
      title: "Turning a document model into a relational one",
      problem:
        "28 MongoDB models carried implicit relationships and inconsistent shapes accumulated in production.",
      solution:
        "Redesigned the domain into 47 relational models with explicit foreign keys, and built a migration pipeline that validates and reconciles migrated data.",
      outcome: "Relationships that were implicit in documents are enforced by the database schema.",
    },
    {
      title: "Securing a large REST surface",
      problem:
        "Approximately 160 handlers had to apply authentication, authorization and validation consistently.",
      solution:
        "JWT authentication, role-based access checks and request validation were applied at the API layer.",
      outcome:
        "Access rules are enforced on the server for every handler rather than in the interface.",
    },
    {
      title: "Bulk data processing",
      problem: "Large imports and updates must not leave partial or duplicated records.",
      solution: "Bulk import and update operations validate input before records are written.",
      outcome: "Large data changes go through the same validated API layer as individual edits.",
    },
  ],
  techStack: {
    Frontend: ["React", "Next.js", "TypeScript"],
    Backend: ["Node.js", "Express.js", "REST APIs"],
    Database: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "Supabase"],
    Security: ["JWT", "Role-based access", "API validation"],
    Infrastructure: ["Linux VPS", "Nginx", "PM2"],
  },
  metrics: [
    { value: "28", label: "MongoDB models", scope: "Production CRM (legacy)" },
    { value: "~160", label: "REST API handlers", scope: "Production CRM" },
    { value: "47", label: "Relational models", scope: "PostgreSQL modernization" },
  ],
  notes: [
    "The production CRM is the MERN system. The PostgreSQL modernization is a subsequent re-architecture with its own validation and reconciliation pipeline.",
    "Private company software: no source code, live links or customer data are shown.",
  ],
  related: ["enterprise-erp", "commerce-pricing", "sarion"],
  screenshots: [
    shot(
      {
        id: "leads",
        file: "leads.webp",
        title: "Lead management",
        description: "Lead list with source, stage and owner.",
        order: 1,
        module: "Lead management",
        role: "cover",
        essential: true,
        page: "Leads list",
        mustShow: ["Lead table", "Source", "Stage", "Assignee"],
        redact: ["Lead names, phone numbers and company names"],
      },
      C,
    ),
    shot(
      {
        id: "pipeline",
        file: "pipeline.webp",
        title: "Sales pipeline",
        description: "Pipeline stages with follow-up status.",
        order: 2,
        module: "Sales pipeline",
        essential: true,
        page: "Pipeline / follow-ups",
        mustShow: ["Stage columns or filters", "Follow-up dates"],
      },
      C,
    ),
    shot(
      {
        id: "quotation",
        file: "quotation.webp",
        title: "Quotation",
        description: "Quotation with line items and GST.",
        order: 3,
        module: "Quotations",
        essential: true,
        page: "Quotation detail or builder",
        mustShow: ["Line items", "Tax breakdown"],
      },
      C,
    ),
    shot(
      {
        id: "reports",
        file: "reports.webp",
        title: "Reports",
        description: "Sales and pipeline reporting.",
        order: 4,
        module: "Analytics & reporting",
        page: "Reports / analytics",
        mustShow: ["Charts or summary tables"],
      },
      C,
    ),
    shot(
      {
        id: "followups",
        file: "followups.webp",
        title: "Follow-ups",
        description: "Due and upcoming lead follow-ups.",
        order: 5,
        module: "Sales pipeline",
        page: "Today's follow-ups",
        mustShow: ["Follow-up queue"],
      },
      C,
    ),
  ],
  seo: {
    title: "Enterprise CRM & Sales Automation Case Study",
    description:
      "Case study: a B2B CRM with automated lead ingestion, sales pipelines and GST quotations (~160 REST API handlers), and its modernization from 28 MongoDB models to 47 PostgreSQL models.",
  },
};

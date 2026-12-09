import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const sarion: Project = {
  slug: "sarion",
  title: "Sarion: Multi-Tenant SaaS Platform",
  shortTitle: "Sarion",
  category: "SaaS & Product Engineering",
  filters: ["saas", "ai"],
  context: "Independent Founded Product",
  role: "Founder & Software Engineer",
  rank: 1,
  flagship: true,
  confidential: C,
  liveUrl: "https://trysarion.com",
  summary:
    "Multi-tenant agency operations platform: CRM, client portals, projects, proposals, invoicing, recurring billing and workflow automation.",
  description:
    "An independently developed multi-tenant SaaS platform that gives agencies one workspace for clients, delivery, billing and automation — with a branded portal for their own clients.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Better Auth", "Lemon Squeezy"],
  overview: {
    paragraphs: [
      "Sarion is a multi-tenant SaaS platform for agency operations and client management. Each agency gets an isolated workspace covering the full client lifecycle: lead to client, proposal to project, time to invoice, and invoice to recurring revenue.",
      "Agencies invite their team, manage delivery in projects and tasks, send proposals and invoices, and give each client a token-gated portal. An event-driven automation engine reacts to activity across the workspace, and subscription billing is handled through Lemon Squeezy.",
      "The product is split into two independently deployed applications: a public marketing site at trysarion.com and the authenticated application at app.trysarion.com, sharing one typed codebase.",
    ],
    audience: [
      "Digital and creative agencies",
      "Agency owners and operations leads",
      "Agency clients, through the portal",
    ],
  },
  problem: {
    intro:
      "Small agencies typically run operations across a CRM, a project tool, a time tracker, an invoicing tool and email threads with clients. The handoffs between them are manual.",
    points: [
      {
        title: "Fragmented client records",
        body: "Client context, delivery status and billing history live in separate tools with no shared timeline.",
      },
      {
        title: "Manual billing cycles",
        body: "Retainers and recurring invoices are re-created by hand each cycle, which is error-prone and easy to duplicate.",
      },
      {
        title: "Repetitive operational work",
        body: "Status updates, follow-ups and handoffs are triggered by people remembering to do them.",
      },
      {
        title: "Client visibility",
        body: "Clients ask for status by email because there is no secure place for them to see progress, proposals and invoices.",
      },
    ],
  },
  solution: {
    intro:
      "A single tenant-scoped data model connects clients, projects, tasks, time, proposals, invoices and subscriptions, so every module reads from and writes to the same source of truth.",
    points: [
      {
        title: "Application-level tenant isolation",
        body: "Every query is scoped through a resolved agency context (`requireAgency` / `requireOwner`) before data is read or written.",
      },
      {
        title: "Event-driven automation",
        body: "Mutations emit activity events after their transaction commits; a queue-agnostic engine evaluates conditions and executes configured actions.",
      },
      {
        title: "Idempotent recurring billing",
        body: "Each billing cycle is keyed by a unique (subscription, scheduled date) constraint so a cycle can never be invoiced twice.",
      },
      {
        title: "Verified subscription webhooks",
        body: "Lemon Squeezy deliveries are HMAC-verified against the raw body and recorded in an idempotency ledger before processing.",
      },
    ],
  },
  contributions: [
    "Founded the product and owned it end to end: product scope, data model, architecture, interface design, implementation and deployment.",
    "Designed the multi-tenant PostgreSQL schema in Prisma (29 models) with tenant-scoped authorization helpers used by every server action and route handler.",
    "Built the automation engine: trigger catalogue, condition evaluation, action executors and per-run logs, invoked after the triggering transaction commits.",
    "Implemented recurring billing with database-enforced idempotency and a scheduled cron route for generating due invoices.",
    "Integrated Lemon Squeezy subscriptions with HMAC signature verification, an idempotency ledger and rollback of the marker on failure so retries can reprocess.",
    "Integrated Better Auth (email/password, database sessions, email verification, password reset) and token-gated team invitations.",
    "Separated the codebase into independently deployable marketing and application workspaces with a generated route map, Docker images and a GitHub Actions CI pipeline.",
  ],
  architecture: {
    kind: "layers",
    title: "Sarion system architecture",
    caption: "Two Next.js deployments over one shared, tenant-scoped data model.",
    layers: [
      {
        label: "Clients",
        nodes: [
          { label: "Marketing site", detail: "trysarion.com", tone: "client" },
          { label: "Agency workspace", detail: "app.trysarion.com", tone: "client" },
          { label: "Client portal", detail: "Token-gated", tone: "client" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js App Router", detail: "Server components", tone: "app" },
          { label: "Server actions", detail: "Mutations", tone: "app" },
          { label: "Route handlers", detail: "Webhooks · cron · APIs", tone: "app" },
        ],
      },
      {
        label: "Security",
        nodes: [
          { label: "Better Auth", detail: "Sessions · verification", tone: "security" },
          { label: "Tenant guard", detail: "requireAgency / requireOwner", tone: "security" },
          { label: "HMAC verification", detail: "Webhook signatures", tone: "security" },
        ],
      },
      {
        label: "Services",
        nodes: [
          {
            label: "Automation engine",
            detail: "Triggers · conditions · actions",
            tone: "service",
          },
          { label: "Recurring billing", detail: "Idempotent cycles", tone: "service" },
          { label: "Plan limits", detail: "Subscription entitlements", tone: "service" },
          { label: "Activity timeline", detail: "Event log", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { label: "PostgreSQL", detail: "Prisma · 29 models", tone: "data" },
          { label: "Webhook ledger", detail: "Idempotency records", tone: "data" },
        ],
      },
      {
        label: "External",
        nodes: [
          { label: "Lemon Squeezy", detail: "Subscriptions", tone: "external" },
          { label: "Resend", detail: "Transactional email", tone: "external" },
          { label: "Docker · GitHub Actions", detail: "Build & CI", tone: "external" },
        ],
      },
    ],
    flows: [
      {
        title: "Workspace mutation",
        steps: [
          "Server action resolves the session and agency",
          "Tenant-scoped write commits in a transaction",
          "Activity event is logged",
          "Automation engine evaluates matching rules after commit",
        ],
      },
      {
        title: "Subscription webhook",
        steps: [
          "Raw body read for signature verification",
          "HMAC signature checked",
          "Event id recorded in idempotency ledger",
          "Subscription state updated; marker rolled back on failure",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Agency CRM",
      description: "Client records with a unified activity timeline and health scoring.",
      capabilities: ["Client profiles", "Activity timeline", "Health score"],
      screenshotId: "clients",
    },
    {
      name: "Projects & tasks",
      description: "Delivery tracking per client with task status and ownership.",
      capabilities: ["Project status", "Tasks", "Comments"],
      screenshotId: "projects",
    },
    {
      name: "Proposals",
      description: "Templated proposals with line items, shareable links and activity tracking.",
      capabilities: ["Templates", "Public share link", "Proposal activity"],
    },
    {
      name: "Invoicing & recurring billing",
      description: "Invoices with sequential numbering and subscription-driven recurring invoices.",
      capabilities: ["Invoice numbering", "Recurring cycles", "Scheduled generation"],
      screenshotId: "invoices",
    },
    {
      name: "Time tracking",
      description: "Timers and time entries linked to projects for billable work.",
      capabilities: ["Live timers", "Time entries"],
    },
    {
      name: "Workflow automation",
      description: "Rule-based automations triggered by workspace events, with run logs.",
      capabilities: ["Triggers", "Conditions", "Actions", "Run history"],
    },
    {
      name: "Client portal",
      description: "Token-gated portal where clients follow projects, proposals and invoices.",
      capabilities: ["Portal access tokens", "Portal comments"],
      screenshotId: "portal",
    },
    {
      name: "Financial dashboard",
      description: "Revenue, costs and outstanding invoices across the agency.",
      capabilities: ["Revenue overview", "Costs", "Reports"],
      screenshotId: "dashboard",
    },
    {
      name: "Team & subscriptions",
      description: "Team invitations, roles and plan-based entitlements.",
      capabilities: ["Invitations", "Roles", "Plan limits"],
      screenshotId: "team",
    },
  ],
  challenges: [
    {
      title: "Tenant isolation without a separate database per tenant",
      problem:
        "All agencies share one PostgreSQL schema, so a missing filter anywhere could expose another agency's data.",
      solution:
        "Centralized authorization helpers resolve the agency from the session and every data access is scoped by agency id; public portal and proposal pages resolve tenants only through unique tokens and are marked noindex.",
      outcome:
        "Tenant scoping is enforced by one shared code path instead of being re-implemented per page.",
    },
    {
      title: "Recurring billing that is safe to re-run",
      problem: "A scheduled job that retries or overlaps could generate the same invoice twice.",
      solution:
        "Each recurring invoice is keyed by a unique (subscription id, scheduled date) constraint; a duplicate insert is detected and reported as an already-processed cycle.",
      outcome: "Re-running the billing job is safe by construction.",
    },
    {
      title: "Payment webhooks delivered more than once",
      problem:
        "Payment providers retry deliveries, and a partially processed event must be retried rather than silently dropped.",
      solution:
        "Signatures are verified over the exact raw bytes, the event id is written to an idempotency ledger first, and the marker is rolled back if processing fails.",
      outcome:
        "Duplicate deliveries are acknowledged without reprocessing, while failed events remain retryable.",
    },
    {
      title: "Automations that cannot break user actions",
      problem: "A failing automation must never roll back or block the mutation that triggered it.",
      solution:
        "The engine runs after the triggering transaction commits and records per-step results in run logs; its caller can later be swapped for a queue without changing the engine.",
      outcome: "User actions and automation execution are decoupled.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CSS Modules"],
    Backend: ["Next.js server actions", "Route handlers", "Scheduled jobs"],
    Database: ["PostgreSQL", "Prisma"],
    Security: ["Better Auth", "Tenant-scoped authorization", "HMAC webhook verification"],
    Infrastructure: ["Docker", "GitHub Actions", "Vercel"],
    Integrations: ["Lemon Squeezy", "Resend"],
  },
  metrics: [
    { value: "29", label: "Prisma data models", scope: "Sarion schema" },
    { value: "2", label: "Independently deployed applications", scope: "Marketing + SaaS app" },
    { value: "9", label: "Core product modules", scope: "Sarion workspace" },
  ],
  related: ["sarion-os", "enterprise-erp", "sarion-studio"],
  screenshots: [
    shot(
      {
        id: "dashboard",
        file: "dashboard.webp",
        darkFile: "dashboard-dark.webp",
        title: "Agency dashboard",
        description: "Revenue, outstanding invoices, active projects and priorities in one view.",
        order: 1,
        module: "Financial dashboard",
        role: "cover",
        essential: true,
        page: "/dashboard",
        mustShow: ["KPI tiles", "Revenue chart", "Priorities list"],
      },
      C,
    ),
    shot(
      {
        id: "clients",
        file: "clients.webp",
        darkFile: "clients-dark.webp",
        title: "Client CRM",
        description: "Client list with status, health and value.",
        order: 2,
        module: "Agency CRM",
        essential: true,
        page: "/clients",
        mustShow: ["Client table", "Health indicators", "Filters"],
      },
      C,
    ),
    shot(
      {
        id: "projects",
        file: "projects.webp",
        darkFile: "projects-dark.webp",
        title: "Projects",
        description: "Project delivery tracking across clients.",
        order: 3,
        module: "Projects & tasks",
        page: "/projects",
        mustShow: ["Project list", "Status", "Client association"],
      },
      C,
    ),
    shot(
      {
        id: "invoices",
        file: "invoices.webp",
        darkFile: "invoices-dark.webp",
        title: "Invoices",
        description: "Invoices with status and totals.",
        order: 4,
        module: "Invoicing & recurring billing",
        essential: true,
        page: "/invoices",
        mustShow: ["Invoice list", "Status badges", "Totals"],
      },
      C,
    ),
    shot(
      {
        id: "portal",
        file: "portal.webp",
        darkFile: "portal-dark.webp",
        title: "Client portal",
        description: "What an agency's client sees: projects, proposals and invoices.",
        order: 5,
        module: "Client portal",
        page: "/portal/[token] (demo workspace)",
        mustShow: ["Agency branding", "Project progress", "Invoices"],
      },
      C,
    ),
    shot(
      {
        id: "team",
        file: "team.webp",
        darkFile: "team-dark.webp",
        title: "Team",
        description: "Team members, roles and invitations.",
        order: 6,
        module: "Team & subscriptions",
        page: "/team",
        mustShow: ["Members", "Roles", "Invite action"],
      },
      C,
    ),
    shot(
      {
        id: "automations",
        file: "automations.webp",
        title: "Automation builder",
        description: "Trigger, conditions and actions for a workflow rule.",
        order: 7,
        module: "Workflow automation",
        page: "/automations/new",
        mustShow: ["Trigger selector", "Conditions", "Action steps"],
      },
      C,
    ),
    shot(
      {
        id: "recurring",
        file: "recurring.webp",
        title: "Recurring billing",
        description: "Subscription schedule with generated billing cycles.",
        order: 8,
        module: "Invoicing & recurring billing",
        page: "/recurring/[id]",
        mustShow: ["Schedule", "Generated invoices per cycle"],
      },
      C,
    ),
    shot(
      {
        id: "subscription",
        file: "subscription.webp",
        title: "New subscription",
        description: "Recurring billing setup with auto-invoice and reminders.",
        order: 9,
        module: "Recurring billing",
        page: "New subscription",
        mustShow: ["Billing schedule"],
      },
      C,
    ),
  ],
  seo: {
    title: "Sarion — Multi-Tenant SaaS Platform Case Study",
    description:
      "How Sana Arif designed and built Sarion: multi-tenant agency SaaS with tenant isolation, event-driven automation, idempotent recurring billing and verified subscription webhooks.",
  },
};

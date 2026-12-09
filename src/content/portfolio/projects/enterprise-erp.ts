import type { Project } from "../types";
import { shot } from "../screenshots";

const C = true;

export const enterpriseErp: Project = {
  slug: "enterprise-erp",
  title: "Enterprise Resource Planning & Operations System",
  shortTitle: "Enterprise ERP",
  category: "Enterprise Software",
  filters: ["enterprise"],
  context: "Watcon International",
  role: "Full Stack Engineer",
  rank: 2,
  flagship: true,
  confidential: C,
  summary:
    "Integrated ERP covering projects, procurement, inventory, orders, running bills and project accounting across 22 business modules.",
  description:
    "A company-wide operations system that connects project execution, procurement, inventory and finance, with transactional stock ledgers, role-based permissions and generated business documents.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Firestore", "Vitest"],
  overview: {
    paragraphs: [
      "The ERP is the operational backbone for project-based business: it tracks what each project needs, what has been ordered, what has been received and delivered, and what it has cost.",
      "Procurement, inventory and finance share one data model, so a purchase order, its goods receipt, the resulting stock movement and the project's running bill are linked records rather than separate spreadsheets.",
    ],
    audience: [
      "Project managers",
      "Procurement and stores teams",
      "Accounts and finance",
      "Management",
    ],
  },
  problem: {
    intro:
      "Project-based operations generate a chain of dependent documents that must stay consistent with each other and with stock on hand.",
    points: [
      {
        title: "Disconnected documents",
        body: "Orders, receipts, challans and bills were prepared separately, so quantities and values drifted between them.",
      },
      {
        title: "Unreliable stock positions",
        body: "Stock levels need to be derived from every movement, not edited directly, to remain auditable.",
      },
      {
        title: "Project cost visibility",
        body: "Costs and billing per project need to roll up continuously, not at month end.",
      },
      {
        title: "Access control",
        body: "Different departments must see and approve only what their role allows.",
      },
    ],
  },
  solution: {
    intro:
      "A modular ERP where each business domain is a module over a shared, transactional data model.",
    points: [
      {
        title: "Linked document workflow",
        body: "Material planning, purchase orders, goods receipts, delivery challans and running bills reference each other so quantities flow through the chain.",
      },
      {
        title: "Transactional stock ledger",
        body: "Stock is recorded as ledger movements written inside transactions alongside the document that caused them.",
      },
      {
        title: "Granular permissions",
        body: "Approximately 70 permission keys gate pages and actions per role.",
      },
      {
        title: "Document generation",
        body: "Business documents are generated from the same records the workflow uses.",
      },
    ],
  },
  contributions: [
    "Developed ERP modules across procurement, inventory, project accounting and financial workflows (22 domain modules, 84 application pages).",
    "Designed transactional stock ledgers so inventory positions are derived from recorded movements.",
    "Implemented role-based permissions with approximately 70 permission keys.",
    "Engineered a PostgreSQL-to-Firestore migration path using Firebase and Cloud Functions, covered by 238 passing unit and emulator tests.",
    "Built AI-assisted document extraction to reduce manual entry of business documents.",
  ],
  architecture: {
    kind: "layers",
    title: "ERP architecture",
    caption: "Modular domains over a transactional core, with a tested migration path to Firebase.",
    layers: [
      {
        label: "Users",
        nodes: [
          { label: "Project managers", tone: "client" },
          { label: "Procurement & stores", tone: "client" },
          { label: "Accounts & finance", tone: "client" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js application", detail: "84 pages", tone: "app" },
          { label: "Permission guard", detail: "~70 permission keys", tone: "security" },
        ],
      },
      {
        label: "Domain modules",
        nodes: [
          { label: "Projects & planning", tone: "service" },
          { label: "Procurement", detail: "PO · GRN", tone: "service" },
          { label: "Inventory", detail: "Stock ledger", tone: "service" },
          { label: "Sales & delivery", detail: "SO · challans", tone: "service" },
          { label: "Project accounting", detail: "Running bills", tone: "service" },
          { label: "Documents", detail: "Generation · extraction", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { label: "PostgreSQL", detail: "Prisma · current", tone: "data" },
          { label: "Firestore", detail: "Migration target", tone: "data" },
          { label: "Cloud Functions", detail: "Server-side logic", tone: "data" },
        ],
      },
      {
        label: "Quality",
        nodes: [
          { label: "Vitest", detail: "Unit tests", tone: "external" },
          { label: "Firebase emulators", detail: "Integration tests", tone: "external" },
          { label: "Playwright", detail: "E2E", tone: "external" },
        ],
      },
    ],
    flows: [
      {
        title: "Goods receipt",
        steps: [
          "Receipt recorded against a purchase order",
          "Quantities validated against the order",
          "Stock ledger movement written in the same transaction",
          "Project cost and inventory positions update",
        ],
      },
      {
        title: "Migration verification",
        steps: [
          "Domain logic exercised by unit tests",
          "Firestore rules and functions run against emulators",
          "238 tests must pass before cutover",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Project management",
      description: "Projects, scopes and material requirements.",
      capabilities: ["Project setup", "Material planning"],
      screenshotId: "projects",
    },
    {
      name: "Procurement",
      description: "Purchase orders through to goods receipts.",
      capabilities: ["Purchase orders", "Goods receipts", "Supplier records"],
      screenshotId: "purchase-order",
    },
    {
      name: "Inventory",
      description: "Stock derived from a transactional ledger of movements.",
      capabilities: ["Stock ledger", "Stock positions", "Movements"],
      screenshotId: "inventory",
    },
    {
      name: "Sales & delivery",
      description: "Sales orders and delivery challans.",
      capabilities: ["Sales orders", "Delivery challans"],
    },
    {
      name: "Running bills & project accounting",
      description: "Progressive billing and cost tracking per project.",
      capabilities: ["Running bills", "Project costs", "Financial workflows"],
      screenshotId: "running-bill",
    },
    {
      name: "Roles & permissions",
      description: "Role-based access to pages and actions.",
      capabilities: ["~70 permission keys", "Role management"],
      screenshotId: "permissions",
    },
  ],
  challenges: [
    {
      title: "Keeping stock consistent with documents",
      problem:
        "Stock positions drift when quantities can be edited outside the documents that move them.",
      solution:
        "Stock changes are written as ledger movements inside the same transaction as the receipt, challan or issue that causes them.",
      outcome: "Inventory positions are reproducible from their movement history.",
    },
    {
      title: "Migrating a relational system to Firestore",
      problem:
        "Relational constraints and transactions do not map one-to-one onto a document database.",
      solution:
        "The migration was engineered module by module with Cloud Functions for server-side logic and verified with unit tests and Firebase emulator tests.",
      outcome: "238 migration tests pass against the emulator suite.",
    },
    {
      title: "Granular access across departments",
      problem: "Departments need different visibility and approval rights within the same modules.",
      solution:
        "Permissions are modelled as discrete keys (approximately 70) checked at page and action level, then grouped into roles.",
      outcome: "Access can be adjusted per role without code changes to individual pages.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "React", "TypeScript"],
    Backend: ["Next.js server logic", "Cloud Functions"],
    Database: ["PostgreSQL", "Prisma", "Firestore"],
    Infrastructure: ["Firebase"],
    Security: ["Role-based permissions"],
    Testing: ["Vitest", "Firebase emulators", "Playwright"],
  },
  metrics: [
    { value: "22", label: "Domain modules", scope: "ERP" },
    { value: "84", label: "Application pages", scope: "ERP" },
    {
      value: "238",
      label: "Passing migration unit & emulator tests",
      scope: "Firestore migration",
    },
    { value: "~70", label: "Permission keys", scope: "ERP access control" },
  ],
  notes: [
    "The PostgreSQL-to-Firestore migration is described as engineered and tested; it is not presented here as live in production.",
    "Private company software: no source code, live links or real business data are shown.",
  ],
  related: ["field-operations", "enterprise-crm", "commerce-pricing"],
  screenshots: [
    shot(
      {
        id: "dashboard",
        file: "dashboard.webp",
        title: "Operations dashboard",
        description: "Overview of projects, procurement and stock.",
        order: 1,
        module: "Dashboard",
        role: "cover",
        essential: true,
        page: "ERP home / dashboard",
        mustShow: ["Module navigation", "Summary panels"],
      },
      C,
    ),
    shot(
      {
        id: "projects",
        file: "projects.webp",
        title: "Project management",
        description: "Project list with status and material planning.",
        order: 2,
        module: "Project management",
        essential: true,
        page: "Projects list or project detail",
        mustShow: ["Project list", "Status", "Material requirements"],
      },
      C,
    ),
    shot(
      {
        id: "purchase-order",
        file: "purchase-order.webp",
        title: "Purchase order",
        description: "Purchase order with line items and receipt status.",
        order: 3,
        module: "Procurement",
        essential: true,
        page: "Purchase order detail",
        mustShow: ["Line items", "Approval/receipt status"],
      },
      C,
    ),
    shot(
      {
        id: "inventory",
        file: "inventory.webp",
        title: "Stock ledger",
        description: "Inventory movements that make up a stock position.",
        order: 4,
        module: "Inventory",
        essential: true,
        page: "Inventory / stock ledger",
        mustShow: ["Movement history", "Running balance"],
      },
      C,
    ),
    shot(
      {
        id: "running-bill",
        file: "running-bill.webp",
        title: "Running bill",
        description: "Progressive project billing.",
        order: 5,
        module: "Running bills & project accounting",
        page: "Running bill detail",
        mustShow: ["Bill items", "Cumulative progress"],
      },
      C,
    ),
    shot(
      {
        id: "permissions",
        file: "permissions.webp",
        title: "Role permissions",
        description: "Permission keys grouped by role.",
        order: 6,
        module: "Roles & permissions",
        page: "Roles & permissions settings",
        mustShow: ["Permission matrix or list", "Role names"],
      },
      C,
    ),
    shot(
      {
        id: "project-financials",
        file: "project-financials.webp",
        title: "Project financials",
        description: "Client and supplier money position for a project.",
        order: 7,
        module: "Running bills & project accounting",
        page: "Project detail",
        mustShow: ["Money position", "Material status"],
      },
      C,
    ),
    shot(
      {
        id: "po-detail",
        file: "purchase-order-detail.webp",
        title: "Purchase order detail",
        description: "Receipt status, financial summary and related documents.",
        order: 8,
        module: "Procurement",
        page: "Purchase order detail",
        mustShow: ["Receipt status", "Financial summary"],
      },
      C,
    ),
    shot(
      {
        id: "reports",
        file: "reports.webp",
        title: "Reports",
        description: "Commercial reports exportable to CSV.",
        order: 9,
        module: "Reports",
        page: "Reports",
        mustShow: ["Report list"],
      },
      C,
    ),
  ],
  seo: {
    title: "Enterprise ERP & Operations System Case Study",
    description:
      "Case study: an enterprise ERP with 22 modules — procurement, inventory, running bills and project accounting — transactional stock ledgers, ~70 permission keys and a tested Firestore migration.",
  },
};

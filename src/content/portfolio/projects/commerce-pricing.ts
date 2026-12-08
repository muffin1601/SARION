import type { Project } from "../types";
import { shot } from "../screenshots";

const C = true;

export const commercePricing: Project = {
  slug: "commerce-pricing",
  title: "B2B/B2C Commerce & Financial Pricing System",
  shortTitle: "Commerce & Financial Pricing",
  category: "Commerce & Financial Engineering",
  filters: ["commerce", "ai"],
  role: "Full Stack Engineer",
  rank: 5,
  flagship: true,
  confidential: C,
  summary:
    "Deterministic landed-cost pricing — currency, freight, insurance, customs, tax and margin — behind B2B quotations, B2C checkout and supplier purchase orders.",
  description:
    "A commerce system whose core is a financial pricing engine: it converts supplier costs into sell prices through a deterministic chain of currency, logistics, duty, tax and margin calculations.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Razorpay", "Docker"],
  overview: {
    paragraphs: [
      "The system serves both B2B buyers, who receive quotations, and B2C customers, who buy directly. Both channels price from the same engine.",
      "Imported products carry costs in foreign currency plus freight, insurance and customs. The pricing engine turns those inputs into a landed cost, then applies margin and tax to produce a sell price. Supplier purchase orders, secure payments and generated documents complete the workflow, and product data can be ingested from supplier PDFs through OCR.",
    ],
    audience: ["B2B buyers", "B2C customers", "Sales and procurement staff", "Administrators"],
  },
  problem: {
    intro:
      "Pricing imported goods by spreadsheet makes every quote a manual, error-prone calculation.",
    points: [
      {
        title: "Multi-step cost build-up",
        body: "Currency, freight, insurance, customs and tax interact; a single wrong step changes the final price.",
      },
      {
        title: "Inconsistent quotes",
        body: "Different people produced different prices for the same product and quantity.",
      },
      {
        title: "Manual catalogue entry",
        body: "Supplier catalogues arrive as PDFs and had to be retyped.",
      },
      {
        title: "Payment trust",
        body: "Online payment confirmation must not be spoofable by the client.",
      },
    ],
  },
  solution: {
    intro:
      "One deterministic pricing engine shared by every channel, with server-verified payments and automated ingestion.",
    points: [
      {
        title: "Deterministic pricing engine",
        body: "A fixed, ordered calculation from supplier cost through currency conversion, freight, insurance, customs, margin and tax.",
      },
      {
        title: "Channel workflows",
        body: "B2B quotations and B2C checkout both price through the same engine.",
      },
      {
        title: "Secure payment processing",
        body: "Razorpay payments are confirmed on the server through signature verification before orders are marked paid.",
      },
      {
        title: "PDF/OCR ingestion",
        body: "Supplier product documents are parsed with OCR to pre-fill product records for review.",
      },
    ],
  },
  contributions: [
    "Built the financial pricing engine: currency conversion, freight, insurance, customs, margin and tax calculations.",
    "Implemented B2B quotation and B2C commerce workflows on the shared engine.",
    "Implemented supplier purchase orders and automated document generation.",
    "Integrated Razorpay with server-side payment verification.",
    "Built PDF/OCR product ingestion for supplier documents.",
    "Containerized the application with Docker.",
  ],
  architecture: {
    kind: "pipeline",
    title: "Pricing & order pipeline",
    caption: "Every channel prices through the same deterministic engine.",
    tracks: [
      {
        label: "Pricing engine",
        steps: [
          { label: "Supplier cost", detail: "Foreign currency", tone: "data" },
          { label: "Currency conversion", tone: "service" },
          { label: "Freight & insurance", tone: "service" },
          { label: "Customs", tone: "service" },
          { label: "Margin", tone: "service" },
          { label: "Tax", tone: "service" },
          { label: "Sell price", tone: "app" },
        ],
      },
      {
        label: "Order flow",
        steps: [
          { label: "B2B quote / B2C cart", tone: "client" },
          { label: "Order created", tone: "app" },
          { label: "Razorpay checkout", tone: "external" },
          { label: "Signature verified", tone: "security" },
          { label: "Supplier PO + documents", tone: "service" },
        ],
      },
    ],
    shared: {
      label: "Shared foundation",
      nodes: [
        { label: "PostgreSQL", detail: "Prisma · Supabase", tone: "data" },
        { label: "PDF/OCR ingestion", detail: "Supplier catalogues", tone: "service" },
        { label: "Docker", detail: "Deployment", tone: "external" },
      ],
    },
    flows: [
      {
        title: "Price calculation",
        steps: [
          "Load supplier cost and currency",
          "Convert at the configured rate",
          "Add freight, insurance and customs",
          "Apply margin",
          "Apply tax to produce the sell price",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Pricing engine",
      description: "Ordered landed-cost calculation from supplier cost to sell price.",
      capabilities: ["Currency conversion", "Freight & insurance", "Customs", "Margin", "Tax"],
      screenshotId: "pricing",
    },
    {
      name: "B2B quotations",
      description: "Quotations priced from the engine.",
      capabilities: ["Quotation builder", "Document output"],
      screenshotId: "quotation",
    },
    {
      name: "B2C commerce",
      description: "Customer checkout on the same pricing.",
      capabilities: ["Catalogue", "Cart", "Checkout"],
      screenshotId: "storefront",
    },
    {
      name: "Purchase orders",
      description: "Supplier purchase orders generated from sales.",
      capabilities: ["Supplier POs", "Document generation"],
    },
    {
      name: "Product ingestion",
      description: "OCR extraction of product data from supplier PDFs.",
      capabilities: ["PDF upload", "OCR extraction", "Review before save"],
      screenshotId: "ingestion",
    },
  ],
  challenges: [
    {
      title: "Financial calculation accuracy",
      problem:
        "Floating-point arithmetic and inconsistent rounding produce prices that differ by small amounts between screens and documents.",
      solution:
        "Calculations follow one fixed order with explicit rounding rules in a single engine used by every channel and document.",
      outcome: "The same inputs always produce the same price everywhere it appears.",
    },
    {
      title: "Trusting payment confirmation",
      problem: "A browser redirect after payment can be forged.",
      solution:
        "Orders are marked paid only after the payment signature is verified on the server.",
      outcome: "Payment state cannot be changed from the client.",
    },
    {
      title: "Unstructured supplier documents",
      problem: "Supplier catalogues arrive as PDFs in inconsistent layouts.",
      solution:
        "OCR extracts candidate product data, which is reviewed before it becomes a product record.",
      outcome: "Catalogue entry starts from extracted data instead of a blank form.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "TypeScript"],
    Backend: ["Next.js server logic"],
    Database: ["PostgreSQL", "Prisma", "Supabase"],
    Infrastructure: ["Docker"],
    Security: ["Server-side payment verification"],
    Integrations: ["Razorpay", "OCR"],
  },
  metrics: [],
  notes: [
    "Supplier costs, margins and customer data are confidential; screenshots must use sample products and figures.",
  ],
  related: ["commerce-platform", "enterprise-crm", "enterprise-erp"],
  screenshots: [
    shot(
      {
        id: "pricing",
        file: "pricing.webp",
        title: "Pricing breakdown",
        description: "Landed-cost build-up from supplier cost to sell price.",
        order: 1,
        module: "Pricing engine",
        role: "cover",
        essential: true,
        page: "Product pricing / cost breakdown",
        mustShow: ["Each cost component", "Margin", "Tax", "Final price"],
        redact: ["Real supplier costs and margins — use sample values"],
      },
      C,
    ),
    shot(
      {
        id: "quotation",
        file: "quotation.webp",
        title: "B2B quotation",
        description: "Quotation priced from the engine.",
        order: 2,
        module: "B2B quotations",
        essential: true,
        page: "Quotation builder or PDF",
        mustShow: ["Line items", "Totals and tax"],
      },
      C,
    ),
    shot(
      {
        id: "storefront",
        file: "storefront.webp",
        title: "B2C checkout",
        description: "Customer checkout flow.",
        order: 3,
        module: "B2C commerce",
        page: "Cart / checkout",
        mustShow: ["Cart", "Price summary"],
      },
      C,
    ),
    shot(
      {
        id: "ingestion",
        file: "ingestion.webp",
        title: "PDF/OCR ingestion",
        description: "Extracted product data awaiting review.",
        order: 4,
        module: "Product ingestion",
        page: "Product import / OCR review",
        mustShow: ["Source document", "Extracted fields"],
        redact: ["Supplier names and supplier price lists"],
      },
      C,
    ),
  ],
  seo: {
    title: "B2B/B2C Commerce & Financial Pricing Case Study",
    description:
      "Case study: a commerce system built on a deterministic landed-cost pricing engine — currency, freight, insurance, customs, margin and tax — with Razorpay payments and PDF/OCR ingestion.",
  },
};

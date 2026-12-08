import type { Project } from "../types";
import { shot } from "../screenshots";

const C = true;

export const commercePlatform: Project = {
  slug: "commerce-platform",
  title: "E-Commerce & Order Management Platform",
  shortTitle: "Commerce & Order Management",
  category: "Full Stack Commerce",
  filters: ["commerce"],
  role: "Full Stack Engineer",
  rank: 7,
  flagship: false,
  confidential: C,
  summary:
    "Custom commerce platform replacing Shopify: product and inventory management, quantity-tier pricing, orders, payments, promotions and CRM integration.",
  description:
    "A custom-built commerce and order-management system that replaced a Shopify storefront, giving the business control over pricing rules, inventory, orders and administration.",
  stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Razorpay"],
  overview: {
    paragraphs: [
      "The platform moves the business off a hosted Shopify store onto its own application, so pricing rules, order handling and administration fit how the business actually sells.",
      "Customers browse and buy; administrators manage products, inventory, orders, discounts and promotions from one back office, and order data flows into the CRM.",
    ],
    audience: ["Customers", "Store administrators", "Sales and fulfilment teams"],
  },
  problem: {
    intro: "A hosted storefront constrained pricing and operations.",
    points: [
      {
        title: "Pricing rules",
        body: "Quantity-tier pricing did not fit the hosted platform's model cleanly.",
      },
      {
        title: "Fragmented operations",
        body: "Orders, inventory and customer follow-up lived in different systems.",
      },
      {
        title: "Limited control",
        body: "Admin workflows were bounded by what the hosted platform allowed.",
      },
    ],
  },
  solution: {
    intro: "A custom application that owns the full commerce workflow.",
    points: [
      {
        title: "Custom architecture",
        body: "Next.js application on PostgreSQL with Prisma and Supabase.",
      },
      {
        title: "Quantity-tier pricing",
        body: "Price breaks by quantity applied consistently in cart and order.",
      },
      {
        title: "Order management",
        body: "Order processing, payment integration and status handling in one back office.",
      },
      { title: "CRM integration", body: "Order and customer data shared with the CRM." },
    ],
  },
  contributions: [
    "Designed and built the custom commerce application architecture.",
    "Implemented product and inventory management.",
    "Implemented order processing and Razorpay payment integration.",
    "Built quantity-tier pricing and discount/promotional workflows.",
    "Built administrative operations and CRM integration.",
    "Led the platform modernization away from Shopify.",
  ],
  architecture: {
    kind: "layers",
    title: "Commerce platform architecture",
    caption: "Storefront and back office on one application and database.",
    layers: [
      {
        label: "Clients",
        nodes: [
          { label: "Storefront", tone: "client" },
          { label: "Admin back office", tone: "client" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js", detail: "React · TypeScript", tone: "app" },
          { label: "Admin auth", tone: "security" },
        ],
      },
      {
        label: "Services",
        nodes: [
          { label: "Catalogue & inventory", tone: "service" },
          { label: "Tier pricing", tone: "service" },
          { label: "Promotions", tone: "service" },
          { label: "Orders", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [{ label: "PostgreSQL", detail: "Prisma · Supabase", tone: "data" }],
      },
      {
        label: "External",
        nodes: [
          { label: "Razorpay", tone: "external" },
          { label: "CRM", tone: "external" },
        ],
      },
    ],
    flows: [
      {
        title: "Checkout",
        steps: [
          "Cart priced with quantity tiers and promotions",
          "Order created",
          "Payment via Razorpay",
          "Payment verified server-side",
          "Inventory and CRM updated",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Catalogue & inventory",
      description: "Products, variants and stock.",
      capabilities: ["Products", "Inventory"],
      screenshotId: "products",
    },
    {
      name: "Pricing & promotions",
      description: "Quantity tiers, discounts and promotions.",
      capabilities: ["Tier pricing", "Discount codes", "Promotions"],
    },
    {
      name: "Orders & payments",
      description: "Order lifecycle with Razorpay payments.",
      capabilities: ["Order processing", "Payment status"],
      screenshotId: "orders",
    },
    {
      name: "Administration",
      description: "Back-office operations and CRM hand-off.",
      capabilities: ["Admin dashboard", "CRM integration"],
      screenshotId: "admin",
    },
  ],
  challenges: [
    {
      title: "Modernizing from Shopify",
      problem: "Products, customers and orders lived in a hosted platform with its own data model.",
      solution:
        "Re-modelled catalogue, pricing and orders in PostgreSQL to fit the business's own rules.",
      outcome: "Pricing and order workflows are defined by the business, not the host platform.",
    },
    {
      title: "Consistent tier pricing",
      problem:
        "Quantity breaks and promotions must produce the same total in cart, order and invoice.",
      solution:
        "Pricing is applied on the server when the order is created, not trusted from the client.",
      outcome: "Order totals are computed from server-side rules.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "React", "TypeScript"],
    Backend: ["Next.js server logic"],
    Database: ["PostgreSQL", "Prisma", "Supabase"],
    Integrations: ["Razorpay", "CRM"],
  },
  metrics: [],
  related: ["commerce-pricing", "product-customizer", "enterprise-crm"],
  screenshots: [
    shot(
      {
        id: "admin",
        file: "admin.webp",
        title: "Admin dashboard",
        description: "Back-office overview of orders and inventory.",
        order: 1,
        module: "Administration",
        role: "cover",
        essential: true,
        page: "Admin dashboard",
        mustShow: ["Order summary", "Navigation to modules"],
      },
      C,
    ),
    shot(
      {
        id: "orders",
        file: "orders.webp",
        title: "Order management",
        description: "Order list with payment and fulfilment status.",
        order: 2,
        module: "Orders & payments",
        essential: true,
        page: "Orders list",
        mustShow: ["Order status", "Payment status"],
        redact: ["Customer names and addresses"],
      },
      C,
    ),
    shot(
      {
        id: "products",
        file: "products.webp",
        title: "Product & inventory",
        description: "Product editor with tier pricing and stock.",
        order: 3,
        module: "Catalogue & inventory",
        page: "Product edit",
        mustShow: ["Quantity tiers", "Stock level"],
      },
      C,
    ),
    shot(
      {
        id: "storefront",
        file: "storefront.webp",
        title: "Storefront",
        description: "Customer-facing product page.",
        order: 4,
        module: "Storefront",
        page: "Product page",
        mustShow: ["Tier pricing display", "Add to cart"],
      },
      C,
    ),
  ],
  seo: {
    title: "E-Commerce & Order Management Platform Case Study",
    description:
      "Case study: a custom commerce and order-management platform replacing Shopify, with inventory, quantity-tier pricing, promotions, Razorpay payments and CRM integration.",
  },
};

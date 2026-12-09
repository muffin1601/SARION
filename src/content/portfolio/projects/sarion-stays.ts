import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const sarionStays: Project = {
  slug: "sarion-stays",
  title: "Sarion Stays: Hospitality Management System",
  shortTitle: "Sarion Stays",
  category: "Hospitality SaaS",
  filters: ["saas"],
  role: "Software Engineer",
  rank: 10,
  flagship: false,
  confidential: C,
  summary:
    "Multi-tenant property management: properties, rooms and units, availability calendars, staff, channel listings and iCal synchronization.",
  description:
    "A multi-tenant hospitality system for managing properties, units, availability and staff, with iCal synchronization to keep calendars aligned with channel listings.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Supabase"],
  overview: {
    paragraphs: [
      "Property operators manage their properties, rooms and units, see availability on a calendar, assign staff and track where each unit is listed.",
      "Availability is synchronized through iCal feeds so bookings made on external channels block the same dates internally. Each operator's data is isolated in a multi-tenant model with role-based permissions and database-level security.",
    ],
    audience: ["Property operators", "Property staff"],
  },
  problem: {
    intro:
      "Operators listing units on several channels risk double bookings and scattered operations.",
    points: [
      {
        title: "Calendar drift",
        body: "Availability updated in one place is not reflected in others.",
      },
      {
        title: "Operational sprawl",
        body: "Properties, units and staff assignments are tracked separately.",
      },
      { title: "Multi-operator data", body: "Each operator's data must stay isolated." },
    ],
  },
  solution: {
    intro: "One multi-tenant system that owns inventory and availability.",
    points: [
      {
        title: "Property & unit model",
        body: "Properties contain rooms and units with their own availability.",
      },
      {
        title: "iCal synchronization",
        body: "Calendars are synchronized with channel listings through iCal.",
      },
      {
        title: "Tenant isolation",
        body: "Multi-tenant architecture with role-based permissions and database-level security.",
      },
    ],
  },
  contributions: [
    "Designed the multi-tenant property, room and unit data model.",
    "Built availability calendars and iCal synchronization.",
    "Implemented staff management and channel listing records.",
    "Implemented role-based permissions and database-level security.",
  ],
  architecture: {
    kind: "layers",
    title: "Sarion Stays architecture",
    caption: "Availability is owned internally and reconciled with channels over iCal.",
    layers: [
      {
        label: "Clients",
        nodes: [
          { label: "Operator dashboard", tone: "client" },
          { label: "Staff views", tone: "client" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js", detail: "TypeScript", tone: "app" },
          { label: "Roles & permissions", tone: "security" },
        ],
      },
      {
        label: "Services",
        nodes: [
          { label: "Properties & units", tone: "service" },
          { label: "Availability calendar", tone: "service" },
          { label: "Staff", tone: "service" },
          { label: "iCal sync", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { label: "PostgreSQL", detail: "Prisma · Supabase", tone: "data" },
          { label: "Database-level security", tone: "security" },
        ],
      },
      { label: "External", nodes: [{ label: "Channel iCal feeds", tone: "external" }] },
    ],
    flows: [
      {
        title: "Calendar sync",
        steps: [
          "Fetch channel iCal feed",
          "Parse booked date ranges",
          "Block matching dates on the unit calendar",
          "Expose the unit's own iCal feed to channels",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Properties & units",
      description: "Properties with rooms and units.",
      capabilities: ["Properties", "Rooms", "Units"],
      screenshotId: "properties",
    },
    {
      name: "Availability",
      description: "Calendar of availability per unit.",
      capabilities: ["Calendar", "Blocks"],
      screenshotId: "calendar",
    },
    {
      name: "Channel listings & iCal",
      description: "Listing records and calendar synchronization.",
      capabilities: ["Listings", "iCal import/export"],
    },
    {
      name: "Staff",
      description: "Staff management and permissions.",
      capabilities: ["Staff", "Roles"],
    },
  ],
  challenges: [
    {
      title: "Avoiding double bookings across channels",
      problem: "Each channel keeps its own calendar.",
      solution: "iCal synchronization imports channel bookings and exports internal availability.",
      outcome: "Dates booked on one channel are blocked on the internal calendar.",
    },
    {
      title: "Isolating operators",
      problem: "Multiple operators share the same database.",
      solution:
        "Tenant-scoped data model with role-based permissions and database-level security policies.",
      outcome: "Operators only see and change their own properties.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "TypeScript"],
    Database: ["PostgreSQL", "Prisma", "Supabase"],
    Security: ["Multi-tenancy", "Role-based permissions", "Database-level security"],
    Integrations: ["iCal"],
  },
  metrics: [],
  related: ["sarion-os", "sarion", "field-operations"],
  screenshots: [
    shot(
      {
        id: "calendar",
        file: "calendar.webp",
        title: "Availability calendar",
        description: "Unit availability with synchronized bookings.",
        order: 1,
        module: "Availability",
        role: "cover",
        essential: true,
        page: "Availability calendar",
        mustShow: ["Calendar grid", "Blocked dates"],
        redact: ["Guest names"],
      },
      C,
    ),
    shot(
      {
        id: "properties",
        file: "properties.webp",
        title: "Channel sync",
        description: "Blocked dates and iCal feeds synchronized from booking channels.",
        order: 2,
        module: "Properties & units",
        page: "Properties",
        mustShow: ["Properties", "Units"],
      },
      C,
    ),
  ],
  seo: {
    title: "Sarion Stays — Hospitality Management Case Study",
    description:
      "Case study: a multi-tenant hospitality management system with properties and units, availability calendars, staff management and iCal channel synchronization.",
  },
};

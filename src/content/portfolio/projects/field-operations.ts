import type { Project } from "../types";
import { shot } from "../screenshots";

const C = true;

export const fieldOperations: Project = {
  slug: "field-operations",
  title: "GPS-Based Field Operations & Expense Management System",
  shortTitle: "GPS Field Operations",
  category: "Geospatial Software & Business Automation",
  filters: ["geospatial", "enterprise"],
  context: "Watcon International",
  role: "Full Stack Engineer",
  rank: 4,
  flagship: true,
  confidential: C,
  summary:
    "Offline-first PWA that verifies site visits by GPS and geofence, computes road distance across routing providers and automates travel reimbursement.",
  description:
    "A production field-operations PWA that turns employee site visits into verified, road-distance-based reimbursement claims — and keeps working without a network connection.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Google Maps", "OSRM", "PWA"],
  overview: {
    paragraphs: [
      "Field staff record site visits from their phones. Each visit is checked against the site's location, the travelled road distance is calculated, and the reimbursement is derived from that verified distance rather than self-reported kilometres.",
      "Because field locations often have poor connectivity, the application is an offline-first PWA: visits and expenses are captured locally in IndexedDB and synchronized when the device reconnects. Administrators review claims with the route evidence attached.",
    ],
    audience: ["Field employees", "Administrators and approvers", "Accounts"],
  },
  problem: {
    intro:
      "Travel reimbursement based on self-reported distances is slow to verify and hard to audit.",
    points: [
      {
        title: "Unverifiable visits",
        body: "There was no reliable evidence that a claimed site visit took place at the site.",
      },
      {
        title: "Distance disputes",
        body: "Straight-line or self-reported distances do not reflect the road distance actually travelled.",
      },
      {
        title: "No connectivity on site",
        body: "A network-dependent app fails exactly where field staff need it.",
      },
      {
        title: "Manual calculation",
        body: "Reimbursement amounts were calculated and checked by hand.",
      },
    ],
  },
  solution: {
    intro:
      "Combine device GPS, geofencing and road routing into a verified claim, captured offline and synchronized safely.",
    points: [
      {
        title: "GPS verification & geofencing",
        body: "Visits are validated against geofences around registered sites.",
      },
      {
        title: "Multi-provider road distance",
        body: "Road distance is calculated through Google Maps APIs and OSRM, with results cached to avoid repeated routing calls.",
      },
      {
        title: "Offline-first capture",
        body: "Records are written to IndexedDB first and synchronized to PostgreSQL when online.",
      },
      {
        title: "Automated reimbursement",
        body: "Reimbursement is computed from the verified distance and presented for administrative review.",
      },
    ],
  },
  contributions: [
    "Built the production PWA for GPS-verified site visits and reimbursements.",
    "Implemented geofence verification of visits against registered site locations.",
    "Integrated multi-provider routing (Google Maps APIs and OSRM) for road-distance calculation, with distance caching.",
    "Designed offline capture in IndexedDB with synchronization to the server.",
    "Implemented route verification, automated reimbursement calculation and the administrative review workflow.",
    "Applied concurrency control so synchronization and review cannot produce conflicting claim states.",
  ],
  architecture: {
    kind: "layers",
    title: "Field operations architecture",
    caption: "Offline-first capture on the device, geospatial verification on the server.",
    layers: [
      {
        label: "Device",
        nodes: [
          { label: "PWA", detail: "Installable · offline", tone: "client" },
          { label: "Device GPS", detail: "Geolocation API", tone: "client" },
          { label: "IndexedDB", detail: "Local queue", tone: "data" },
        ],
      },
      {
        label: "Sync",
        nodes: [
          { label: "Sync engine", detail: "Replays queued records", tone: "service" },
          { label: "Concurrency control", detail: "Conflict-safe writes", tone: "security" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js API", tone: "app" },
          { label: "Auth & roles", detail: "Employee · admin", tone: "security" },
        ],
      },
      {
        label: "Geospatial services",
        nodes: [
          { label: "Geofence check", tone: "service" },
          { label: "Route verification", tone: "service" },
          { label: "Distance cache", tone: "service" },
          { label: "Reimbursement calculator", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [{ label: "PostgreSQL", detail: "Prisma · Supabase", tone: "data" }],
      },
      {
        label: "Routing providers",
        nodes: [
          { label: "Google Maps APIs", tone: "external" },
          { label: "OSRM", tone: "external" },
        ],
      },
    ],
    flows: [
      {
        title: "Visit capture (offline)",
        steps: [
          "GPS position captured on site",
          "Visit written to IndexedDB",
          "Queued for synchronization",
        ],
      },
      {
        title: "Verification",
        steps: [
          "Synced visit checked against site geofence",
          "Road distance looked up in cache or routing provider",
          "Reimbursement computed from verified distance",
          "Claim queued for admin review",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Site visits",
      description: "GPS-captured visits verified against site geofences.",
      capabilities: ["GPS capture", "Geofencing"],
      screenshotId: "visit",
    },
    {
      name: "Routing & distance",
      description: "Road distance from multiple routing providers with caching.",
      capabilities: ["Google Maps", "OSRM", "Distance cache"],
      screenshotId: "route",
    },
    {
      name: "Expenses & reimbursement",
      description: "Travel reimbursement calculated from verified distance, plus expense entries.",
      capabilities: ["Automated calculation", "Expense records"],
      screenshotId: "claims",
    },
    {
      name: "Offline sync",
      description: "IndexedDB-backed capture with background synchronization.",
      capabilities: ["Offline queue", "Sync status"],
      screenshotId: "offline",
    },
    {
      name: "Administrative review",
      description: "Review and approval of claims with route evidence.",
      capabilities: ["Review queue", "Approvals"],
      screenshotId: "review",
    },
  ],
  challenges: [
    {
      title: "Working without connectivity",
      problem:
        "Site visits happen where the network is weakest, and lost submissions mean lost claims.",
      solution:
        "Every record is persisted locally in IndexedDB first and synchronized when the device reconnects.",
      outcome: "Capturing a visit does not depend on network availability.",
    },
    {
      title: "Reliable road distance",
      problem:
        "A single routing provider can fail, rate-limit or disagree with the route travelled.",
      solution:
        "Road distance is computed through multiple providers (Google Maps APIs and OSRM) and cached for repeated origin–destination pairs.",
      outcome: "Distance calculation has a fallback path and avoids redundant routing calls.",
    },
    {
      title: "Concurrent sync and review",
      problem: "A device can synchronize a claim while an administrator is reviewing it.",
      solution:
        "Concurrency control on claim writes prevents stale updates from overwriting newer state.",
      outcome: "A claim cannot end up in contradictory states from overlapping writes.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "TypeScript", "PWA", "IndexedDB"],
    Backend: ["Next.js API"],
    Database: ["PostgreSQL", "Prisma", "Supabase"],
    Integrations: ["Google Maps APIs", "OSRM"],
    Security: ["Role-based access", "Concurrency control"],
  },
  metrics: [],
  notes: [
    "Private company software: screenshots must use test locations — no real employee routes, homes or site addresses.",
  ],
  related: ["enterprise-erp", "sarion-os", "commerce-pricing"],
  screenshots: [
    shot(
      {
        id: "visit",
        file: "visit-mobile.webp",
        title: "Site visit capture",
        description: "Mobile visit capture with GPS verification.",
        order: 1,
        module: "Site visits",
        role: "cover",
        essential: true,
        aspect: "9:16",
        page: "Mobile: new site visit",
        mustShow: ["GPS status", "Geofence result", "Submit action"],
        redact: ["Real coordinates and site names"],
      },
      C,
    ),
    shot(
      {
        id: "route",
        file: "route.webp",
        title: "Route verification",
        description: "Verified road route and distance for a trip.",
        order: 2,
        module: "Routing & distance",
        essential: true,
        page: "Route / trip detail",
        mustShow: ["Map with route", "Computed road distance"],
        redact: ["Employee home locations and real addresses"],
      },
      C,
    ),
    shot(
      {
        id: "claims",
        file: "claims.webp",
        title: "Reimbursement claims",
        description: "Claims with verified distance and computed amount.",
        order: 3,
        module: "Expenses & reimbursement",
        essential: true,
        page: "Claims list",
        mustShow: ["Distance", "Calculated amount", "Status"],
      },
      C,
    ),
    shot(
      {
        id: "offline",
        file: "offline-mobile.webp",
        title: "Offline mode",
        description: "Queued records waiting to synchronize.",
        order: 4,
        module: "Offline sync",
        aspect: "9:16",
        page: "Mobile: offline / sync queue",
        mustShow: ["Offline indicator", "Pending sync items"],
      },
      C,
    ),
    shot(
      {
        id: "review",
        file: "review.webp",
        title: "Admin review",
        description: "Administrator reviewing a claim with route evidence.",
        order: 5,
        module: "Administrative review",
        page: "Admin review queue",
        mustShow: ["Claim details", "Approve/reject actions"],
      },
      C,
    ),
  ],
  seo: {
    title: "GPS Field Operations & Expense Management Case Study",
    description:
      "Case study: an offline-first PWA with GPS verification, geofencing, multi-provider road-distance routing (Google Maps, OSRM) and automated travel reimbursement.",
  },
};

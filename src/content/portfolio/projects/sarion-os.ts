import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const sarionOs: Project = {
  slug: "sarion-os",
  title: "Sarion OS: Team Operations Platform",
  shortTitle: "Sarion OS",
  category: "Enterprise SaaS",
  filters: ["saas", "enterprise"],
  role: "Software Engineer",
  rank: 9,
  flagship: false,
  confidential: C,
  summary:
    "Internal operations platform for teams, tasks, meetings, targets, leads and knowledge — secured with Row-Level Security and scheduled push notifications.",
  description:
    "A team operations platform that brings tasks, meetings, performance targets, leads and knowledge into one workspace, with database-enforced access through Supabase Row-Level Security.",
  stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Web Push"],
  overview: {
    paragraphs: [
      "Sarion OS coordinates day-to-day team operations: who is working on what, upcoming meetings, targets and progress, incoming leads and shared knowledge.",
      "Access is enforced in the database with PostgreSQL Row-Level Security, and scheduled Supabase Edge Functions deliver Web Push notifications and Resend emails so reminders reach people without anyone sending them manually.",
    ],
    audience: ["Team members", "Team leads and managers", "Administrators"],
  },
  problem: {
    intro: "Team operations spread across chat, spreadsheets and calendars lose accountability.",
    points: [
      {
        title: "Scattered work",
        body: "Tasks, meetings and targets were tracked in different places.",
      },
      {
        title: "Missed reminders",
        body: "Follow-ups depended on someone remembering to send them.",
      },
      {
        title: "Access control",
        body: "Different roles must see different data, enforced reliably.",
      },
    ],
  },
  solution: {
    intro: "One workspace with database-level security and scheduled notifications.",
    points: [
      {
        title: "Unified modules",
        body: "Teams, tasks, meetings, targets, leads and knowledge share one data model.",
      },
      {
        title: "Row-Level Security",
        body: "PostgreSQL RLS policies enforce access in the database itself.",
      },
      {
        title: "Granular permissions",
        body: "Role permissions control what each user can view and change.",
      },
      {
        title: "Scheduled notifications",
        body: "Edge Functions send Web Push notifications and Resend emails on a schedule.",
      },
    ],
  },
  contributions: [
    "Built team, task, meeting, target, lead and knowledge modules.",
    "Designed granular permissions enforced through PostgreSQL Row-Level Security.",
    "Implemented scheduled push notifications with Supabase Edge Functions and Web Push.",
    "Integrated Resend for transactional email.",
    "Built operational dashboards.",
  ],
  architecture: {
    kind: "layers",
    title: "Sarion OS architecture",
    caption: "Access control lives in the database; scheduling lives in Edge Functions.",
    layers: [
      {
        label: "Clients",
        nodes: [
          { label: "Web app", detail: "Next.js", tone: "client" },
          { label: "Push subscriptions", detail: "Service worker", tone: "client" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { label: "Next.js", detail: "TypeScript", tone: "app" },
          { label: "Supabase Auth", tone: "security" },
        ],
      },
      {
        label: "Modules",
        nodes: [
          { label: "Teams & tasks", tone: "service" },
          { label: "Meetings", tone: "service" },
          { label: "Targets", tone: "service" },
          { label: "Leads", tone: "service" },
          { label: "Knowledge", tone: "service" },
          { label: "Dashboards", tone: "service" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { label: "PostgreSQL", detail: "Supabase", tone: "data" },
          { label: "Row-Level Security", detail: "Policies per role", tone: "security" },
        ],
      },
      {
        label: "Scheduled",
        nodes: [{ label: "Edge Functions", detail: "Scheduled jobs", tone: "service" }],
      },
      {
        label: "External",
        nodes: [
          { label: "Web Push", tone: "external" },
          { label: "Resend", tone: "external" },
        ],
      },
    ],
    flows: [
      {
        title: "Reminder",
        steps: [
          "Scheduled Edge Function runs",
          "Due items queried under RLS-aware access",
          "Web Push notification sent",
          "Email sent via Resend where configured",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Teams & tasks",
      description: "Team structure and task assignment.",
      capabilities: ["Teams", "Tasks"],
      screenshotId: "tasks",
    },
    {
      name: "Meetings",
      description: "Meeting scheduling and notes.",
      capabilities: ["Scheduling", "Reminders"],
    },
    {
      name: "Performance targets",
      description: "Targets and progress tracking.",
      capabilities: ["Targets", "Progress"],
      screenshotId: "dashboard",
    },
    {
      name: "Leads",
      description: "Lead tracking for the team.",
      capabilities: ["Lead list", "Ownership"],
    },
    {
      name: "Knowledge",
      description: "Shared team knowledge.",
      capabilities: ["Articles", "Search"],
    },
    {
      name: "Notifications",
      description: "Scheduled push and email notifications.",
      capabilities: ["Web Push", "Resend"],
    },
  ],
  challenges: [
    {
      title: "Security enforced below the application",
      problem: "Application-only checks can be bypassed by any query path that forgets them.",
      solution: "Row-Level Security policies in PostgreSQL restrict rows by user and role.",
      outcome: "Data access rules hold regardless of which client or function issues the query.",
    },
    {
      title: "Reliable scheduled notifications",
      problem: "Reminders must fire on time without a long-running server.",
      solution: "Scheduled Supabase Edge Functions query due items and send Web Push and email.",
      outcome: "Reminders run without a dedicated always-on worker.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "TypeScript"],
    Backend: ["Supabase Edge Functions"],
    Database: ["PostgreSQL", "Supabase"],
    Security: ["Row-Level Security", "Granular permissions"],
    Integrations: ["Web Push", "Resend"],
  },
  metrics: [],
  related: ["sarion", "sarion-stays", "enterprise-erp"],
  screenshots: [
    shot(
      {
        id: "dashboard",
        file: "dashboard.webp",
        title: "Operations dashboard",
        description: "Team targets, tasks and upcoming meetings.",
        order: 1,
        module: "Dashboards",
        role: "cover",
        essential: true,
        page: "Dashboard",
        mustShow: ["Targets", "Tasks", "Meetings"],
      },
      C,
    ),
    shot(
      {
        id: "tasks",
        file: "tasks.webp",
        title: "Team pulse",
        description: "Team capacity, progress and recent activity.",
        order: 2,
        module: "Teams & tasks",
        page: "Tasks",
        mustShow: ["Tasks", "Assignees", "Status"],
      },
      C,
    ),
    shot(
      {
        id: "permissions",
        file: "permissions.webp",
        title: "Permissions",
        description: "Role permissions configuration.",
        order: 3,
        module: "Permissions",
        page: "Settings / roles",
        mustShow: ["Roles", "Permissions"],
      },
      C,
    ),
  ],
  seo: {
    title: "Sarion OS — Team Operations Platform Case Study",
    description:
      "Case study: a team operations platform for tasks, meetings, targets, leads and knowledge, secured with PostgreSQL Row-Level Security and scheduled Web Push notifications.",
  },
};

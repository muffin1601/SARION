import type { SkillGroup } from "./types";

/**
 * Technical skills, grouped. Add a technology by appending it to a group's
 * `skills` array; add a group by appending a new object. No proficiency
 * percentages by design.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  { label: "Programming", skills: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    label: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "SSR",
      "PWA",
      "Fabric.js",
    ],
  },
  {
    label: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Webhooks",
      "Scheduled Jobs",
      "Service-Layer Architecture",
    ],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Firestore", "Prisma", "Mongoose", "Drizzle", "pgvector"],
  },
  {
    label: "Architecture",
    skills: [
      "System Design",
      "Multi-Tenancy",
      "Modular Architecture",
      "Transaction Management",
      "Idempotency",
      "Concurrency Control",
      "Database Migration",
    ],
  },
  {
    label: "Security",
    skills: [
      "JWT",
      "OAuth",
      "RBAC",
      "RLS",
      "HMAC Verification",
      "API Security",
      "Tenant Isolation",
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      "Firebase",
      "Supabase",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Linux",
      "Nginx",
      "PM2",
    ],
  },
  {
    label: "AI Engineering",
    skills: [
      "LLM APIs",
      "RAG",
      "Embeddings",
      "Vector Search",
      "Semantic Search",
      "OCR",
      "Claude API",
      "OpenAI",
      "Groq",
      "Gemini",
    ],
  },
  {
    label: "Testing",
    skills: [
      "Vitest",
      "Playwright",
      "Supertest",
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
    ],
  },
];

import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const aiKnowledgeCopilot: Project = {
  slug: "ai-knowledge-copilot",
  title: "AI-Powered Knowledge Management System",
  shortTitle: "AI Knowledge Copilot",
  category: "AI & Document Intelligence",
  filters: ["ai", "saas"],
  context: "Independent Project",
  role: "Software Engineer",
  rank: 6,
  flagship: true,
  confidential: C,
  summary:
    "Multi-tenant RAG application: document ingestion, embeddings in pgvector, workspace-scoped similarity search and streaming answers with conversation history.",
  description:
    "A retrieval-augmented generation (RAG) system that answers questions from a workspace's own documents, with retrieval scoped to the workspace and every answer streamed from the LLM.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "OpenAI Embeddings", "Groq"],
  overview: {
    paragraphs: [
      "Teams upload PDFs, Word documents and text files into a workspace. The system extracts text, splits it into chunks, generates embeddings and stores them in PostgreSQL with pgvector.",
      "When a user asks a question, the question is embedded, the most similar chunks from that workspace are retrieved by cosine similarity, and an LLM answers from that context with the response streamed to the browser. Conversations are stored, access is role-based and actions are audit-logged.",
    ],
    audience: ["Teams with internal documentation", "Workspace administrators"],
  },
  problem: {
    intro:
      "Knowledge locked in documents is hard to search, and a general-purpose chatbot does not know an organization's own content.",
    points: [
      {
        title: "Keyword search falls short",
        body: "Questions phrased differently from the source text miss relevant passages.",
      },
      {
        title: "Ungrounded answers",
        body: "An LLM without retrieved context answers from general knowledge, not the team's documents.",
      },
      {
        title: "Data boundaries",
        body: "One team's documents must never be retrieved into another team's answers.",
      },
    ],
  },
  solution: {
    intro: "Ground every answer in retrieved, workspace-scoped document chunks.",
    points: [
      {
        title: "Ingestion pipeline",
        body: "PDF, DOCX and text parsing, chunking and embedding with OpenAI Embeddings.",
      },
      {
        title: "Vector search in PostgreSQL",
        body: "pgvector stores embeddings next to relational data; retrieval uses cosine similarity.",
      },
      {
        title: "Workspace scoping",
        body: "Similarity search is filtered by workspace so retrieval never crosses tenant boundaries.",
      },
      {
        title: "Streaming answers",
        body: "Groq-hosted models generate answers streamed through the Vercel AI SDK.",
      },
    ],
  },
  contributions: [
    "Designed and built the full application as an independent project.",
    "Implemented the ingestion pipeline: document parsing (PDF, DOCX, text), chunking and embedding generation.",
    "Modelled embeddings in PostgreSQL with pgvector and implemented cosine similarity retrieval scoped by workspace.",
    "Implemented streaming LLM responses with the Vercel AI SDK and stored conversation history.",
    "Implemented role-based access and audit logging.",
  ],
  architecture: {
    kind: "pipeline",
    title: "RAG architecture",
    caption:
      "Ingestion writes embeddings; querying retrieves workspace-scoped chunks and streams a grounded answer. No autonomous agents or tool calling.",
    tracks: [
      {
        label: "Ingestion",
        steps: [
          { label: "Upload", detail: "PDF · DOCX · TXT", tone: "client" },
          { label: "Text extraction", tone: "service" },
          { label: "Chunking", tone: "service" },
          { label: "Embeddings", detail: "OpenAI Embeddings", tone: "external" },
          { label: "Store vectors", detail: "pgvector", tone: "data" },
        ],
      },
      {
        label: "Query",
        steps: [
          { label: "Question", tone: "client" },
          { label: "Embed question", detail: "OpenAI Embeddings", tone: "external" },
          { label: "Cosine similarity", detail: "Workspace-scoped", tone: "security" },
          { label: "Prompt with context", tone: "service" },
          { label: "Stream answer", detail: "Groq · Vercel AI SDK", tone: "external" },
        ],
      },
    ],
    shared: {
      label: "Shared foundation",
      nodes: [
        { label: "PostgreSQL + pgvector", detail: "Prisma", tone: "data" },
        { label: "RBAC", detail: "Workspace roles", tone: "security" },
        { label: "Audit log", tone: "data" },
        { label: "Conversation history", tone: "data" },
      ],
    },
    flows: [
      {
        title: "Answering a question",
        steps: [
          "User asks within a workspace",
          "Question embedded",
          "Top-k chunks retrieved by cosine similarity, filtered by workspace",
          "LLM prompted with retrieved context",
          "Answer streamed and stored in conversation history",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Document ingestion",
      description: "Upload, parse, chunk and embed documents.",
      capabilities: ["PDF / DOCX / TXT", "Chunking", "Embeddings"],
      screenshotId: "documents",
    },
    {
      name: "Semantic retrieval",
      description: "Workspace-scoped cosine similarity search in pgvector.",
      capabilities: ["pgvector", "Workspace filter"],
    },
    {
      name: "Chat",
      description: "Streaming answers with conversation history.",
      capabilities: ["Streaming", "History"],
      screenshotId: "chat",
    },
    {
      name: "Access & audit",
      description: "Role-based access with audit logging.",
      capabilities: ["RBAC", "Audit log"],
      screenshotId: "audit",
    },
  ],
  challenges: [
    {
      title: "Retrieval that respects tenant boundaries",
      problem:
        "Vector similarity is computed across all stored embeddings unless it is constrained.",
      solution:
        "Every similarity query is filtered by workspace in the same SQL statement as the vector ordering.",
      outcome: "Retrieved context can only come from the asking user's workspace.",
    },
    {
      title: "Chunking for useful context",
      problem: "Chunks that are too large dilute relevance; too small loses meaning.",
      solution:
        "Documents are split into bounded chunks before embedding, with each chunk linked to its source document.",
      outcome: "Retrieved passages are traceable back to the document they came from.",
    },
    {
      title: "Responsive answers",
      problem: "Waiting for a full LLM completion makes the interface feel stalled.",
      solution: "Responses are streamed token by token through the Vercel AI SDK.",
      outcome: "Users see the answer forming immediately.",
    },
  ],
  techStack: {
    Frontend: ["Next.js", "TypeScript"],
    Backend: ["Next.js route handlers", "Vercel AI SDK"],
    Database: ["PostgreSQL", "pgvector", "Prisma"],
    Security: ["Role-based access", "Workspace-scoped retrieval", "Audit logging"],
    "AI & Media": ["OpenAI Embeddings", "Groq", "RAG", "Cosine similarity search"],
  },
  metrics: [],
  related: ["sarion-studio", "sarion", "commerce-pricing"],
  screenshots: [
    shot(
      {
        id: "chat",
        file: "chat.webp",
        title: "Chat with documents",
        description: "Streaming answer grounded in retrieved workspace documents.",
        order: 1,
        module: "Chat",
        role: "cover",
        essential: true,
        page: "Workspace chat",
        mustShow: ["Question", "Streamed answer", "Source references if shown"],
        redact: ["Any private document content — use public sample documents"],
      },
      C,
    ),
    shot(
      {
        id: "documents",
        file: "documents.webp",
        title: "Document library",
        description: "Uploaded documents and ingestion status.",
        order: 2,
        module: "Document ingestion",
        essential: true,
        page: "Documents / upload",
        mustShow: ["Document list", "Processing status"],
      },
      C,
    ),
    shot(
      {
        id: "audit",
        file: "audit.webp",
        title: "Audit log",
        description: "Audit trail of workspace actions.",
        order: 3,
        module: "Access & audit",
        page: "Audit log",
        mustShow: ["Actions", "Actor", "Timestamp"],
      },
      C,
    ),
  ],
  seo: {
    title: "AI Knowledge Copilot — RAG System Case Study",
    description:
      "Case study: a multi-tenant RAG application with document ingestion, OpenAI embeddings in pgvector, workspace-scoped cosine similarity search and streaming Groq responses.",
  },
};

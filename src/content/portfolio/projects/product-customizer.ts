import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const productCustomizer: Project = {
  slug: "product-customizer",
  title: "Interactive Product Customization System",
  shortTitle: "Product Customizer",
  category: "Interactive Software & Commerce",
  filters: ["interactive", "commerce"],
  role: "Frontend Engineer",
  rank: 11,
  flagship: false,
  confidential: C,
  summary:
    "Canvas-based product designer: SVG recoloring, text and image layers, live preview, undo/redo and PNG/PDF export.",
  description:
    "A browser-based product customization tool where customers recolor product templates, add text and images, preview the result and export print-ready files.",
  stack: ["React", "Next.js", "Fabric.js", "SVG", "Redux"],
  overview: {
    paragraphs: [
      "Customers start from a product template, change its colours, add text and upload images, then preview the finished design before ordering.",
      "The editor is built on a Fabric.js canvas with SVG templates whose regions can be recoloured individually. Editor state is managed in Redux, which makes undo and redo a matter of moving through recorded states, and designs export to PNG and PDF.",
    ],
    audience: ["Customers designing custom products", "Production teams receiving print files"],
  },
  problem: {
    intro: "Customization by email back-and-forth is slow and ambiguous.",
    points: [
      {
        title: "Unclear requests",
        body: "Text descriptions of a design are easy to misinterpret.",
      },
      { title: "No preview", body: "Customers could not see the result before ordering." },
      { title: "Production files", body: "Designs had to be recreated for print." },
    ],
  },
  solution: {
    intro: "Let customers design directly on the product and export the result.",
    points: [
      {
        title: "SVG recoloring",
        body: "Template regions are addressable SVG elements that can be recoloured.",
      },
      { title: "Layers", body: "Text and image layers on a Fabric.js canvas." },
      { title: "History", body: "Undo and redo through recorded editor state." },
      { title: "Export", body: "PNG and PDF export of the finished design." },
    ],
  },
  contributions: [
    "Built the Fabric.js canvas editor with SVG template loading and region recoloring.",
    "Implemented text customization and image uploads as canvas layers.",
    "Implemented undo/redo with Redux-managed editor state.",
    "Implemented design preview and PNG/PDF export.",
  ],
  architecture: {
    kind: "pipeline",
    title: "Editor architecture",
    caption: "Client-side editor: user actions update Redux state, which drives the canvas.",
    tracks: [
      {
        label: "Editing",
        steps: [
          { label: "SVG template", tone: "data" },
          { label: "Fabric.js canvas", tone: "app" },
          { label: "Recolor · text · image", tone: "client" },
          { label: "Redux state", detail: "History stack", tone: "service" },
          { label: "Undo / redo", tone: "service" },
        ],
      },
      {
        label: "Output",
        steps: [
          { label: "Preview", tone: "client" },
          { label: "Export", detail: "PNG · PDF", tone: "data" },
        ],
      },
    ],
    flows: [
      {
        title: "Edit cycle",
        steps: [
          "User changes a colour, text or image",
          "Action recorded in Redux history",
          "Canvas re-renders from state",
          "Undo/redo moves through history",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Canvas editor",
      description: "Fabric.js canvas with SVG templates.",
      capabilities: ["SVG loading", "Recoloring"],
      screenshotId: "editor",
    },
    {
      name: "Text & images",
      description: "Text and uploaded image layers.",
      capabilities: ["Text", "Image upload"],
    },
    { name: "History", description: "Undo and redo.", capabilities: ["Undo", "Redo"] },
    {
      name: "Preview & export",
      description: "Design preview and file export.",
      capabilities: ["Preview", "PNG", "PDF"],
      screenshotId: "preview",
    },
  ],
  challenges: [
    {
      title: "Undo/redo on a mutable canvas",
      problem: "Canvas objects mutate in place, which makes history hard to reconstruct.",
      solution:
        "Editor state is captured in Redux and the canvas is restored from recorded states.",
      outcome: "Every edit can be undone and redone.",
    },
    {
      title: "Recoloring specific regions",
      problem: "Raster templates cannot be recoloured by region.",
      solution: "Templates are SVG, so each region is an addressable element with its own fill.",
      outcome: "Customers recolour individual parts of the product.",
    },
  ],
  techStack: {
    Frontend: ["React", "Next.js", "TypeScript / JavaScript", "Fabric.js", "SVG", "Redux"],
  },
  metrics: [],
  related: ["commerce-platform", "commerce-pricing", "sarion-studio"],
  screenshots: [
    shot(
      {
        id: "editor",
        file: "editor.webp",
        title: "Design editor",
        description: "Canvas editor with recoloring and layer tools.",
        order: 1,
        module: "Canvas editor",
        role: "cover",
        essential: true,
        page: "Editor",
        mustShow: ["Canvas with template", "Colour controls", "Text/image tools"],
      },
      C,
    ),
    shot(
      {
        id: "preview",
        file: "preview.webp",
        title: "Preview & export",
        description: "Finished design preview with export options.",
        order: 2,
        module: "Preview & export",
        page: "Preview / export dialog",
        mustShow: ["Preview", "PNG/PDF export"],
      },
      C,
    ),
  ],
  seo: {
    title: "Interactive Product Customization System Case Study",
    description:
      "Case study: a Fabric.js product customizer with SVG recoloring, text and image layers, Redux-backed undo/redo, live preview and PNG/PDF export.",
  },
};

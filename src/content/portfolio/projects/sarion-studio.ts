import type { Project } from "../types";
import { shot } from "../screenshots";

const C = false;

export const sarionStudio: Project = {
  slug: "sarion-studio",
  title: "Sarion Studio: AI Media Automation Engine",
  shortTitle: "Sarion Studio",
  category: "AI & Media Engineering",
  filters: ["ai"],
  role: "Software Engineer",
  rank: 8,
  flagship: false,
  confidential: C,
  summary:
    "Configuration-driven video pipeline: Whisper transcription with word-level timestamps, automatic scene classification and themed Remotion rendering.",
  description:
    "A media automation engine that turns a recording and a configuration file into a rendered, captioned video — transcribing with Whisper, classifying scenes and rendering with Remotion.",
  stack: ["TypeScript", "React", "Python", "Whisper", "Remotion", "Gemini"],
  overview: {
    paragraphs: [
      "Producing short product videos by hand means re-timing captions and re-cutting scenes for every edit. Sarion Studio automates that pipeline.",
      "A Python stage transcribes the audio with Whisper and keeps word-level timestamps. Scenes are classified automatically, with Google Gemini used in the pipeline, and a configuration file selects the theme. Remotion then renders the video from React components, so the output is reproducible from its inputs.",
    ],
    audience: ["Product and marketing teams producing explainer videos"],
  },
  problem: {
    intro: "Video editing is manual and not reproducible.",
    points: [
      {
        title: "Caption timing",
        body: "Aligning captions to speech by hand is slow and breaks after every edit.",
      },
      { title: "Inconsistent output", body: "Each video ends up styled slightly differently." },
      { title: "No pipeline", body: "Re-rendering after a change means repeating the whole edit." },
    ],
  },
  solution: {
    intro: "Treat video as a build output of configuration, transcript and components.",
    points: [
      {
        title: "Word-level transcription",
        body: "Whisper transcription with word timestamps drives caption timing.",
      },
      {
        title: "Scene classification",
        body: "Segments are classified into scene types automatically.",
      },
      {
        title: "Themed rendering",
        body: "Remotion renders React components with a selectable theme.",
      },
      {
        title: "Configuration-driven",
        body: "A configuration file defines inputs and theme, so renders are repeatable.",
      },
    ],
  },
  contributions: [
    "Designed the configuration-driven processing pipeline.",
    "Implemented Whisper transcription with word-level timestamps (Python).",
    "Implemented automatic scene classification and Gemini integration.",
    "Built theme-based Remotion compositions in React and TypeScript.",
  ],
  architecture: {
    kind: "pipeline",
    title: "Media processing pipeline",
    caption: "Implemented stages only — no external AI video-generation providers.",
    tracks: [
      {
        label: "Pipeline",
        steps: [
          { label: "Config + recording", tone: "client" },
          { label: "Whisper", detail: "Word timestamps · Python", tone: "external" },
          { label: "Scene classification", detail: "Gemini", tone: "service" },
          { label: "Theme selection", tone: "service" },
          { label: "Remotion render", detail: "React compositions", tone: "app" },
          { label: "Video output", tone: "data" },
        ],
      },
    ],
    flows: [
      {
        title: "Render",
        steps: [
          "Read configuration",
          "Transcribe audio with word timestamps",
          "Classify segments into scenes",
          "Render themed composition with Remotion",
        ],
      },
    ],
  },
  modules: [
    {
      name: "Transcription",
      description: "Whisper transcription with word-level timestamps.",
      capabilities: ["Whisper", "Word timestamps"],
      screenshotId: "transcript",
    },
    {
      name: "Scene classification",
      description: "Automatic classification of transcript segments into scenes.",
      capabilities: ["Classification", "Gemini"],
    },
    {
      name: "Rendering",
      description: "Theme-based Remotion compositions.",
      capabilities: ["Remotion", "Themes", "Captions"],
      screenshotId: "render",
    },
  ],
  challenges: [
    {
      title: "Caption sync",
      problem: "Sentence-level timestamps make captions drift from speech.",
      solution: "Word-level timestamps from Whisper drive caption timing directly.",
      outcome: "Captions follow the speaker word by word.",
    },
    {
      title: "Reproducible renders",
      problem: "Hand-edited videos cannot be regenerated after a change.",
      solution:
        "All inputs live in configuration and the render is a deterministic Remotion composition.",
      outcome: "A changed input re-renders without manual editing.",
    },
  ],
  techStack: {
    Frontend: ["React", "Next.js", "TypeScript"],
    Backend: ["Python"],
    "AI & Media": ["Whisper", "Google Gemini", "Remotion"],
  },
  metrics: [],
  related: ["ai-knowledge-copilot", "sarion", "product-customizer"],
  screenshots: [
    shot(
      {
        id: "render",
        file: "render.webp",
        title: "Rendered composition",
        description: "Remotion composition with themed captions.",
        order: 1,
        module: "Rendering",
        role: "cover",
        essential: true,
        page: "Remotion preview / rendered frame",
        mustShow: ["Themed frame", "Word-level captions"],
      },
      C,
    ),
    shot(
      {
        id: "transcript",
        file: "transcript.webp",
        title: "Transcript with timestamps",
        description: "Word-level timestamps and scene labels.",
        order: 2,
        module: "Transcription",
        page: "Transcript / scene output",
        mustShow: ["Words with timestamps", "Scene labels"],
      },
      C,
    ),
  ],
  seo: {
    title: "Sarion Studio — AI Media Automation Case Study",
    description:
      "Case study: a configuration-driven video pipeline with Whisper word-level transcription, automatic scene classification, Gemini integration and themed Remotion rendering.",
  },
};

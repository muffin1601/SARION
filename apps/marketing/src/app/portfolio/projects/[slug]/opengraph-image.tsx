import { ImageResponse } from "next/og";

import { getProject } from "@/lib/portfolio/projects";

// Matches the site-wide card convention in src/app/opengraph-image.tsx.
export const runtime = "nodejs";

export const alt = "Software case study by Sana Arif";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function CaseStudyOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
        padding: "80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 28, fontWeight: 600 }}>
        {`Case study · ${project?.category ?? "Software Engineering"}`}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            color: "white",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            maxWidth: 1000,
          }}
        >
          {project?.title ?? "Software Projects"}
        </div>
        <div style={{ color: "rgba(255,255,255,0.82)", fontSize: 28, maxWidth: 1000 }}>
          {project ? project.stack.slice(0, 5).join(" · ") : ""}
        </div>
      </div>
      <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 26, fontWeight: 500 }}>
        Sana Arif · trysarion.com/portfolio
      </div>
    </div>,
    { ...size },
  );
}

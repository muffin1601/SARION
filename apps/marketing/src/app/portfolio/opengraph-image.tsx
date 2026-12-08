import { ImageResponse } from "next/og";

// Matches the site-wide card convention in src/app/opengraph-image.tsx.
export const runtime = "nodejs";

export const alt = "Sana Arif — Software Development Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function PortfolioOpengraphImage() {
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
      <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 30, fontWeight: 600 }}>
        Engineering Portfolio
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            color: "white",
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          Sana Arif
        </div>
        <div style={{ color: "white", fontSize: 40, fontWeight: 600 }}>
          Software Development Engineer
        </div>
        <div style={{ color: "rgba(255,255,255,0.82)", fontSize: 28, maxWidth: 980 }}>
          Enterprise ERP & CRM · Multi-tenant SaaS · AI applications · Cloud architecture
        </div>
      </div>
      <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 26, fontWeight: 500 }}>
        trysarion.com/portfolio
      </div>
    </div>,
    { ...size },
  );
}

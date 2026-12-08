import type { Metadata } from "next";

import { PortfolioFooter } from "@/components/portfolio/portfolio-footer";
import { PortfolioNav } from "@/components/portfolio/portfolio-nav";
import { PROFILE } from "@/content/portfolio/profile";
// Reuse the Sarion marketing design system (tokens, typography, buttons).
// Imported by alias because this layout is copied verbatim into the
// marketing workspace by scripts/generate-workspace-routes.mjs.
import "@/app/(marketing)/marketing.css";

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} | ${PROFILE.designation}`,
    template: `%s | ${PROFILE.name}`,
  },
  authors: [{ name: PROFILE.name, url: "/portfolio" }],
  creator: PROFILE.name,
};

/**
 * Portfolio shell: own navigation and footer (no Sarion pricing/marketing
 * chrome), inside the shared `.marketingTheme` so tokens, fonts and the
 * light/dark theme match trysarion.com exactly.
 */
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="marketingTheme">
      <PortfolioNav />
      <main id="main">{children}</main>
      <PortfolioFooter />
    </div>
  );
}

import type { RelatedPageLink } from "@/components/marketing/related-pages";
import { getPostBySlug } from "@/lib/blog/posts";
import { getComparisonBySlug } from "@/content/compare/comparisons";
import { getResourceBySlug } from "@/content/resources/resources";
import { getIndustryBySlug } from "@/content/solutions/industries";
import { getToolBySlug } from "@/content/tools/tools";

const STATIC_LABELS: Record<string, Omit<RelatedPageLink, "href">> = {
  "/portal-demo": { label: "Client portal demo", description: "Click through the portal your clients would see." },
  "/scorecard": { label: "Agency Operations Scorecard", description: "Score your agency's operations in about three minutes, free." },
  "/tools": { label: "All free agency calculators", description: "Pricing, profitability, capacity, and growth calculators — no signup." },
  "/pricing": { label: "Pricing", description: "Free plan, paid plans, and a 14-day trial without a card." },
};

/**
 * Resolves an internal path to a RelatedPages card using the target page's own
 * title and summary from the content registries, so anchor text always matches
 * the destination. Unknown or unpublished targets resolve to null and are
 * dropped — a related link can never point at a missing page.
 */
export function resolveInternalLink(href: string): RelatedPageLink | null {
  const [, section, a, b] = href.split("/");
  if (STATIC_LABELS[href]) return { href, ...STATIC_LABELS[href] };
  if (section === "blog" && a && !b) {
    const post = getPostBySlug(a);
    return post ? { href, label: post.title, description: post.description } : null;
  }
  if (section === "tools" && a) {
    const tool = getToolBySlug(a);
    return tool ? { href, label: tool.title, description: tool.metaDescription } : null;
  }
  if (section === "solutions" && a) {
    const industry = getIndustryBySlug(a);
    return industry ? { href, label: `Sarion for ${industry.name}`, description: industry.metaDescription } : null;
  }
  if (section === "compare" && a) {
    const c = getComparisonBySlug(a);
    return c ? { href, label: c.slug === "agency-crm-vs-spreadsheets" ? "Agency CRM vs. Spreadsheets" : `Sarion vs. ${c.competitorName}`, description: c.metaDescription } : null;
  }
  if (section === "resources" && b) {
    const r = getResourceBySlug(b);
    return r && r.status === "live" && r.category === a ? { href, label: r.title, description: r.metaDescription } : null;
  }
  return null;
}

export function resolveInternalLinks(hrefs: string[] = []): RelatedPageLink[] {
  return hrefs.map(resolveInternalLink).filter((l): l is RelatedPageLink => l !== null);
}

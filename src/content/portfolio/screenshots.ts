import type { Screenshot, ScreenshotAspect } from "./types";

/** Public folder for a project's media: public/portfolio/projects/<slug>/ */
export function projectAssetDir(slug: string) {
  return `/portfolio/projects/${slug}`;
}

export function screenshotSrc(slug: string, file: string) {
  return `${projectAssetDir(slug)}/${file}`;
}

/** Redactions that apply to every private company system. */
export const CONFIDENTIAL_REDACTIONS = [
  "Company, customer, supplier and employee names (use sanitized demo data)",
  "Prices, quantities, invoice values and any real financial figures",
  "Email addresses, phone numbers, GST/tax IDs and street addresses",
  "Internal URLs, hostnames, environment banners and browser bookmarks",
];

type ShotInput = Omit<Screenshot, "aspect" | "role" | "essential" | "capture" | "alt"> & {
  alt?: string;
  aspect?: ScreenshotAspect;
  role?: Screenshot["role"];
  essential?: boolean;
  page: string;
  mustShow: string[];
  viewport?: string;
  redact?: string[];
};

/**
 * Builds a screenshot record with sensible defaults (16:10 desktop capture,
 * optional, gallery role). Keeps project files short and consistent.
 */
export function shot(input: ShotInput, confidential: boolean): Screenshot {
  const { page, mustShow, viewport, redact, alt, aspect, role, essential, ...rest } = input;
  return {
    ...rest,
    alt: alt ?? `${rest.title} — ${rest.description}`,
    aspect: aspect ?? "16:10",
    role: role ?? "gallery",
    essential: essential ?? false,
    capture: {
      page,
      mustShow,
      viewport: viewport ?? (aspect === "9:16" ? "390 × 844 (mobile)" : "1440 × 900 (desktop)"),
      redact: [...(confidential ? CONFIDENTIAL_REDACTIONS : []), ...(redact ?? [])],
    },
  };
}

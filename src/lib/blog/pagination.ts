import type { Metadata } from "next";

/** Posts per archive page. Shared by PostGrid and archive metadata. */
export const PAGE_SIZE = 9;

export function totalPagesFor(count: number): number {
  return Math.max(1, Math.ceil(count / PAGE_SIZE));
}

/**
 * Parses the `?page=` value for an archive. `?page=1` is page 1 (its canonical
 * is the bare archive URL). Returns `null` when the value is not a real page of
 * this archive (non-numeric, zero, or beyond the last page). Callers must
 * `notFound()` on null so out-of-range pagination URLs return 404 instead of
 * silently repeating the last page.
 */
export function resolveArchivePage(raw: string | undefined, count: number): number | null {
  if (raw === undefined) return 1;
  if (!/^\d+$/.test(raw)) return null;
  const page = Number(raw);
  if (page < 1 || page > totalPagesFor(count)) return null;
  return page;
}

/**
 * Pagination-aware metadata: page 2+ is its own canonical URL (Google treats
 * each page of a paginated series as a distinct page, and canonicalising page 2
 * to page 1 hides the posts that only appear on page 2). Titles get a page
 * suffix so the series has no duplicate titles.
 */
export function paginatedMetadata(
  base: { title: string; description: string; path: string },
  page: number | null,
): Pick<Metadata, "title" | "description" | "alternates"> {
  const p = page ?? 1;
  const suffix = p > 1 ? ` — Page ${p}` : "";
  return {
    title: `${base.title}${suffix}`,
    description: p > 1 ? `${base.description} Page ${p}.` : base.description,
    alternates: { canonical: p > 1 ? `${base.path}?page=${p}` : base.path },
  };
}

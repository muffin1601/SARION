"use client";

import Link from "next/link";

import { recordScorecardEntry } from "@/lib/scorecard-entry";

/**
 * Reusable, tracked entry link to the free Scorecard. Records the `placement`
 * on click (see recordScorecardEntry) so completions can be attributed to the
 * surface that drove them. The link itself is always the clean `/scorecard`
 * URL: a `?ref=` query string on internal links created duplicate URLs that
 * Google reported as "Alternative page with proper canonical tag".
 */
export function ScorecardLink({
  placement,
  className,
  children,
}: {
  placement: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href="/scorecard"
      className={className}
      onClick={() => recordScorecardEntry(placement)}
    >
      {children}
    </Link>
  );
}

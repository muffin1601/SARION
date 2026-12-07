import { trackEvent } from "@/lib/analytics";
import { ANALYTICS_EVENTS } from "@/lib/analytics-events";

export const SCORECARD_ENTRY_KEY = "sarion_scorecard_entry";

/**
 * Attributes a Scorecard visit to the marketing surface that drove it without
 * putting a tracking parameter in the link URL. The click event carries the
 * placement to analytics; sessionStorage keeps it available to the funnel.
 */
export function recordScorecardEntry(placement: string) {
  trackEvent(ANALYTICS_EVENTS.ScorecardEntryClicked, { placement });
  try {
    window.sessionStorage.setItem(SCORECARD_ENTRY_KEY, placement);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); analytics still has the click.
  }
}

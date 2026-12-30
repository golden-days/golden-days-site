/**
 * Lead counting for the Google Ads trial.
 *
 * Sends only an event name (never a name, phone number or message) to Google Ads,
 * using the Golden Days Ads account tag (AW-18635128452; not a secret). Health ad rules: no remarketing,
 * no enhanced conversions, no personal data.
 */
export const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18635128452";
const formLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL || "94boCJ3W5tgdEIT99bVF"; // "Website form lead" conversion
const callLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL;

type Gtag = (...args: unknown[]) => void;

export function trackLead(kind: "form" | "call") {
  if (typeof window === "undefined" || !adsId) return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gtag) return;
  const label = kind === "form" ? formLabel : callLabel;
  if (label) gtag("event", "conversion", { send_to: `${adsId}/${label}` });
  gtag("event", kind === "form" ? "form_lead" : "phone_click");
}

const sourceKey = "gd-came-from";

/** Remembers, for this visit, whether the visitor arrived from a Google ad. */
export function rememberSource() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid") || params.get("utm_source") === "google_ads") {
    sessionStorage.setItem(sourceKey, "Google Ads");
  }
}

/** "Google Ads" if this visit started from an ad, otherwise "Website". */
export function cameFrom(): string {
  if (typeof window === "undefined") return "Website";
  return sessionStorage.getItem(sourceKey) ?? "Website";
}

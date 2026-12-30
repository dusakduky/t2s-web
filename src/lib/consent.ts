// Paste the Google Analytics 4 measurement ID here (for example "G-ABC123XYZ9").
// While it is empty, the cookie banner works but no analytics script is loaded.
export const gaMeasurementId: string = "";

const storageKey = "t2s_consent";
const openEvent = "t2s:cookie-settings";
// Including the ID asks visitors again once analytics is switched on or changed.
const consentVersion = `1:${gaMeasurementId}`;
const maxAge = 365 * 24 * 60 * 60 * 1000;

export type Consent = { analytics: boolean };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null") as
      | { analytics?: unknown; version?: unknown; savedAt?: unknown }
      | null;
    if (!saved || saved.version !== consentVersion || typeof saved.analytics !== "boolean") return null;
    if (typeof saved.savedAt !== "number" || Date.now() - saved.savedAt > maxAge) return null;
    return { analytics: saved.analytics };
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...consent, version: consentVersion, savedAt: Date.now() }));
  } catch {
    /* ignore quota / private mode */
  }
  applyConsent(consent);
}

export function applyConsent(consent: Consent | null) {
  if (!gaMeasurementId) return;
  const flags = window as unknown as Record<string, unknown>;
  flags[`ga-disable-${gaMeasurementId}`] = !consent?.analytics;

  if (!consent?.analytics) {
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
    clearAnalyticsCookies();
    return;
  }

  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself.
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", gaMeasurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
  document.head.appendChild(script);
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", ...parts.slice(0, -1).map((_, index) => `; domain=.${parts.slice(index).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid") continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(openEvent));
}

export function onOpenCookieSettings(handler: () => void) {
  window.addEventListener(openEvent, handler);
  return () => window.removeEventListener(openEvent, handler);
}

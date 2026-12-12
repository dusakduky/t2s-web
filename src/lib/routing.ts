export function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

export function isInternalHref(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

export type AppLocation = {
  path: string;
  search: string;
  hash: string;
};

export function readLocation(): AppLocation {
  return {
    path: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

const cities = ["bcn", "mad", "other"] as const;
export type CityCode = (typeof cities)[number];

export function isCityCode(value: string | null): value is CityCode {
  return value === "bcn" || value === "mad" || value === "other";
}

export function withCity(href: string, city?: string | null) {
  if (!city || !isCityCode(city) || !href.startsWith("/")) return href;
  const url = new URL(href, "https://t2spremium.eu");
  url.searchParams.set("city", city);
  return url.pathname + url.search + url.hash;
}

export function readStoredCity() {
  try {
    const value = sessionStorage.getItem("t2s_city");
    return isCityCode(value) ? value : "";
  } catch {
    return "";
  }
}

export function storeCity(value: string) {
  try {
    if (isCityCode(value)) sessionStorage.setItem("t2s_city", value);
  } catch {
    /* ignore quota / private mode */
  }
}

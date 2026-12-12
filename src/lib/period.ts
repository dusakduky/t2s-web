export type Phase = 0 | 1 | 2;

/** Europe/Madrid calendar date as YYYY-MM-DD, matching the copy selector. */
export function madridDate(date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function madridPhase(date = new Date()): Phase {
  const today = madridDate(date);
  if (today < "2027-01-01") return 0;
  if (today < "2027-07-01") return 1;
  return 2;
}

export function madridYear(date = new Date()): string {
  return new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Madrid",
    year: "numeric",
  }).format(date);
}

/** Empty later-period copy falls back the same way as the source file. */
export function pickPhase<T>(phase: Phase, variants: readonly [T, T | "", T | ""]): T {
  const current = variants[phase];
  if (current) return current as T;
  if (phase > 0 && variants[1]) return variants[1] as T;
  return variants[0];
}

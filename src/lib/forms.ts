export const messages = {
  privacy: "Please confirm you have read the Privacy Policy.",
  students: "Enter a positive whole number.",
  date: "Enter a valid date.",
  required: "Please complete this field.",
  email: "Enter a valid email address.",
  phone: "Include the country code, starting with +.",
  max: (n: number) => `Please use ${n.toLocaleString("en-GB")} characters or fewer.`,
  guardianCity:
    "Academic guardianship is available in Barcelona and Madrid only. Tell us about your situation so we can clarify the options.",
  remoteCity: "Remote planning covers other Spanish cities. Please choose a different service or destination.",
  localPackage: "For this city, please select Remote City Set-Up or Help me choose.",
  remoteInfo: "We’ll confirm what we can offer remotely.",
} as const;

export type FieldState = {
  value: string;
  error: string;
  required?: boolean;
  maxLength?: number;
  type?: string;
};

export function fieldError(
  name: string,
  value: string,
  options: { required?: boolean; maxLength?: number; type?: string; checked?: boolean } = {},
) {
  const trimmed = value.trim();
  if (name === "privacy") return options.checked ? "" : messages.privacy;
  if (name === "students" && trimmed && (!/^\d+$/.test(trimmed) || Number(trimmed) < 1)) return messages.students;
  if ((name === "arrival" || name === "intake") && options.type === "invalid") return messages.date;
  if (options.required && !trimmed) return messages.required;
  if (name === "email" && trimmed) {
    if (trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return messages.email;
  }
  if (name === "phone" && trimmed && !/^\+\d{7,15}$/.test(trimmed.replace(/[\s()-]/g, ""))) return messages.phone;
  if (options.maxLength && options.maxLength > 0 && trimmed.length > options.maxLength) {
    return messages.max(options.maxLength);
  }
  return "";
}

export function compactPhone(value: string) {
  return value.replace(/[\s()-]/g, "");
}

export const formEndpoints = {
  quote: "https://formspree.io/f/mnpvrqdz",
  partnership: "https://formspree.io/f/mdezjogw",
} as const;

export type SubmitResult = "sent" | "invalid-email" | "failed";

export function optionLabel(options: readonly { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function emailSubject(...parts: string[]) {
  return ["T2S Premium", ...parts].map((part) => part.replace(/\s+/g, " ").trim()).filter(Boolean).join(" • ");
}

// Formspree uses the "email" key for Reply-To, "_subject" for the subject line and "_gotcha" as a honeypot.
export async function sendEnquiry(
  endpoint: string,
  subject: string,
  fields: [label: string, value: string][],
  trap: string,
): Promise<SubmitResult> {
  const body: Record<string, string> = { _subject: subject };
  for (const [label, value] of fields) {
    const trimmed = value.trim();
    if (trimmed) body[label] = trimmed;
  }
  if (trap) body._gotcha = trap;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      errors?: { field?: string }[];
    } | null;
    if (response.ok && data && data.ok !== false && !data.errors?.length) return "sent";
    if (data?.errors?.some((error) => error.field === "email")) return "invalid-email";
    return "failed";
  } catch {
    return "failed";
  } finally {
    window.clearTimeout(timer);
  }
}

export function readOrg() {
  try {
    return sessionStorage.getItem("t2s_org") || "";
  } catch {
    return "";
  }
}

export function storeOrg(value: string) {
  try {
    if (value) sessionStorage.setItem("t2s_org", value);
    else sessionStorage.removeItem("t2s_org");
  } catch {
    /* ignore quota / private mode */
  }
}

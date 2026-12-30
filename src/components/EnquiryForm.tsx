import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { formNotice, partnershipCopy, privacyPage, quoteCopy, quoteCities, quoteRoles, quoteServices } from "../content/pages";
import {
  compactPhone,
  emailSubject,
  fieldError,
  formEndpoints,
  messages,
  optionLabel,
  readOrg,
  sendEnquiry,
  storeOrg,
} from "../lib/forms";
import { madridPhase } from "../lib/period";
import { isCityCode, readStoredCity, storeCity } from "../lib/routing";
import { area, btnGhost, btnNavy, control, field, fieldError as errorClass, fieldLabel, formGrid, formWide } from "../lib/ui";

type QuoteValues = {
  name: string;
  email: string;
  phone: string;
  role: string;
  city: string;
  other_city: string;
  arrival: string;
  service: string;
  message: string;
  privacy: boolean;
};

function QuoteForm({ search }: { search: string }) {
  const phase = madridPhase();
  const services = useMemo(() => quoteServices(phase), [phase]);
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const [values, setValues] = useState<QuoteValues>(() => {
    let code = params.get("service") || "";
    if (code === "family-first-semester" && phase !== 0) code = "family";
    if (code && !services.some((option) => option.value === code)) code = "";
    const remote = code === "remote" || code === "remote-city-set-up";
    const cityParam = params.get("city");
    const city = isCityCode(cityParam) ? cityParam : readStoredCity() || (remote ? "other" : "");
    return {
      name: "",
      email: "",
      phone: "",
      role: "",
      city,
      other_city: "",
      arrival: "",
      service: code,
      message: "",
      privacy: false,
    };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [info, setInfo] = useState("");
  const [conflict, setConflict] = useState("");
  const submission = useSubmission(formEndpoints.quote, () => setErrors((current) => ({ ...current, email: messages.email })));

  const outside = values.city === "other";
  const showCoverage = values.service === "guardian" && outside;
  const showTransfer = values.role === "Institution" || values.role === "Agency";

  useEffect(() => {
    if (params.has("city") && isCityCode(values.city)) storeCity(values.city);
  }, [params, values.city]);

  const syncConflict = (next: QuoteValues) => {
    const isOutside = next.city === "other";
    const isRemote = next.service === "remote" || next.service === "remote-city-set-up";
    let nextConflict = "";
    let nextInfo = "";
    if (next.service === "guardian" && isOutside) nextConflict = messages.guardianCity;
    else if (next.city && !isOutside && isRemote) nextConflict = messages.remoteCity;
    else if (isOutside && ["welcome-arrival", "settle-admin", "premium-relocation", "family-first-semester"].includes(next.service)) {
      nextConflict = messages.localPackage;
    } else if (isOutside && next.service && next.service !== "general" && !isRemote) {
      nextInfo = messages.remoteInfo;
    }
    setConflict(nextConflict);
    setInfo(nextInfo);
    setErrors((current) => ({ ...current, service: nextConflict }));
    return nextConflict;
  };

  const update = (name: keyof QuoteValues, value: string | boolean) => {
    setValues((current) => {
      const next = { ...current, [name]: value };
      if (name === "city" && typeof value === "string") storeCity(value);
      if (name === "service" && !current.city && (value === "remote" || value === "remote-city-set-up")) {
        next.city = "other";
      }
      if (name === "service" || name === "city") syncConflict(next);
      return next;
    });
  };

  const check = (name: keyof QuoteValues, next = values) => {
    if (name === "service") {
      const message = syncConflict(next) || (next.service ? "" : messages.required);
      setErrors((current) => ({ ...current, service: message }));
      return message;
    }
    if (name === "other_city" && next.city !== "other") {
      setErrors((current) => ({ ...current, other_city: "" }));
      return "";
    }
    const raw = name === "privacy" ? "" : String(next[name]);
    const message = fieldError(name, raw, {
      required:
        name === "name" ||
        name === "email" ||
        name === "phone" ||
        name === "role" ||
        name === "city" ||
        (name === "other_city" && next.city === "other") ||
        name === "privacy",
      maxLength: name === "name" || name === "other_city" ? 100 : name === "email" ? 254 : name === "message" ? 1500 : undefined,
      checked: name === "privacy" ? next.privacy : undefined,
      type: name === "arrival" && next.arrival && Number.isNaN(Date.parse(next.arrival)) ? "invalid" : undefined,
    });
    setErrors((current) => ({ ...current, [name]: message }));
    return message;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const names: (keyof QuoteValues)[] = ["name", "email", "phone", "role", "city", "other_city", "arrival", "service", "message", "privacy"];
    const invalid = names.filter((name) => check(name));
    if (invalid.length) {
      document.getElementById(`quote-${invalid[0]}`)?.focus();
      return;
    }
    const city = outside ? values.other_city : optionLabel(quoteCities, values.city);
    const service = optionLabel(services, values.service);
    void submission.send(event.currentTarget, emailSubject("Quote", city, service), [
      ["Full name", values.name],
      ["email", values.email],
      ["Phone / WhatsApp", compactPhone(values.phone)],
      ["I am a", values.role],
      ["Destination", outside ? `${city.trim()} (other city in Spain)` : city],
      ["Expected arrival date", values.arrival],
      ["Service", service],
      ["message", values.message],
    ]);
  };

  if (submission.status === "sent") return <FormSuccess message={quoteCopy.success} />;

  return (
    <form className={formGrid} method="post" action={formEndpoints.quote} data-t2s-form="quote" noValidate onSubmit={onSubmit}>
      <input type="hidden" name="form_type" value="quote" />
      <p className={`${formWide} m-0 text-sm`}>{quoteCopy.required}</p>
      <Field id="quote-name" label="Full name *" error={errors.name}>
        <input
          className={control}
          type="text"
          id="quote-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Enter your full name"
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby="quote-name-error"
          onBlur={() => check("name")}
          onChange={(event) => update("name", event.target.value)}
        />
      </Field>
      <Field id="quote-email" label="Email address *" error={errors.email}>
        <input
          className={control}
          type="email"
          id="quote-email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Enter your email address"
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby="quote-email-error"
          onBlur={() => check("email")}
          onChange={(event) => update("email", event.target.value)}
        />
      </Field>
      <Field id="quote-phone" label="Phone / WhatsApp number *" error={errors.phone}>
        <input
          className={control}
          type="tel"
          id="quote-phone"
          name="phone"
          required
          autoComplete="tel"
          placeholder="Include your international country code"
          value={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby="quote-phone-error"
          onBlur={() => check("phone")}
          onChange={(event) => update("phone", event.target.value)}
        />
      </Field>
      <div className={field} data-field="role">
        <label className={fieldLabel} htmlFor="quote-role">
          I am a *
        </label>
        <select
          className={control}
          id="quote-role"
          name="role"
          required
          value={values.role}
          aria-invalid={errors.role ? true : undefined}
          aria-describedby="quote-role-error"
          onBlur={() => check("role")}
          onChange={(event) => update("role", event.target.value)}
        >
          {quoteRoles.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <small className={errorClass} id="quote-role-error" aria-live="polite">
          {errors.role}
        </small>
        <div className={showTransfer ? "grid gap-3 rounded-[16px] bg-sand p-4" : "hidden"} data-transfer hidden={!showTransfer}>
          <p className="m-0 text-sm">{quoteCopy.transfer}</p>
          <a
            className={`${btnGhost} w-fit`}
            href={quoteCopy.transferCta.href}
            onClick={() => storeOrg(values.role === "Agency" ? "Education agency" : "")}
          >
            {quoteCopy.transferCta.label}
          </a>
        </div>
      </div>
      <Field id="quote-city" label="Destination *" error={errors.city}>
        <select
          className={control}
          id="quote-city"
          name="city"
          required
          value={values.city}
          aria-invalid={errors.city ? true : undefined}
          aria-describedby="quote-city-error"
          onBlur={() => check("city")}
          onChange={(event) => update("city", event.target.value)}
        >
          {quoteCities.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
      <div className={outside ? `${field} ${formWide}` : "hidden"} data-field="other_city" hidden={!outside}>
        <label className={fieldLabel} htmlFor="quote-other_city">
          Which city? *
        </label>
        <input
          className={control}
          type="text"
          id="quote-other_city"
          name="other_city"
          maxLength={100}
          placeholder="Enter the city"
          value={values.other_city}
          required={outside}
          disabled={!outside}
          aria-invalid={errors.other_city ? true : undefined}
          aria-describedby="quote-other_city-error"
          onBlur={() => check("other_city")}
          onChange={(event) => update("other_city", event.target.value)}
        />
        <small className={errorClass} id="quote-other_city-error" aria-live="polite">
          {errors.other_city}
        </small>
      </div>
      <Field id="quote-arrival" label="Expected arrival date" error={errors.arrival}>
        <input
          className={control}
          type="date"
          id="quote-arrival"
          name="arrival"
          value={values.arrival}
          aria-invalid={errors.arrival ? true : undefined}
          aria-describedby="quote-arrival-error"
          onBlur={() => check("arrival")}
          onChange={(event) => update("arrival", event.target.value)}
        />
      </Field>
      <div className={`${field} ${formWide}`} data-field="service">
        <label className={fieldLabel} htmlFor="quote-service">
          What can we help you with? *
        </label>
        <select
          className={control}
          id="quote-service"
          name="service"
          required
          value={values.service}
          aria-invalid={errors.service || conflict ? true : undefined}
          aria-describedby="quote-service-error quote-service-info"
          onBlur={() => check("service")}
          onChange={(event) => update("service", event.target.value)}
        >
          {services.map((option) => (
            <option key={option.value || "empty"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <small className={errorClass} id="quote-service-error" aria-live="polite">
          {errors.service}
        </small>
        <small id="quote-service-info" aria-live="polite">
          {info}
        </small>
        <button
          type="button"
          className={showCoverage ? `${btnGhost} w-fit` : "hidden"}
          data-coverage
          hidden={!showCoverage}
          onClick={() => {
            update("service", "general");
            const service = document.getElementById("quote-service") as HTMLSelectElement | null;
            service?.focus();
          }}
        >
          {quoteCopy.coverage}
        </button>
      </div>
      <div className={`${field} ${formWide}`} data-field="message">
        <label className={fieldLabel} htmlFor="quote-message">
          Additional information
        </label>
        <textarea
          className={area}
          id="quote-message"
          name="message"
          maxLength={1500}
          placeholder="Tell us more about your plans."
          rows={5}
          value={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby="quote-message-error quote-message-help"
          onBlur={() => check("message")}
          onChange={(event) => update("message", event.target.value)}
        />
        <small id="quote-message-help">{quoteCopy.messageHelp}</small>
        <small className={errorClass} id="quote-message-error" aria-live="polite">
          {errors.message}
        </small>
      </div>
      <PrivacyNotice purpose={formNotice.quote} />
      <div className={formWide}>
        <PrivacyField
          id="quote-privacy"
          checked={values.privacy}
          error={errors.privacy}
          onBlur={() => check("privacy")}
          onChange={(checked) => {
            update("privacy", checked);
            if (checked) setErrors((current) => ({ ...current, privacy: "" }));
          }}
        />
      </div>
      <FormSubmit status={submission.status} label={quoteCopy.submit} failure={quoteCopy.failure} />
    </form>
  );
}

type PartnerValues = {
  organisation: string;
  org_type: string;
  name: string;
  email: string;
  phone: string;
  campus: string;
  intake: string;
  students: string;
  model: string;
  message: string;
  privacy: boolean;
};

function PartnershipForm() {
  const [values, setValues] = useState<PartnerValues>(() => ({
    organisation: "",
    org_type: readOrg() === "Education agency" ? "Education agency" : "",
    name: "",
    email: "",
    phone: "",
    campus: "",
    intake: "",
    students: "",
    model: "",
    message: "",
    privacy: false,
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submission = useSubmission(formEndpoints.partnership, () =>
    setErrors((current) => ({ ...current, email: messages.email })),
  );

  useEffect(() => {
    storeOrg("");
  }, []);

  const update = (name: keyof PartnerValues, value: string | boolean) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const check = (name: keyof PartnerValues) => {
    const raw = name === "privacy" ? "" : String(values[name]);
    const message = fieldError(name, raw, {
      required: name === "organisation" || name === "org_type" || name === "name" || name === "email" || name === "campus" || name === "model" || name === "privacy",
      maxLength:
        name === "organisation" || name === "campus"
          ? 160
          : name === "name"
            ? 100
            : name === "email"
              ? 254
              : name === "message"
                ? 1500
                : undefined,
      checked: name === "privacy" ? values.privacy : undefined,
      type: name === "intake" && values.intake && !/^\d{4}-\d{2}$/.test(values.intake) ? "invalid" : undefined,
    });
    setErrors((current) => ({ ...current, [name]: message }));
    return message;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const invalid = (Object.keys(values) as (keyof PartnerValues)[]).filter((name) => check(name));
    if (invalid.length) {
      document.getElementById(`partnership-${invalid[0]}`)?.focus();
      return;
    }
    void submission.send(event.currentTarget, emailSubject("Partnership", values.organisation), [
      ["Organisation", values.organisation],
      ["Organisation type", values.org_type],
      ["Contact name", values.name],
      ["email", values.email],
      ["Phone number", compactPhone(values.phone)],
      ["Campus or destination", values.campus],
      ["Expected intake", values.intake],
      ["Estimated student numbers", values.students],
      ["Partnership model", values.model],
      ["message", values.message],
    ]);
  };

  if (submission.status === "sent") return <FormSuccess message={partnershipCopy.success} />;

  return (
    <form
      className={formGrid}
      method="post"
      action={formEndpoints.partnership}
      data-t2s-form="partnership"
      noValidate
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form_type" value="partnership" />
      <p className={`${formWide} m-0 text-sm`}>{partnershipCopy.required}</p>
      <Field id="partnership-organisation" label="Organisation *" error={errors.organisation}>
        <input
          className={control}
          type="text"
          id="partnership-organisation"
          name="organisation"
          required
          maxLength={160}
          autoComplete="organization"
          placeholder="Enter your organisation’s name"
          value={values.organisation}
          aria-invalid={errors.organisation ? true : undefined}
          aria-describedby="partnership-organisation-error"
          onBlur={() => check("organisation")}
          onChange={(event) => update("organisation", event.target.value)}
        />
      </Field>
      <Field id="partnership-org_type" label="Organisation type *" error={errors.org_type}>
        <select
          className={control}
          id="partnership-org_type"
          name="org_type"
          required
          value={values.org_type}
          aria-invalid={errors.org_type ? true : undefined}
          aria-describedby="partnership-org_type-error"
          onBlur={() => check("org_type")}
          onChange={(event) => update("org_type", event.target.value)}
        >
          {partnershipCopy.orgTypes.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
      <Field id="partnership-name" label="Contact name *" error={errors.name}>
        <input
          className={control}
          type="text"
          id="partnership-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Enter your full name"
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby="partnership-name-error"
          onBlur={() => check("name")}
          onChange={(event) => update("name", event.target.value)}
        />
      </Field>
      <Field id="partnership-email" label="Work email *" error={errors.email}>
        <input
          className={control}
          type="email"
          id="partnership-email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Enter your work email"
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby="partnership-email-error"
          onBlur={() => check("email")}
          onChange={(event) => update("email", event.target.value)}
        />
      </Field>
      <Field id="partnership-phone" label="Phone number" error={errors.phone}>
        <input
          className={control}
          type="tel"
          id="partnership-phone"
          name="phone"
          autoComplete="tel"
          placeholder="Include your country code"
          value={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby="partnership-phone-error"
          onBlur={() => check("phone")}
          onChange={(event) => update("phone", event.target.value)}
        />
      </Field>
      <Field id="partnership-campus" label="Campus or destination *" error={errors.campus}>
        <input
          className={control}
          type="text"
          id="partnership-campus"
          name="campus"
          required
          maxLength={160}
          placeholder="Enter the city or campus"
          value={values.campus}
          aria-invalid={errors.campus ? true : undefined}
          aria-describedby="partnership-campus-error"
          onBlur={() => check("campus")}
          onChange={(event) => update("campus", event.target.value)}
        />
      </Field>
      <Field id="partnership-intake" label="Expected intake" error={errors.intake}>
        <input
          className={control}
          type="month"
          id="partnership-intake"
          name="intake"
          value={values.intake}
          aria-invalid={errors.intake ? true : undefined}
          aria-describedby="partnership-intake-error"
          onBlur={() => check("intake")}
          onChange={(event) => update("intake", event.target.value)}
        />
      </Field>
      <Field id="partnership-students" label="Estimated student numbers" error={errors.students}>
        <input
          className={control}
          type="number"
          id="partnership-students"
          name="students"
          min={1}
          step={1}
          placeholder="Enter an estimate"
          value={values.students}
          aria-invalid={errors.students ? true : undefined}
          aria-describedby="partnership-students-error"
          onBlur={() => check("students")}
          onChange={(event) => update("students", event.target.value)}
        />
      </Field>
      <Field id="partnership-model" label="Partnership model *" error={errors.model} className={formWide}>
        <select
          className={control}
          id="partnership-model"
          name="model"
          required
          value={values.model}
          aria-invalid={errors.model ? true : undefined}
          aria-describedby="partnership-model-error"
          onBlur={() => check("model")}
          onChange={(event) => update("model", event.target.value)}
        >
          {partnershipCopy.models.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
      <div className={`${field} ${formWide}`} data-field="message">
        <label className={fieldLabel} htmlFor="partnership-message">
          What would you like to discuss?
        </label>
        <textarea
          className={area}
          id="partnership-message"
          name="message"
          maxLength={1500}
          placeholder="Tell us about your intake and priorities."
          rows={5}
          value={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby="partnership-message-error partnership-message-help"
          onBlur={() => check("message")}
          onChange={(event) => update("message", event.target.value)}
        />
        <small id="partnership-message-help">{partnershipCopy.messageHelp}</small>
        <small className={errorClass} id="partnership-message-error" aria-live="polite">
          {errors.message}
        </small>
      </div>
      <PrivacyNotice purpose={formNotice.partnership} />
      <div className={formWide}>
        <PrivacyField
          id="partnership-privacy"
          checked={values.privacy}
          error={errors.privacy}
          onBlur={() => check("privacy")}
          onChange={(checked) => {
            update("privacy", checked);
            if (checked) setErrors((current) => ({ ...current, privacy: "" }));
          }}
        />
      </div>
      <FormSubmit status={submission.status} label={partnershipCopy.submit} failure={partnershipCopy.failure} />
    </form>
  );
}

type SubmitStatus = "idle" | "sending" | "sent" | "failed";

function useSubmission(endpoint: string, onInvalidEmail: () => void) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const busy = useRef(false);

  const send = async (form: HTMLFormElement, subject: string, fields: [string, string][]) => {
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    const trap = String(new FormData(form).get("_gotcha") ?? "");
    const result = await sendEnquiry(endpoint, subject, [...fields, ["Privacy Policy", `Read (version ${privacyPage.updated})`]], trap);
    if (result === "sent") {
      setStatus("sent");
      return;
    }
    busy.current = false;
    if (result === "invalid-email") {
      onInvalidEmail();
      setStatus("idle");
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    setStatus("failed");
  };

  return { status, send };
}

function FormSubmit({ status, label, failure }: { status: SubmitStatus; label: string; failure: string }) {
  const sending = status === "sending";
  return (
    <div className={`${formWide} grid gap-4`}>
      <input className="hidden" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div role="alert" data-form-status className="empty:hidden">
        {status === "failed" ? (
          <p className="m-0 rounded-[16px] border border-error/30 bg-error/5 p-4 text-sm leading-relaxed text-error">{failure}</p>
        ) : null}
      </div>
      <button
        className={`${btnNavy} w-full min-h-14 cursor-pointer hover:no-underline disabled:cursor-wait disabled:opacity-60`}
        type="submit"
        disabled={sending}
        aria-busy={sending}
      >
        {sending ? quoteCopy.sending : status === "failed" ? "Try Again" : label}
      </button>
    </div>
  );
}

function FormSuccess({ message }: { message: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} role="status" className="mx-auto flex max-w-xl flex-col items-center gap-8 py-8 text-center outline-none" data-form-status data-no-reveal>
      <p className="m-0 text-lg leading-relaxed">{message}</p>
      <a className={btnNavy} href="/">
        Back to Home
      </a>
    </div>
  );
}

function PrivacyNotice({ purpose }: { purpose: string }) {
  return (
    <p className={`${formWide} m-0 text-[13px] leading-relaxed text-ink/70`} data-privacy-notice>
      {purpose} {formNotice.shared}{" "}
      <a className="underline underline-offset-[0.16em]" href="/privacy-policy/" target="_blank" rel="noopener">
        Privacy Policy
      </a>
      .
    </p>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${field} ${className}`} data-field={id.replace(/^(quote|partnership)-/, "")}>
      <label className={fieldLabel} htmlFor={id}>
        {label}
      </label>
      {children}
      <small className={errorClass} id={`${id}-error`} aria-live="polite">
        {error}
      </small>
    </div>
  );
}

function PrivacyField({
  id,
  checked,
  error,
  onBlur,
  onChange,
}: {
  id: string;
  checked: boolean;
  error?: string;
  onBlur: () => void;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className={field} data-field="privacy">
      <label className="flex items-start gap-3 text-sm leading-relaxed" htmlFor={id}>
        <input
          className="mt-1 size-4 shrink-0"
          type="checkbox"
          id={id}
          name="privacy"
          value="1"
          required
          checked={checked}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-error`}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>
          I have read the{" "}
          <a className="underline underline-offset-[0.16em]" href="/privacy-policy/" target="_blank" rel="noopener">
            Privacy Policy
          </a>{" "}
          and understand how my personal information will be processed. *
        </span>
      </label>
      <small className={errorClass} id={`${id}-error`} aria-live="polite">
        {error}
      </small>
    </div>
  );
}

export function QuoteFormBlock({ search }: { search: string }) {
  return <QuoteForm search={search} />;
}

export function PartnershipFormBlock() {
  return <PartnershipForm />;
}

import { useEffect, useRef, useState } from "react";
import { cookieCopy } from "../content/pages";
import { applyConsent, onOpenCookieSettings, readConsent, saveConsent } from "../lib/consent";
import { btnNavy } from "../lib/ui";

const choice = `${btnNavy} flex-1 cursor-pointer hover:no-underline`;
const quiet =
  "min-h-11 cursor-pointer border-0 bg-transparent px-2 text-sm font-semibold text-ink underline underline-offset-[0.18em]";

export function CookieBanner() {
  const [view, setView] = useState<"closed" | "intro" | "settings">(() => (readConsent() ? "closed" : "intro"));
  const [analytics, setAnalytics] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    applyConsent(readConsent());
    return onOpenCookieSettings(() => {
      opener.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
      setAnalytics(readConsent()?.analytics ?? false);
      setView("settings");
    });
  }, []);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    panel.current?.focus({ preventScroll: true });
  }, [view]);

  const close = () => {
    setView("closed");
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  };

  const decide = (allowed: boolean) => {
    saveConsent({ analytics: allowed });
    close();
  };

  const dismiss = () => {
    if (readConsent()) close();
    else {
      moveFocus.current = true;
      setView("intro");
    }
  };

  if (view === "closed") return null;

  return (
    <section
      ref={panel}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "Escape" && view === "settings") dismiss();
      }}
      className="cookie-banner fixed bottom-6 right-6 z-[880] max-h-[calc(100dvh-10rem)] w-[420px] overflow-y-auto rounded-[20px] border border-ink/10 bg-white p-6 shadow-[0_18px_50px_rgba(31,42,68,0.22)] outline-none max-md:inset-x-3 max-md:w-auto max-md:p-5"
    >
      <h2 id="cookie-title" className="m-0 font-serif text-2xl leading-tight font-normal">
        {view === "settings" ? cookieCopy.settingsTitle : cookieCopy.title}
      </h2>

      {view === "intro" ? (
        <>
          <p className="mt-3 mb-0 text-sm leading-relaxed">
            {cookieCopy.text}{" "}
            <a className="text-ink underline underline-offset-[0.16em]" href="/privacy-policy/#cookies">
              {cookieCopy.more}
            </a>
          </p>
          <div className="mt-5 flex gap-3">
            <button type="button" className={choice} onClick={() => decide(true)}>
              {cookieCopy.accept}
            </button>
            <button type="button" className={choice} onClick={() => decide(false)}>
              {cookieCopy.reject}
            </button>
          </div>
          <div className="mt-2 -mb-2 text-center">
            <button
              type="button"
              className={quiet}
              onClick={() => {
                moveFocus.current = true;
                setAnalytics(false);
                setView("settings");
              }}
            >
              {cookieCopy.settings}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="mt-4 grid gap-4">
            <Category title={cookieCopy.necessary.title} text={cookieCopy.necessary.text} checked disabled />
            <Category
              title={cookieCopy.analytics.title}
              text={cookieCopy.analytics.text}
              checked={analytics}
              onChange={setAnalytics}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className={choice} onClick={() => decide(true)}>
              {cookieCopy.accept}
            </button>
            <button type="button" className={choice} onClick={() => decide(false)}>
              {cookieCopy.reject}
            </button>
            <button type="button" className={`${choice} basis-full`} onClick={() => decide(analytics)}>
              {cookieCopy.save}
            </button>
          </div>
          <div className="mt-2 -mb-2 flex items-center justify-center gap-4">
            <a className="text-sm font-semibold text-ink underline underline-offset-[0.18em]" href="/privacy-policy/#cookies">
              {cookieCopy.more}
            </a>
            <button type="button" className={quiet} onClick={dismiss}>
              {cookieCopy.close}
            </button>
          </div>
        </>
      )}
    </section>
  );
}

function Category({
  title,
  text,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const id = `cookie-${title.toLowerCase()}`;
  return (
    <div className="border-t border-ink/10 pt-4">
      <label className={`flex items-center justify-between gap-4 ${disabled ? "" : "cursor-pointer"}`} htmlFor={id}>
        <span className="text-sm font-bold">{title}</span>
        <span className="flex items-center gap-2">
          {disabled ? <span className="text-xs text-ink/70">{cookieCopy.alwaysOn}</span> : null}
          <span className="relative inline-flex">
            <input
              id={id}
              type="checkbox"
              role="switch"
              className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-default"
              checked={checked}
              disabled={disabled}
              aria-describedby={`${id}-text`}
              onChange={(event) => onChange?.(event.target.checked)}
            />
            <span
              aria-hidden="true"
              className="h-6 w-11 rounded-full bg-ink/35 transition-colors peer-checked:bg-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink peer-disabled:opacity-50 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5"
            />
          </span>
        </span>
      </label>
      <p id={`${id}-text`} className="mt-1.5 mb-0 text-[13px] leading-relaxed text-ink/75">
        {text}
      </p>
    </div>
  );
}

import { useMemo, useState, type FormEvent } from "react";
import {
  coverageTemplate,
  feesTemplate,
  finderCopy,
  finderKey,
  guardianTemplate,
  remoteTemplate,
  type PackageCardData,
} from "../content/packages";
import { madridPhase } from "../lib/period";
import { btnNavy, card, control, field, fieldLabel, formGrid, formWide, heading } from "../lib/ui";
import { readStoredCity, storeCity, withCity } from "../lib/routing";
import { PackageCard } from "./PackageCard";

export function PackageFinder({ packages }: { packages: PackageCardData[] }) {
  const phase = madridPhase();
  const [destination, setDestination] = useState(() => readStoredCity());
  const [support, setSupport] = useState("");
  const [result, setResult] = useState<"idle" | "empty" | "ready">("idle");
  const [key, setKey] = useState<string | number | null>(null);
  const guardian = useMemo(() => guardianTemplate(phase), [phase]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!destination || !support) {
      setResult("empty");
      setKey(null);
      return;
    }
    storeCity(destination);
    setKey(finderKey(destination, support));
    setResult("ready");
  };

  const matched = typeof key === "number" ? packages.find((item) => item.id === String(key)) : null;

  return (
    <section className="rounded-[20px] bg-white p-10 max-md:p-6" id="finder">
      <h2 className={heading}>{finderCopy.title}</h2>
      <p className="mt-0 mb-8 max-w-[38rem] text-base leading-relaxed">{finderCopy.text}</p>
      <form className={formGrid} id="t2s-finder" noValidate onSubmit={onSubmit}>
        <div className={field}>
          <label className={fieldLabel} htmlFor="finder-destination">
            {finderCopy.destination}
          </label>
          <select
            className={control}
            id="finder-destination"
            name="destination"
            required
            value={destination}
            onChange={(event) => {
              setDestination(event.target.value);
              setResult("idle");
              if (event.target.value) storeCity(event.target.value);
            }}
          >
            {finderCopy.destinations.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className={field}>
          <label className={fieldLabel} htmlFor="finder-support">
            {finderCopy.support}
          </label>
          <select
            className={control}
            id="finder-support"
            name="support"
            required
            value={support}
            onChange={(event) => {
              setSupport(event.target.value);
              setResult("idle");
            }}
          >
            {finderCopy.supports.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button className={`${btnNavy} ${formWide} w-full min-h-14 hover:no-underline`} type="submit">
          {finderCopy.submit}
        </button>
      </form>
      <div aria-live="polite" className="mt-8" id="t2s-result">
        {result === "empty" ? <p className="m-0">{finderCopy.empty}</p> : null}
        {result === "ready" ? (
          <div className="grid gap-5">
            <h3 className="m-0 font-serif text-[28px] leading-tight font-normal">{finderCopy.result}</h3>
            {matched ? (
              <div className="grid max-w-[420px]">
                <PackageCard item={matched} city={destination} />
              </div>
            ) : null}
            {key === "guard" ? (
              <article className={card}>
                <h3 className="m-0 font-serif text-[28px] leading-tight font-normal">{guardian.title}</h3>
                <p className="m-0 text-base leading-relaxed">{guardian.text}</p>
                <p className="m-0 text-base leading-relaxed">{guardian.fee}</p>
                <a className={`${btnNavy} w-fit`} href={withCity(guardian.href, destination)}>
                  {guardian.label}
                </a>
              </article>
            ) : null}
            {key === "coverage" ? (
              <article className={card}>
                <p className="m-0 text-base leading-relaxed">{coverageTemplate.text}</p>
                <a className={`${btnNavy} w-fit`} href={withCity(coverageTemplate.href, destination)}>
                  {coverageTemplate.label}
                </a>
              </article>
            ) : null}
            {key === "remote" ? (
              <article className={card}>
                <p className="m-0 text-base leading-relaxed">{remoteTemplate.text}</p>
                <a className={`${btnNavy} w-fit`} href={withCity(remoteTemplate.href, destination)}>
                  {remoteTemplate.label}
                </a>
              </article>
            ) : null}
            {key === "fees" ? (
              <a className={`${btnNavy} w-fit`} href={withCity(feesTemplate.href, destination)}>
                {feesTemplate.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function PackagesGrid({ packages, city }: { packages: PackageCardData[]; city?: string }) {
  return (
    <div className="grid grid-cols-6 items-stretch gap-5 max-desk:grid-cols-1 max-desk:gap-y-5">
      {packages.map((item, index) => (
        <PackageCard
          item={item}
          city={city}
          key={item.id}
          className={index < 3 ? "col-span-2" : "col-span-3"}
        />
      ))}
    </div>
  );
}

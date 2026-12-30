import type { PackageCardData } from "../content/packages";
import { btnGold, btnNavy } from "../lib/ui";
import { withCity } from "../lib/routing";

export function PackageCard({
  item,
  city,
  className = "",
}: {
  item: PackageCardData;
  city?: string;
  className?: string;
}) {
  const featured = Boolean(item.featured);
  const href = withCity(item.href, city);
  const quoteHref = withCity(item.quoteHref, city);
  return (
    <article
      className={`row-span-5 grid h-full grid-rows-subgrid rounded-[20px] p-8 max-desk:col-span-1 max-desk:row-span-1 max-desk:flex max-desk:flex-col max-md:p-6 ${
        featured ? "bg-ink text-white" : "bg-white text-ink"
      } ${className}`}
      data-package={item.id}
    >
      <h3 className="m-0 font-serif text-[28px] leading-tight font-normal">
        <a
          className={`no-underline hover:underline hover:underline-offset-[0.16em] ${featured ? "text-white" : "text-ink"}`}
          href={href}
        >
          {item.title}
        </a>
      </h3>
      <p className={`mt-3 mb-0 text-base leading-relaxed ${featured ? "text-white/85" : ""}`}>{item.text}</p>
      <div className="mt-6">
        <hr className={`mb-6 border-0 border-t ${featured ? "border-white/15" : "border-ink/10"}`} />
        <div className="flex min-h-[52px] items-end">
          {item.price ? (
            item.price.kind === "price" ? (
              <strong className={`block font-serif text-[clamp(40px,4vw,52px)] leading-none font-medium ${featured ? "text-gold" : "text-ink"}`}>
                {item.price.value}
              </strong>
            ) : (
              <p className={`m-0 text-lg font-semibold ${featured ? "text-sand" : "text-gold"}`}>{item.price.value}</p>
            )
          ) : null}
        </div>
      </div>
      <a className={`${featured ? btnGold : btnNavy} mt-6 w-full`} href={quoteHref}>
        {item.quoteLabel}
      </a>
      {item.items?.length ? (
        <ul className="mt-7 mb-0 grid list-none content-start gap-3 p-0">
          {item.items.map((line) => (
            <li className="flex items-start gap-3 text-[15px] leading-snug" key={line}>
              <Check featured={featured} />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div />
      )}
    </article>
  );
}

function Check({ featured }: { featured: boolean }) {
  return (
    <span
      className={`mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full ${featured ? "bg-gold text-ink" : "bg-ink text-white"}`}
      aria-hidden="true"
    >
      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
        <path d="M2 5.2 4.1 7.2 8 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

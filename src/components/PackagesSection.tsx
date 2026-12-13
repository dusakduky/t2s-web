import { feesNote, packageActions, packagePrice, packages, packagesIntro } from "../content/home";
import { madridPhase } from "../lib/period";
import { btnGhost, btnGold, btnNavy, heading, section, wrap } from "../lib/ui";

export function PackagesSection() {
  const phase = madridPhase();

  return (
    <section className={`${section} bg-sand`}>
      <div className={wrap}>
        <h2 className={`${heading} mx-auto mb-12 max-w-none text-center`}>{packagesIntro}</h2>
        <div className="grid grid-cols-3 gap-x-5 max-desk:grid-cols-1 max-desk:gap-y-5">
          {packages.map((item) => {
            const price = packagePrice(phase, item.price);
            const featured = item.featured;
            return (
              <article
                className={`row-span-5 grid grid-rows-subgrid rounded-[20px] p-8 max-desk:row-span-1 max-desk:flex max-desk:flex-col max-md:p-6 ${
                  featured ? "bg-ink text-white" : "bg-white text-ink"
                }`}
                data-package={item.id}
                key={item.id}
              >
                <h3 className="m-0 font-serif text-[28px] leading-tight font-normal">
                  <a
                    className={`no-underline hover:underline hover:underline-offset-[0.16em] ${featured ? "text-white" : "text-ink"}`}
                    href={item.href}
                  >
                    {item.title}
                  </a>
                </h3>
                <p className={`mt-3 mb-0 text-base leading-relaxed ${featured ? "text-white/85" : ""}`}>{item.text}</p>
                <div className="mt-6">
                  <hr className={`mb-6 border-0 border-t ${featured ? "border-white/15" : "border-ink/10"}`} />
                  {price.kind === "price" ? (
                    <strong className={`block font-serif text-[clamp(40px,4vw,52px)] leading-none font-medium ${featured ? "text-gold" : "text-ink"}`}>
                      {price.value}
                    </strong>
                  ) : (
                    <p className={`m-0 text-lg font-semibold ${featured ? "text-sand" : "text-gold"}`}>{price.value}</p>
                  )}
                </div>
                <a className={`${featured ? btnGold : btnNavy} mt-6 w-full`} href={item.quoteHref}>
                  Request This Package
                </a>
                <ul className="mt-7 mb-0 grid list-none content-start gap-3 p-0">
                  {item.items.map((line) => (
                    <li className="flex items-start gap-3 text-[15px] leading-snug" key={line}>
                      <Check featured={featured} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-[42rem] text-center text-base leading-relaxed">{feesNote}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {packageActions.map((action) => (
            <a className={action.secondary ? btnGhost : btnNavy} href={action.href} key={action.href}>
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </section>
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

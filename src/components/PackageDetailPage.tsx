import { useEffect } from "react";
import type { PackageDetail } from "../content/packages";
import { applySeo } from "../lib/seo";
import { btnGhostLight, btnGold, card, grid, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";

export function PackageDetailPage({ page }: { page: PackageDetail }) {
  useEffect(() => {
    applySeo(page.seo);
  }, [page.seo]);

  const closerPrimary = page.closer[0];
  const closerRest = page.closer.slice(1);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={page.label}
        title={page.title}
        text={page.intro ?? ""}
        primary={page.hero}
        secondary={page.secondary}
      />

      {page.price || page.items ? (
        <section className={`${section} bg-sand`}>
          <div className="mx-auto max-w-[420px] px-6">
            <article className="rounded-[20px] bg-white p-8 text-ink max-md:p-6">
              {page.price ? (
                page.price.kind === "price" ? (
                  <strong className="block font-serif text-[clamp(40px,4vw,52px)] leading-none font-medium">{page.price.value}</strong>
                ) : (
                  <p className="m-0 text-lg font-semibold text-gold">{page.price.value}</p>
                )
              ) : null}
              {page.items ? (
                <ul className="mt-7 mb-0 grid list-none gap-3 p-0">
                  {page.items.map((line) => (
                    <li className="flex items-start gap-3 text-[15px] leading-snug" key={line}>
                      <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full bg-ink text-white" aria-hidden="true">
                        <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5.2 4.1 7.2 8 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </div>
        </section>
      ) : null}

      <section className={section}>
        <div className={wrap}>
          <div className={grid}>
            {page.sections.map((block) => (
              <article className={card} key={block.title}>
                <h2 className="text-xl leading-snug font-bold">{block.title}</h2>
                <p className="text-base leading-relaxed">{block.text}</p>
              </article>
            ))}
          </div>
          {page.note ? <p className="mx-auto mt-10 max-w-[42rem] text-center text-base leading-relaxed">{page.note}</p> : null}
        </div>
      </section>

      <section className={`${section} bg-ink text-white`}>
        <div className="mx-auto flex max-w-[820px] flex-wrap justify-center gap-3 px-10 max-desk:px-6 max-md:px-5">
          <a className={btnGold} href={closerPrimary.href}>
            {closerPrimary.label}
          </a>
          {closerRest.map((action) => (
            <a className={btnGhostLight} href={action.href} key={action.href}>
              {action.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

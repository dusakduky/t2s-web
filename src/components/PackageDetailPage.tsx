import { useEffect } from "react";
import type { PackageDetail } from "../content/packages";
import { applySeo } from "../lib/seo";
import { actions, btnGhost, btnGhostLight, btnGold, section, wrap } from "../lib/ui";
import { FaqSection } from "./FaqSection";

export function PackageDetailPage({ page }: { page: PackageDetail }) {
  useEffect(() => {
    applySeo(page.seo);
  }, [page.seo]);

  const closerPrimary = page.closer[0];
  const closerRest = page.closer.slice(1);
  const showCard = Boolean(page.price || page.items?.length);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <section className="overflow-hidden bg-sand pt-24 pb-28 max-desk:pb-20 max-md:pt-16 max-md:pb-16">
        <div className={wrap}>
          <div className="grid grid-cols-2 items-start gap-x-16 gap-y-12 max-desk:grid-cols-1">
            <div className="max-w-[36rem]">
              <p className="mb-6 w-fit rounded-full bg-paper px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-ink uppercase">
                {page.label}
              </p>
              <h1 className="max-w-[14ch] font-serif text-[clamp(40px,5vw,64px)] leading-[1.05] font-normal">{page.title}</h1>
              {page.intro ? <p className="mt-6 max-w-[38rem] text-base leading-relaxed">{page.intro}</p> : null}
              <div className={actions}>
                <a className={btnGold} href={page.hero.href}>
                  {page.hero.label}
                  <span aria-hidden="true" className="ml-1.5">
                    →
                  </span>
                </a>
                {page.secondary ? (
                  <a className={btnGhost} href={page.secondary.href}>
                    {page.secondary.label}
                  </a>
                ) : null}
              </div>
            </div>

            {showCard ? (
              <aside className="desk:sticky desk:top-28 rounded-[20px] border border-gold/35 bg-white p-8 shadow-[0_18px_40px_rgba(31,42,68,0.07)] max-md:p-6">
                {page.kicker ? (
                  <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                    <StarIcon />
                    {page.kicker}
                  </p>
                ) : null}
                {page.price ? (
                  page.price.kind === "price" ? (
                    <>
                      <strong className="block font-serif text-[clamp(44px,5vw,64px)] leading-none font-medium text-ink">
                        {page.price.value}
                      </strong>
                      <p className="mt-2 mb-0 text-sm text-ink/55">Package price</p>
                    </>
                  ) : (
                    <p className="m-0 text-lg font-semibold text-gold">{page.price.value}</p>
                  )
                ) : null}
                {page.items?.length ? (
                  <>
                    <hr className="my-7 border-0 border-t border-ink/10" />
                    <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">What’s included</p>
                    <ul className="mb-0 grid list-none gap-3 p-0">
                      {page.items.map((line) => (
                        <li className="flex items-center gap-3 text-[15px] leading-snug" key={line}>
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white" aria-hidden="true">
                            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                              <path d="M2 5.2 4.1 7.2 8 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <a className={`${btnGold} mt-8 w-full`} href={page.hero.href}>
                  {page.hero.label}
                </a>
                {page.note ? <p className="mt-4 mb-0 text-[13px] leading-relaxed text-ink/55">{page.note}</p> : null}
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      {page.sections.length ? (
        <FaqSection
          items={page.sections.map((block) => ({ q: block.title, a: block.text }))}
          cta={page.hero}
        />
      ) : null}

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

function StarIcon() {
  return (
    <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3.4 14.4 9l6.1.5-4.6 3.8 1.4 5.9L12 16.7 6.7 19.2l1.4-5.9L3.5 9.5 9.6 9z" />
    </svg>
  );
}

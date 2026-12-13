import { useEffect } from "react";
import { pricedFees, servicesIndex, servicesIndexIntro, servicesIndexSeo } from "../content/services";
import { madridPhase } from "../lib/period";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, btnNavy, card, cardLink, section, wrap } from "../lib/ui";
import { FeeTable } from "./FeeTable";

export function ServicesIndexPage() {
  const phase = madridPhase();
  const intro = servicesIndexIntro(phase);
  const rows = pricedFees(phase, servicesIndex.fees);

  useEffect(() => {
    applySeo(servicesIndexSeo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <section className="overflow-hidden bg-paper pt-24 pb-20 max-md:pt-16 max-md:pb-14">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mb-6 text-[12px] leading-snug font-bold tracking-[0.22em] text-ink uppercase">{servicesIndex.label}</p>
          <h1 className="mx-auto max-w-[14ch] font-serif text-[clamp(40px,6vw,72px)] leading-[0.98] font-normal">
            {servicesIndex.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed">{servicesIndex.intro}</p>
        </div>
      </section>

      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <div className="grid grid-cols-3 items-stretch gap-4 max-desk:grid-cols-1">
            {servicesIndex.cards.map((cardItem, index) => {
              const media = servicesIndex.cardMedia[index];
              return (
                <article className={`${card} min-h-[70vh] items-center justify-between px-6 pt-8 pb-7 text-center`} key={cardItem.href}>
                  <h2 className="text-xl leading-snug font-bold">
                    <a className={cardLink} href={cardItem.href}>
                      {cardItem.title}
                    </a>
                  </h2>
                  {media ? (
                    <img src={media.src} alt={media.alt} className="h-[36vh] w-[26vh] rounded-full object-cover" />
                  ) : null}
                  <p className="max-w-[28ch] text-base leading-relaxed">{cardItem.text}</p>
                  <a className={`${btnNavy} mt-1`} href={cardItem.href}>
                    Explore
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper`} id="fees">
        <div className={wrap}>
          <FeeTable
            title={servicesIndex.feesTitle}
            intro={intro}
            rows={rows}
            note={servicesIndex.feesNote}
            showPrices={phase !== 2}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {servicesIndex.actions.map((action) => (
              <a className={"secondary" in action && action.secondary ? btnGhost : btnGold} href={action.href} key={action.href}>
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

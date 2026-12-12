import { useEffect } from "react";
import { pricedFees, servicesIndex, servicesIndexIntro, servicesIndexSeo } from "../content/services";
import { madridPhase } from "../lib/period";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, card, cardLink, grid, section, wrap } from "../lib/ui";
import { FeeTable } from "./FeeTable";
import { MediaSlot } from "./MediaSlot";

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

      <section className={`${section} pt-0`}>
        <div className={wrap}>
          <div className={grid}>
            {servicesIndex.cards.map((cardItem, index) => {
              const media = servicesIndex.cardMedia[index];
              return (
                <article className={`${card} gap-4 px-3 pt-3 pb-6`} key={cardItem.href}>
                  {media ? (
                    <MediaSlot slot={media.slot} ratio="3 / 2" src={media.src} alt={media.alt} />
                  ) : null}
                  <h2 className="px-3 text-xl leading-snug font-bold">
                    <a className={cardLink} href={cardItem.href}>
                      {cardItem.title}
                    </a>
                  </h2>
                  <p className="px-3 text-base leading-relaxed">{cardItem.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${section} bg-sand`} id="fees">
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

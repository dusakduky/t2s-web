import type { ServiceDetail } from "../content/services";
import { applySeo } from "../lib/seo";
import { btnGhostLight, btnGold, card, grid, section, wrap } from "../lib/ui";
import { useEffect } from "react";
import { FeeTable } from "./FeeTable";
import { PackageHighlight } from "./PackageHighlight";
import { PageHero } from "./PageHero";

export function ServiceDetailPage({ page }: { page: ServiceDetail }) {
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
        text={page.intro}
        primary={page.hero}
        image={page.image}
      />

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
        </div>
      </section>

      {page.featured ? (
        <section className={`${section} bg-sand`}>
          <div className={wrap}>
            <PackageHighlight item={page.featured} />
          </div>
        </section>
      ) : null}

      {page.fees ? (
        <section className={`${section} ${page.featured ? "" : "bg-sand"}`}>
          <div className={wrap}>
            <FeeTable
              id={page.fees.id}
              title={page.fees.title}
              intro={page.fees.intro}
              rows={page.fees.rows}
              note={page.fees.note}
              showPrices={page.fees.showPrices}
              periodHeads={!page.fees.rows.some((row) => row.href)}
            />
          </div>
        </section>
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

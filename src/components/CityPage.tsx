import { useEffect } from "react";
import { barcelonaPage, madridPage } from "../content/pages";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, btnNavy, card, grid, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";

export function BarcelonaPage() {
  return <CityPage page={barcelonaPage} />;
}

export function MadridPage() {
  return <CityPage page={madridPage} />;
}

function CityPage({ page }: { page: typeof barcelonaPage | typeof madridPage }) {
  useEffect(() => {
    applySeo(page.seo);
  }, [page.seo]);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={page.label}
        title={page.title}
        text={page.intro}
        primary={page.hero}
        secondary={page.secondary}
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
      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <h2 className="mb-8 font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] font-normal">{page.localTitle}</h2>
          <div className="flex flex-wrap gap-3">
            {page.local.map((action, index) => (
              <a className={index === 0 ? btnNavy : btnGhost} href={action.href} key={action.href}>
                {action.label}
              </a>
            ))}
          </div>
          <p className="mt-10 text-base leading-relaxed">{page.address}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className={btnGold} href={page.phone.href}>
              {page.phone.label}
            </a>
            <a className={btnGhost} href={page.whatsapp.href}>
              {page.whatsapp.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

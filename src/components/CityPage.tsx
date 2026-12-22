import { useEffect } from "react";
import { barcelonaPage, madridPage } from "../content/pages";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, btnNavy, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";
import { ServiceStepCards } from "./ServiceStepCards";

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
          <ServiceStepCards
            sections={page.sections}
            gridClassName="grid grid-cols-2 gap-7 max-md:grid-cols-1 max-md:gap-4"
          />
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

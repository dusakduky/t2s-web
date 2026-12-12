import { useEffect } from "react";
import { institutionsPage, partnershipCopy } from "../content/pages";
import { applySeo } from "../lib/seo";
import { card, grid, heading, section, wrap, wrapForm } from "../lib/ui";
import { PartnershipFormBlock } from "./EnquiryForm";
import { PageHero } from "./PageHero";

export function InstitutionsPage() {
  useEffect(() => {
    applySeo(institutionsPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={institutionsPage.label}
        title={institutionsPage.title}
        text={institutionsPage.intro}
        primary={institutionsPage.hero}
      />
      <section className={section}>
        <div className={wrap}>
          <h2 className={heading}>{institutionsPage.support.title}</h2>
          <p className="mt-0 max-w-[42rem] text-base leading-relaxed">{institutionsPage.support.text}</p>
        </div>
      </section>
      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <h2 className={`${heading} mb-12`}>{institutionsPage.modelsTitle}</h2>
          <div className={grid}>
            {institutionsPage.models.map((model) => (
              <article className={card} key={model.title}>
                <h3 className="font-serif text-[28px] leading-tight font-normal">{model.title}</h3>
                <p className="text-base leading-relaxed">{model.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <div className={wrap}>
          <div className={grid}>
            <article className={card}>
              <h2 className="text-xl leading-snug font-bold">{institutionsPage.help.title}</h2>
              <p className="text-base leading-relaxed">{institutionsPage.help.text}</p>
            </article>
            <article className={card}>
              <h2 className="text-xl leading-snug font-bold">{institutionsPage.next.title}</h2>
              <p className="text-base leading-relaxed">{institutionsPage.next.text}</p>
            </article>
          </div>
        </div>
      </section>
      <section className={`${section} bg-sand`}>
        <div className={wrapForm}>
          <h2 className={heading} id="partnership" tabIndex={-1} style={{ scrollMarginTop: 100 }}>
            {partnershipCopy.title}
          </h2>
          <p className="mt-0 mb-8 max-w-[38rem] text-base leading-relaxed">{partnershipCopy.text}</p>
          <div className="rounded-[20px] bg-white p-10 shadow-[0_18px_40px_rgba(31,42,68,0.07)] max-md:p-6">
            <PartnershipFormBlock />
          </div>
        </div>
      </section>
    </main>
  );
}

import { useEffect } from "react";
import { institutionsPage, partnershipCopy } from "../content/pages";
import { applySeo } from "../lib/seo";
import { heading, section, wrap, wrapForm } from "../lib/ui";
import { PartnershipFormBlock } from "./EnquiryForm";
import { FaqSection } from "./FaqSection";
import { PageHero } from "./PageHero";
import { ServiceStepCards } from "./ServiceStepCards";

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
          <div className="grid grid-cols-2 items-center gap-x-16 gap-y-12 max-desk:grid-cols-1">
            <div className="max-w-[36rem]">
              <h2 className={heading}>{institutionsPage.support.title}</h2>
              <p className="mt-0 max-w-[42rem] text-base leading-relaxed">{institutionsPage.support.text}</p>
            </div>
            <div className="relative h-[520px] overflow-hidden rounded-[20px] max-md:h-[360px]">
              <img
                src="/images/madrid-campus.jpg?v=2"
                alt="A student and parent in a meeting at a student services desk"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <h2 className={`${heading} mb-12`}>{institutionsPage.modelsTitle}</h2>
          <ServiceStepCards sections={institutionsPage.models} heading="h3" iconClassName="bg-paper text-ink" />
        </div>
      </section>
      <FaqSection
        items={[
          { q: institutionsPage.help.title, a: institutionsPage.help.text },
          { q: institutionsPage.next.title, a: institutionsPage.next.text },
        ]}
        cta={institutionsPage.hero}
      />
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

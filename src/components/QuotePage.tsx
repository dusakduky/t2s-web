import { useEffect } from "react";
import { quoteCopy, quoteSeo } from "../content/pages";
import { applySeo } from "../lib/seo";
import { wrapForm } from "../lib/ui";
import { QuoteFormBlock } from "./EnquiryForm";
import { PageHero } from "./PageHero";

export function QuotePage({ search }: { search: string }) {
  useEffect(() => {
    applySeo(quoteSeo);
  }, []);

  return (
    <main className="t2s-quote" id="t2s-content" tabIndex={-1}>
      <PageHero label={quoteCopy.label} title={quoteCopy.title} text={quoteCopy.text} />
      <section className="pb-28 max-desk:pb-20 max-md:pb-16">
        <div className={wrapForm}>
          <div className="rounded-[20px] bg-white p-10 shadow-[0_18px_40px_rgba(31,42,68,0.07)] max-md:p-6">
            <QuoteFormBlock key={search} search={search} />
          </div>
        </div>
      </section>
    </main>
  );
}

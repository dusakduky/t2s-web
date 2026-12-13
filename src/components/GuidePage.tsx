import { useEffect } from "react";
import { formatGuideDate, type Guide } from "../content/hub";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, card, cardLink, grid, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";

export function GuidePage({ guide }: { guide: Guide }) {
  useEffect(() => {
    applySeo(guide.seo);
  }, [guide.seo]);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <nav className="bg-paper px-6 pt-24 text-center max-md:pt-16" aria-label="Breadcrumb">
        <a className="text-sm font-bold tracking-[0.18em] text-ink uppercase no-underline hover:underline" href="/student-hub/">
          Student Hub
        </a>
      </nav>
      <PageHero label={guide.topics.map((topic) => topic.label).join(" · ")} title={guide.title} text={guide.intro} primary={guide.cta} />
      <p className="-mt-8 mb-0 text-center text-sm">
        <time dateTime={guide.published}>{formatGuideDate(guide.published)}</time>
      </p>
      <section className={section}>
        <div className={wrap}>
          <div className={grid}>
            {guide.sections.map((block) => (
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
          <h2 className="mb-6 font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] font-normal">Official sources</h2>
          <ul className="grid list-none gap-3 p-0">
            {guide.sources.map((source) => (
              <li key={source.href}>
                <a className="text-ink underline underline-offset-[0.16em]" href={source.href} rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={btnGhost} href={guide.support.href}>
              {guide.support.label}
            </a>
            <a className={btnGold} href={guide.cta.href}>
              {guide.cta.label}
            </a>
          </div>
        </div>
      </section>
      <section className={section}>
        <div className={wrap}>
          <h2 className="mb-8 font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] font-normal">Related guides</h2>
          <div className={grid}>
            {guide.related.map((item) => (
              <article className={card} key={item.href}>
                <h3 className="m-0 font-serif text-[28px] leading-tight font-normal">
                  <a className={cardLink} href={item.href}>
                    {item.title}
                  </a>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import { useEffect } from "react";
import { formatGuideDate, guideBySlug, type Guide } from "../content/hub";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold, heading, section, wrap, wrapNarrow } from "../lib/ui";
import { GuideCard, guideMedia } from "./GuideCard";

export function GuidePage({ guide }: { guide: Guide }) {
  useEffect(() => {
    applySeo(guide.seo);
  }, [guide.seo]);

  const media = guideMedia[guide.slug];
  const topic = guide.topics.map((item) => item.label).join(" · ");

  return (
    <main id="t2s-content" tabIndex={-1}>
      <article>
        <header className="bg-ink text-white desk:h-[80vh]">
          <div
            className={`${wrap} grid h-full min-h-0 grid-cols-2 items-stretch gap-x-16 py-16 max-desk:min-h-0 max-desk:grid-cols-1 max-desk:gap-y-10 max-desk:py-12 max-md:py-10`}
          >
            <div className="flex min-h-0 flex-col desk:h-full">
              <div>
                <a className="text-[12px] font-bold tracking-[0.18em] text-white/70 uppercase no-underline hover:text-white" href="/student-hub/">
                  Student Hub
                </a>
                <p className="mt-3 mb-0 text-[12px] font-bold tracking-[0.18em] text-gold uppercase">{topic}</p>
              </div>
              <h1 className="mt-8 max-w-[14ch] font-serif text-[clamp(36px,5vw,64px)] leading-[1.05] font-normal">
                {guide.title}
              </h1>
              <div className="mt-auto max-w-md pt-10 max-desk:mt-8 max-desk:pt-0">
                <p className="m-0 text-base leading-relaxed text-white/75">{guide.intro}</p>
                <p className="mt-4 mb-0 text-sm text-white/45">
                  <time dateTime={guide.published}>{formatGuideDate(guide.published)}</time>
                </p>
              </div>
            </div>
            {media ? (
              <div className="relative min-h-[280px] overflow-hidden rounded-[20px] max-desk:min-h-[420px] desk:min-h-0 desk:h-full">
                <img src={media.src} alt={media.alt} className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ) : null}
          </div>
        </header>

        <section className={section}>
          <div className={wrapNarrow}>
            {guide.sections.map((block, index) => (
              <section className={index === 0 ? "" : "mt-12 border-t border-ink/10 pt-12"} key={block.title}>
                <h2 className="mb-4 font-serif text-[clamp(26px,3vw,34px)] leading-[1.15] font-normal">{block.title}</h2>
                <p className="m-0 text-base leading-relaxed">{block.text}</p>
              </section>
            ))}
          </div>
        </section>
      </article>

      <section className={`${section} bg-sand`}>
        <div className={wrapNarrow}>
          <h2 className={heading}>Official sources</h2>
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
          <div className="grid grid-cols-3 gap-4 max-desk:grid-cols-2 max-md:grid-cols-1">
            {guide.related.map((item) => {
              const slug = item.href.replace("/student-hub/", "").replace(/\/$/, "");
              const related = guideBySlug(slug);
              return related ? <GuideCard key={related.slug} guide={related} /> : null;
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

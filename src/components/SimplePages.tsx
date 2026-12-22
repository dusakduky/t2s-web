import { useEffect } from "react";
import { aboutPage, contactPage, goldPage, privacyPage } from "../content/pages";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGhostLight, btnGold, card, grid, heading, lede, section, wrap, wrapNarrow } from "../lib/ui";
import { DestinationsSection } from "./DestinationsSection";
import { PageHero } from "./PageHero";
import { ServiceStepCards } from "./ServiceStepCards";
import { ServicesCards } from "./ServicesCards";

export function AboutPage() {
  useEffect(() => {
    applySeo(aboutPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <section className="bg-white pt-3 pb-16 max-md:pt-2 max-md:pb-12">
        <div className={`${wrap} grid gap-3`}>
          <div className="grid min-h-[calc(100vh-6.5rem)] grid-cols-2 gap-3 max-desk:min-h-0 max-desk:grid-cols-1 max-md:gap-3">
            <div className="flex min-h-0 flex-col justify-between rounded-[28px] border border-ink/10 bg-white px-10 py-10 max-desk:min-h-[520px] max-md:min-h-0 max-md:rounded-[22px] max-md:px-6 max-md:py-8">
              <div>
                <p className="mb-6 text-[12px] leading-snug font-bold tracking-[0.22em] text-ink uppercase">{aboutPage.label}</p>
                <h1 className="max-w-[11ch] font-serif text-[clamp(40px,5.2vw,72px)] leading-[0.98] font-normal">{aboutPage.title}</h1>
              </div>
              <div className="mt-16 max-w-[34rem] max-md:mt-10">
                <p className="m-0 text-base leading-relaxed">{aboutPage.intro}</p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <a className={btnGold} href={aboutPage.primary.href}>
                    {aboutPage.primary.label}
                  </a>
                  <a className={btnGhost} href={aboutPage.secondary.href}>
                    {aboutPage.secondary.label}
                  </a>
                </div>
              </div>
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-[28px] max-desk:min-h-[520px] max-md:min-h-[420px] max-md:rounded-[22px]">
              <img
                src={aboutPage.image.src}
                alt={aboutPage.image.alt}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: aboutPage.image.position }}
              />
            </div>
          </div>
          <ServiceStepCards
            sections={aboutPage.founder.cards}
            heading="h2"
            iconClassName="bg-paper text-ink"
            gridClassName="grid grid-cols-3 gap-3 max-desk:grid-cols-1"
            cardClassName="flex min-h-[280px] flex-col rounded-[28px] border border-ink/10 bg-white p-8 max-md:min-h-0 max-md:rounded-[22px] max-md:p-6"
            headingClassName="mt-6 text-[22px] leading-snug font-semibold tracking-[-0.02em] text-ink max-md:text-[20px]"
          />
        </div>
      </section>
      <ServicesCards title={aboutPage.helpTitle} />
      <section className={`${section} bg-white`}>
        <div className={wrap}>
          <h2 className={`${heading} mb-12`}>{aboutPage.peopleTitle}</h2>
          <ServiceStepCards sections={aboutPage.people} heading="h3" iconClassName="bg-paper text-ink" />
        </div>
      </section>
      <DestinationsSection title={aboutPage.placesTitle} />
      <section className={`${section} bg-ink text-white`}>
        <div className={wrap}>
          <p className="mb-6 text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">How it works</p>
          <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.15] font-medium tracking-[-0.03em] text-white/45">
            How we work{" "}
            <span className="whitespace-nowrap text-white">with you</span>
          </h2>
          <div className="steps-rail mt-16 grid grid-cols-3 gap-x-14 max-md:mt-12 max-md:grid-cols-1 max-md:gap-y-10">
            {aboutPage.approach.map((item, index) => (
              <article className="relative" key={item.title}>
                <span
                  className="absolute top-[5px] left-0 size-2.5 -translate-y-1/2 rounded-full border border-white/55 bg-ink max-md:hidden"
                  aria-hidden="true"
                />
                <p className="pt-12 text-[clamp(44px,4.6vw,64px)] leading-none font-medium tracking-[-0.04em] text-white/40 max-md:pt-0">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 text-[clamp(26px,2.2vw,32px)] leading-none font-semibold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3.5 max-w-[30ch] text-[15px] leading-relaxed text-white/55">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`${section} bg-sand`}>
        <div className={`${wrapNarrow} text-center`}>
          <h2 className="mx-auto mb-5 max-w-[16ch] font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] font-normal">
            {aboutPage.closer.title}
          </h2>
          <p className={`${lede} mx-auto`}>{aboutPage.closer.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className={btnGold} href={aboutPage.closer.primary.href}>
              {aboutPage.closer.primary.label}
            </a>
            <a className={btnGhost} href={aboutPage.closer.secondary.href}>
              {aboutPage.closer.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export function GoldPage() {
  useEffect(() => {
    applySeo(goldPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={goldPage.label}
        title={goldPage.title}
        text={goldPage.intro}
        primary={goldPage.primary}
        secondary={goldPage.secondary}
      />
    </main>
  );
}

export function ContactPage() {
  useEffect(() => {
    applySeo(contactPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero label={contactPage.label} title={contactPage.title} text={contactPage.intro} primary={contactPage.primary} />
      <section className={section}>
        <div className={wrap}>
          <div className={grid}>
            {contactPage.offices.map((office) => (
              <article className={card} key={office.title}>
                <h3 className="font-serif text-[28px] leading-tight font-normal">{office.title}</h3>
                <p className="text-base leading-relaxed">{office.address}</p>
                <a className="text-ink underline underline-offset-[0.16em]" href={office.href}>
                  {office.phone}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-base leading-relaxed">{contactPage.whatsappLine}</p>
        </div>
      </section>
      <section className={`${section} bg-ink text-white`}>
        <div className="mx-auto flex max-w-[820px] flex-wrap justify-center gap-3 px-10 max-desk:px-6 max-md:px-5">
          {contactPage.actions.map((action) => (
            <a className={btnGhostLight} href={action.href} key={action.href}>
              {action.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export function PrivacyPage() {
  useEffect(() => {
    applySeo(privacyPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={privacyPage.label}
        title={privacyPage.title}
        text={privacyPage.intro}
        primary={{ href: "/contact/", label: "Contact Our Team" }}
        secondary={{ href: "mailto:office@t2spremium.eu", label: "office@t2spremium.eu" }}
      />
      <section className={section}>
        <div className={wrapNarrow}>
          <p className="mb-12 text-sm text-ink/55">Last updated {privacyPage.updated}</p>
          {privacyPage.sections.map((block, index) => (
            <section className={index === 0 ? "" : "mt-12 border-t border-ink/10 pt-12"} key={block.title}>
              <h2 className="mb-4 font-serif text-[clamp(26px,3vw,34px)] leading-[1.15] font-normal">{block.title}</h2>
              {block.paragraphs.map((paragraph) => (
                <p className="mt-4 mb-0 text-base leading-relaxed first:mt-0" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {block.items ? (
                <ul className="mt-4 grid list-disc gap-2 pl-5 text-base leading-relaxed">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {block.after?.map((paragraph) => (
                <p className="mt-4 mb-0 text-base leading-relaxed" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {block.links ? (
                <ul className="mt-4 grid list-none gap-2 p-0">
                  {block.links.map((link) => (
                    <li key={link.href}>
                      <a className="text-ink underline underline-offset-[0.16em]" href={link.href} rel="noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

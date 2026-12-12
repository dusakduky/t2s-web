import { useEffect } from "react";
import { aboutPage, contactPage, goldPage, privacyPage } from "../content/pages";
import { applySeo } from "../lib/seo";
import { btnGhostLight, card, grid, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";

export function AboutPage() {
  useEffect(() => {
    applySeo(aboutPage.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <PageHero
        label={aboutPage.label}
        title={aboutPage.title}
        text={aboutPage.intro}
        primary={aboutPage.primary}
        secondary={aboutPage.secondary}
        image={aboutPage.image}
      />
      <section className={`${section} bg-sand`}>
        <div className="mx-auto max-w-[820px] px-10 max-desk:px-6 max-md:px-5">
          <article className={card}>
            <h2 className="text-xl leading-snug font-bold">{aboutPage.section.title}</h2>
            <p className="text-base leading-relaxed">{aboutPage.section.text}</p>
          </article>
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
        </div>
      </section>
    </main>
  );
}

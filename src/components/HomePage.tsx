import { useEffect } from "react";
import {
  cityBand,
  closer,
  destinations,
  destinationsIntro,
  guides,
  hero,
  homeSeo,
  institutions,
  reasons,
  steps,
  stepsIntro,
  stepsLabel,
  whyIntro,
} from "../content/home";
import { applySeo } from "../lib/seo";
import { actions, btnGhost, btnGhostLight, btnGold, btnNavy, card, cardLink, grid, heading, lede, section, wrap, wrapNarrow } from "../lib/ui";
import { FaqSection } from "./FaqSection";
import { GuardianSection } from "./GuardianSection";
import { MediaSlot } from "./MediaSlot";
import { PackagesSection } from "./PackagesSection";
import { ServicesSlider } from "./ServicesSlider";

const heroCard = "w-[calc((100vw-1rem)/1.5)] md:w-[calc((100vw-3.75rem)/4)]";

const heroPhotos = [
  {
    src: "/images/barcelona-street-wide.jpg",
    alt: "A student with a suitcase on a quiet Barcelona street",
    slot: "homepage-hero-1",
    tone: "sand" as const,
  },
  {
    src: "/images/student-room-wide.jpg",
    alt: "A sunlit student room with a suitcase by the window",
    slot: "homepage-hero-2",
    tone: "navy" as const,
  },
  {
    src: "/images/story-window.jpg",
    alt: "A tall sunlit window in a Barcelona student apartment",
    slot: "homepage-hero-story-2",
    tone: "sand" as const,
  },
  {
    src: "/images/madrid-elegance.jpg",
    alt: "A woman in a light coat on a sunlit Madrid street",
    slot: "homepage-hero-3",
    tone: "gold" as const,
    position: "center 32%",
  },
  {
    src: "/images/story-arrival.jpg",
    alt: "A student beside a suitcase at a Barcelona balcony",
    slot: "homepage-hero-story-3",
    tone: "navy" as const,
    position: "center 40%",
  },
  {
    src: "/images/barcelona-apartment-wide.jpg",
    alt: "A student unpacking in a sunlit Barcelona apartment",
    slot: "homepage-hero-4",
    tone: "sand" as const,
  },
  {
    src: "/images/park-guell.jpg",
    alt: "A crowded path at Park Güell in Barcelona",
    slot: "homepage-hero-5",
    tone: "navy" as const,
    position: "center 42%",
  },
];

function HeroStrip() {
  const frames = [...heroPhotos, ...heroPhotos];

  return (
    <div className="hero-marquee-wrap relative mt-16 overflow-hidden py-8 max-md:mt-8">
      <div className="hero-marquee flex items-center gap-5 max-md:gap-4">
        {frames.map((photo, index) => {
          const copy = index >= heroPhotos.length;
          return (
            <div
              key={`${copy ? "dup-" : ""}${photo.slot}`}
              className={`hero-marquee-item shrink-0 ${heroCard} ${copy ? "hero-marquee-dup" : ""}`}
              aria-hidden={copy || undefined}
            >
              <MediaSlot
                slot={photo.slot}
                ratio="4 / 5"
                tone={photo.tone}
                src={photo.src}
                alt={copy ? "" : photo.alt}
                position={"position" in photo ? photo.position : undefined}
              />
            </div>
          );
        })}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-paper to-transparent md:w-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-paper to-transparent md:w-10" />
    </div>
  );
}

function Destinations() {
  return (
    <section className={`${section} bg-sand`} data-no-reveal>
      <div className={wrap}>
        <h2 className="mx-auto mb-8 max-w-[11em] text-center font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15]">
          {destinationsIntro}
        </h2>
        <div className="grid grid-cols-1 items-stretch gap-3 desk:grid-cols-3 desk:gap-4">
          {destinations.map((place, index) => (
            <div
              className={`desk:pb-48 ${index === 1 ? "desk:pt-40" : index === 2 ? "desk:pt-80" : ""}`}
              key={place.href}
            >
              <article className={`${card} min-h-[70vh] items-center justify-between px-6 pt-8 pb-7 text-center desk:sticky desk:top-28`}>
                <h3 className="text-xl leading-snug font-bold">
                  <a className={cardLink} href={place.href}>
                    {place.title}
                  </a>
                </h3>
                {"image" in place && place.image ? (
                  <img src={place.image} alt={place.alt} className="h-[36vh] w-[26vh] rounded-full object-cover" />
                ) : (
                  <div className="grid h-[36vh] w-[26vh] place-items-center rounded-full bg-sand text-ink" aria-hidden="true">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="2.2" />
                    </svg>
                  </div>
                )}
                <p className="max-w-[28ch] text-base leading-relaxed">{place.text}</p>
                <a className={`${btnNavy} mt-1`} href={place.href}>
                  Explore
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    applySeo(homeSeo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <section className="overflow-hidden bg-paper pt-24 max-md:pt-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mb-6 text-[12px] leading-snug font-bold tracking-[0.22em] text-ink uppercase">{hero.label}</p>
          <h1 className="mx-auto max-w-[12ch] font-serif text-[clamp(48px,7vw,84px)] leading-[0.98] font-normal">
            {hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed">{hero.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <a className={btnGold} href={hero.primary.href}>
              {hero.primary.label}
            </a>
            <a className={btnGhost} href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
        </div>
        <HeroStrip />
      </section>

      <p className="bg-ink px-10 py-[22px] text-center text-sm leading-normal font-semibold tracking-[0.12em] text-white uppercase max-desk:px-6 max-md:px-5">
        {cityBand}
      </p>

      <ServicesSlider />

      <PackagesSection />

      <section className={`${section} bg-ink text-white`}>
        <div className={wrap}>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">
            <span className="size-1.5 shrink-0 bg-white/80" aria-hidden="true" />
            {stepsLabel}
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.15] font-medium tracking-[-0.03em] text-white/45">
            {stepsIntro.replace(/simple steps\.$/, "")}
            <span className="text-white whitespace-nowrap">simple steps.</span>
          </h2>
          <div className="steps-rail mt-16 grid grid-cols-3 gap-x-14 max-md:mt-12 max-md:grid-cols-1 max-md:gap-y-10">
            {steps.map((step) => (
              <article className="relative" key={step.n}>
                <span
                  className="absolute top-[5px] left-0 size-2.5 -translate-y-1/2 rounded-full border border-white/55 bg-ink max-md:hidden"
                  aria-hidden="true"
                />
                <p className="pt-12 text-[clamp(44px,4.6vw,64px)] leading-none font-medium tracking-[-0.04em] text-white/40 max-md:pt-0">
                  {step.n}
                </p>
                <h3 className="mt-5 text-[clamp(26px,2.2vw,32px)] leading-none font-semibold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3.5 max-w-[30ch] text-[15px] leading-relaxed text-white/55">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GuardianSection />

      <Destinations />

      <section className={`${section} bg-sand`}>
        <div className={wrapNarrow}>
          <h2 className={heading}>{institutions.title}</h2>
          <p className={lede}>{institutions.text}</p>
          <div className={actions}>
            <a className={btnNavy} href={institutions.href}>
              {institutions.label}
            </a>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <h2 className={heading}>{whyIntro}</h2>
          <div className={grid}>
            {reasons.map((reason) => (
              <article className={card} key={reason.title}>
                <h3 className="text-xl leading-snug font-bold">{reason.title}</h3>
                <p className="text-base leading-relaxed">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-sand`} data-t2s-guides>
        <div className={wrap}>
          <h2 className={heading}>{guides.title}</h2>
          <p className={lede}>{guides.text}</p>
          <div className={grid}>
            {guides.items.map((guide) => (
              <article className={`${card} border-transparent`} key={guide.href}>
                <h3 className="text-xl leading-snug font-bold">
                  <a className={cardLink} href={guide.href}>
                    {guide.title}
                  </a>
                </h3>
                <p className="text-base leading-relaxed">{guide.text}</p>
              </article>
            ))}
          </div>
          <div className={actions}>
            <a className={btnNavy} href={guides.more.href}>
              {guides.more.label}
            </a>
          </div>
        </div>
      </section>

      <FaqSection />

      <section className={`${section} bg-ink text-white`}>
        <div className={wrapNarrow}>
          <h2 className={`${heading} text-white`}>{closer.title}</h2>
          <p className="max-w-[38rem] text-lg">{closer.text}</p>
          <div className={actions}>
            <a className={btnGold} href={closer.primary.href}>
              {closer.primary.label}
            </a>
            <a className={btnGhostLight} href={closer.secondary.href}>
              {closer.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

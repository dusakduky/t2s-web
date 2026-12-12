import { useEffect, useMemo, useState } from "react";
import { featuredGuides, guides, hubCopy, hubSeo, hubTopicCards, type Guide } from "../content/hub";
import { applySeo } from "../lib/seo";
import { btnGold, heading, section, wrap } from "../lib/ui";
import { PageHero } from "./PageHero";

const mediaBySlug: Record<string, { src: string; alt: string }> = {
  "nie-vs-tie": {
    src: "/images/barcelona-street.jpg",
    alt: "A student with a suitcase on a quiet Barcelona street",
  },
  "student-accommodation-spain": {
    src: "/images/student-home.jpg",
    alt: "A sunlit student room with a suitcase by the window",
  },
  empadronamiento: {
    src: "/images/madrid-campus.jpg",
    alt: "A student walking toward a Madrid campus courtyard",
  },
  "moving-to-barcelona": {
    src: "/images/barcelona-city.jpg",
    alt: "Barcelona rooftops in late-day light",
  },
  "moving-to-madrid": {
    src: "/images/madrid-city.jpg",
    alt: "A leafy Madrid street in the evening",
  },
  "guardianship-for-parents": {
    src: "/images/madrid-arrival.jpg",
    alt: "A student crossing a sunlit plaza in Madrid",
  },
};

function topicFromSearch(search: string) {
  const choice = new URLSearchParams(search).get("topic") || "";
  return hubTopicCards.some((item) => item.key === choice) ? choice : "";
}

export function HubPage({ search }: { search: string }) {
  const [topic, setTopic] = useState(() => topicFromSearch(search));

  useEffect(() => {
    setTopic(topicFromSearch(search));
  }, [search]);

  const filtered = Boolean(topic);
  const visible = useMemo(
    () => guides.filter((guide) => !topic || guide.topicKeys.includes(topic)),
    [topic],
  );

  useEffect(() => {
    applySeo(filtered ? { ...hubSeo, robots: "noindex,follow" } : hubSeo);
  }, [filtered]);

  return (
    <main id="t2s-content" tabIndex={-1} data-t2s-hub>
      <PageHero label={hubCopy.label} title={hubCopy.title} text={hubCopy.text} />

      <section className={`${section} bg-sand`}>
        <div className={wrap}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className={`${heading} mb-0`} id="t2s-all-guides" tabIndex={-1}>
              {hubCopy.all}
            </h2>
            <p className={filtered ? "m-0" : "hidden"} data-clear hidden={!filtered}>
              <a className="text-sm font-bold underline underline-offset-[0.16em]" href="/student-hub/">
                {hubCopy.clear}
              </a>
            </p>
          </div>

          <nav className="hub-topics mb-8" aria-label="Guide topics">
            {hubTopicCards.map((item) => {
              const current = topic === item.key;
              return (
                <a
                  className={`hub-topic snap-start ${current ? "bg-ink text-white" : "bg-gold text-white hover:underline hover:underline-offset-[0.18em]"}`}
                  data-topic={item.key}
                  href={item.href}
                  aria-current={current ? "true" : undefined}
                  key={item.key}
                >
                  {item.title}
                </a>
              );
            })}
          </nav>

          <p className={visible.length ? "hidden" : "mb-6"} role="status" data-none hidden={visible.length > 0}>
            {hubCopy.none}
          </p>
          <div className="grid grid-cols-3 gap-4 max-desk:grid-cols-2 max-md:grid-cols-1">
            {guides.map((guide) => (
              <PostCard key={guide.slug} guide={guide} hidden={!visible.includes(guide)} />
            ))}
          </div>

          <div className="mt-20 max-desk:mt-14" data-featured>
            <h2 className={heading}>{hubCopy.featured}</h2>
            <div className="grid grid-cols-3 gap-4 max-desk:grid-cols-2 max-md:grid-cols-1">
              {featuredGuides.map((guide) => (
                <PostCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`relative overflow-hidden ${section} bg-ink text-white`} data-no-reveal>
        <img
          src="/images/barcelona-city.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative z-10 mx-auto max-w-[820px] px-10 text-center max-desk:px-6 max-md:px-5">
          <h2 className="mx-auto mb-4 max-w-[16ch] font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] font-normal">
            {hubCopy.closerTitle}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed">{hubCopy.closerText}</p>
          <a className={btnGold} href={hubCopy.closer.href}>
            {hubCopy.closer.label}
          </a>
        </div>
      </section>
    </main>
  );
}

function PostCard({ guide, hidden = false }: { guide: Guide; hidden?: boolean }) {
  const href = `/student-hub/${guide.slug}/`;
  const topic = guide.topics[0]?.label ?? "";
  const media = mediaBySlug[guide.slug];

  return (
    <article
      className={hidden ? "hidden" : "h-full"}
      data-guide-topics={guide.topicKeys.join(" ")}
      data-guide-body={guide.body}
      hidden={hidden}
    >
      <a className="hub-card relative flex h-full min-h-[280px] overflow-hidden rounded-[20px] bg-white text-ink no-underline" href={href}>
        {media ? <img src={media.src} alt="" className="hub-card-media absolute inset-0 h-full w-full object-cover" /> : null}
        <span className="hub-card-shade absolute inset-0 bg-ink/55" />
        <span className="relative z-10 flex min-h-[280px] w-full flex-col p-6">
          <span className="text-[10px] font-bold tracking-[0.1em] whitespace-nowrap uppercase">{topic}</span>
          <span className="mt-3 font-serif text-[24px] leading-[1.15] font-normal">{guide.title}</span>
          <span className="mt-auto flex items-end justify-between gap-3 pt-8 text-sm">
            <span>Read Guide</span>
            <span>{guide.byline}</span>
          </span>
        </span>
      </a>
    </article>
  );
}

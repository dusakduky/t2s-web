import { formatGuideDate, type Guide } from "../content/hub";

export const guideMedia: Record<string, { src: string; alt: string }> = {
  "nie-vs-tie": {
    src: "/images/guide-nie-vs-tie.jpg",
    alt: "A student reviewing paperwork with a laptop and passport at an outdoor table",
  },
  "student-accommodation-spain": {
    src: "/images/guide-student-accommodation.jpg",
    alt: "A student holding apartment keys in a sunlit rental flat",
  },
  empadronamiento: {
    src: "/images/guide-empadronamiento.jpg",
    alt: "A student handing documents to staff at a municipal office counter",
  },
  "moving-to-barcelona": {
    src: "/images/guide-moving-barcelona.jpg",
    alt: "A student with a suitcase checking a map on a palm-lined Barcelona street",
  },
  "moving-to-madrid": {
    src: "/images/guide-moving-madrid.jpg",
    alt: "A student with a suitcase on a sunny Madrid street by a Metro entrance",
  },
  "guardianship-for-parents": {
    src: "/images/guide-guardianship-parents.jpg",
    alt: "A parent and student meeting an advisor at a courtyard table",
  },
};

export function GuideCard({ guide, hidden = false }: { guide: Guide; hidden?: boolean }) {
  const href = `/student-hub/${guide.slug}/`;
  const topic = guide.topics[0]?.label ?? "";
  const media = guideMedia[guide.slug];

  return (
    <article
      className={hidden ? "hidden" : "h-full"}
      data-guide-topics={guide.topicKeys.join(" ")}
      data-guide-body={guide.body}
      hidden={hidden}
    >
      <a className="hub-card relative flex h-full min-h-[360px] overflow-hidden rounded-[20px] bg-white text-ink no-underline" href={href}>
        {media ? <img src={media.src} alt="" className="hub-card-media absolute inset-0 h-full w-full object-cover" /> : null}
        <span className="hub-card-shade absolute inset-0 bg-ink/55" />
        <span className="relative z-10 flex min-h-[360px] w-full flex-col p-6">
          <span className="text-[10px] font-bold tracking-[0.1em] whitespace-nowrap uppercase">{topic}</span>
          <span className="mt-3 font-serif text-[24px] leading-[1.15] font-normal">{guide.title}</span>
          <span className="mt-auto flex items-end justify-between gap-3 pt-8 text-sm">
            <span>Read Guide</span>
            <time dateTime={guide.published}>{formatGuideDate(guide.published)}</time>
          </span>
        </span>
      </a>
    </article>
  );
}

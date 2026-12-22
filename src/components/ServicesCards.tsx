import { servicesIndex } from "../content/services";
import { btnNavy, card, cardLink, section, wrap } from "../lib/ui";

export function ServicesCards({ title }: { title?: string }) {
  return (
    <section className={`${section} bg-sand`}>
      <div className={wrap}>
        {title ? (
          <h2 className="mx-auto mb-8 max-w-[14em] text-center font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15]">
            {title}
          </h2>
        ) : null}
        <div className="grid grid-cols-3 items-stretch gap-4 max-desk:grid-cols-1">
          {servicesIndex.cards.map((cardItem, index) => {
            const media = servicesIndex.cardMedia[index];
            return (
              <article className={`${card} min-h-[70vh] items-center justify-between px-6 pt-8 pb-7 text-center`} key={cardItem.href}>
                <h3 className="text-xl leading-snug font-bold">
                  <a className={cardLink} href={cardItem.href}>
                    {cardItem.title}
                  </a>
                </h3>
                {media ? (
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="h-[36vh] w-[26vh] rounded-full object-cover"
                    style={media.position ? { objectPosition: media.position } : undefined}
                  />
                ) : null}
                <p className="max-w-[28ch] text-base leading-relaxed">{cardItem.text}</p>
                <a className={`${btnNavy} mt-1`} href={cardItem.href}>
                  Explore
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

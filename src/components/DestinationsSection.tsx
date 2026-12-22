import { destinations, destinationsIntro } from "../content/home";
import { btnNavy, card, cardLink, section, wrap } from "../lib/ui";

export function DestinationsSection({ title = destinationsIntro }: { title?: string }) {
  return (
    <section className={`${section} bg-sand`} data-no-reveal>
      <div className={wrap}>
        <h2 className="mx-auto mb-8 max-w-[11em] text-center font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15]">
          {title}
        </h2>
        <div className="grid grid-cols-1 items-stretch gap-3 desk:grid-cols-3 desk:gap-4">
          {destinations.map((place, index) => (
            <div className={index === 1 ? "desk:pt-40" : index === 2 ? "desk:pt-80" : ""} key={place.href}>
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

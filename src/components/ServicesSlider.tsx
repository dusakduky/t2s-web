import { useCallback, useEffect, useRef, useState } from "react";
import { services, servicesIntro } from "../content/home";
import { servicesIndex } from "../content/services";
import { useSliderSwipe } from "../lib/useSliderSwipe";
import { heading, wrap } from "../lib/ui";

const DESK = "(min-width: 1120px)";
const TABLET = "(min-width: 768px)";

function visibleCount() {
  if (window.matchMedia(DESK).matches) return 4;
  if (window.matchMedia(TABLET).matches) return 3;
  return 1;
}

function hasFineHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function ServicesSlider() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nodes = [headingRef.current, trackRef.current].filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const clamp = () => setIndex((current) => Math.min(current, services.length - visibleCount()));
    const desktop = window.matchMedia(DESK);
    const tablet = window.matchMedia(TABLET);
    desktop.addEventListener("change", clamp);
    tablet.addEventListener("change", clamp);
    return () => {
      desktop.removeEventListener("change", clamp);
      tablet.removeEventListener("change", clamp);
    };
  }, []);

  const atStart = index <= 0;
  const atEnd = index >= services.length - (typeof window === "undefined" ? 4 : visibleCount());

  const goPrev = useCallback(() => setIndex((current) => Math.max(0, current - 1)), []);
  const goNext = useCallback(
    () => setIndex((current) => Math.min(services.length - visibleCount(), current + 1)),
    [],
  );
  const { swipeProps } = useSliderSwipe(goPrev, goNext);
  const { className: swipeClass, ...swipeHandlers } = swipeProps;

  return (
    <section className="bg-paper pt-28 pb-16 max-desk:pt-20 max-desk:pb-12 max-md:pt-16 max-md:pb-10" data-no-reveal>
      <div className={wrap}>
        <h2
          ref={headingRef}
          className={`${heading} mx-auto max-w-none text-center whitespace-pre-line transition duration-700 motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {servicesIntro.replace(" for ", "\nfor ")}
        </h2>
      </div>

      <div
        ref={trackRef}
        className={`transition duration-700 motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className={`slider-clip w-full px-4 md:px-6 ${swipeClass}`} {...swipeHandlers}>
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none [--slide:100%] md:[--slide:33.333%] desk:[--slide:25%]"
            style={{ transform: `translateX(calc(-1 * ${index} * var(--slide)))` }}
          >
            {services.map((service, slide) => {
              const media = servicesIndex.cardMedia[slide];
              return (
              <div key={service.href} className="w-[var(--slide)] shrink-0 px-1.5 md:px-2">
                <div
                  className="w-full cursor-pointer [perspective:900px]"
                  onMouseEnter={() => {
                    if (hasFineHover()) setFlipped(slide);
                  }}
                  onMouseLeave={() => {
                    if (hasFineHover()) setFlipped(null);
                  }}
                  onFocus={(event) => {
                    if (event.target.matches(":focus-visible")) setFlipped(slide);
                  }}
                  onBlur={() => setFlipped((current) => (current === slide ? null : current))}
                  onClick={() => {
                    if (hasFineHover()) return;
                    setFlipped((current) => (current === slide ? null : slide));
                  }}
                >
                  <div className={`flip-inner ${flipped === slide ? "is-flipped" : ""}`}>
                    <div className="flip-face flex w-full flex-col items-start justify-between overflow-hidden bg-ink p-5 text-white md:p-6">
                      {media ? (
                        <>
                          <img
                            src={media.src}
                            alt=""
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                            style={media.position ? { objectPosition: media.position } : undefined}
                            aria-hidden
                          />
                          <span
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-ink/70 to-transparent"
                            aria-hidden
                          />
                        </>
                      ) : null}
                      <span className="relative grid size-11 place-items-center rounded-full bg-gold shadow-[0_8px_20px_rgba(31,42,68,0.2)]">
                        <ServiceIcon name={service.href} className="text-white" />
                      </span>
                      <h3 className="relative m-0 w-full min-w-0 font-serif text-[22px] leading-[1.15] font-normal text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
                        {service.title}
                      </h3>
                    </div>
                    <div className="flip-face flip-back flex w-full flex-col items-start justify-between bg-ink p-5 text-white md:p-6">
                      <p className="m-0 w-full min-w-0 text-[15px] leading-snug">{service.text}</p>
                      <a
                        href={service.href}
                        className="flex w-full min-w-0 items-center gap-3 text-sm text-white no-underline"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <span className="grid size-8 place-items-center rounded-full bg-gold text-ink">
                          <Arrow />
                        </span>
                        <span>{service.title}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>

        <div className={`${wrap} mt-10 flex items-center justify-center gap-3 md:mt-16`}>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/20 bg-transparent text-ink transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
            aria-label="Previous slide"
            onClick={goPrev}
            disabled={atStart}
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/20 bg-transparent text-ink transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
            aria-label="Next slide"
            onClick={goNext}
            disabled={atEnd}
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ name, className = "text-ink" }: { name: string; className?: string }) {
  const common = `size-7 ${className}`.trim();
  if (name.includes("accommodation")) return <Home className={common} />;
  if (name.includes("immigration")) return <Document className={common} />;
  if (name.includes("family")) return <People className={common} />;
  if (name.includes("remote")) return <Pin className={common} />;
  if (name.includes("guardianship")) return <Shield className={common} />;
  return <Suitcase className={common} />;
}

function Suitcase({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M9 7.2V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.6" strokeLinecap="round" />
      <rect x="5" y="7.2" width="14" height="12.3" rx="2" />
      <path d="M5 12.5h14" />
    </svg>
  );
}

function Home({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M4 11.5 12 5l8 6.5V20H4z" strokeLinejoin="round" />
    </svg>
  );
}

function Document({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M7 3.5h7l4 4V20.5H7z" strokeLinejoin="round" />
      <path d="M14 3.5V8h4.5M9 12h6M9 16h6" />
    </svg>
  );
}

function People({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="9" cy="9" r="2.2" />
      <circle cx="16" cy="10" r="1.8" />
      <path d="M4.5 18.5c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6M14 15c1.4-.2 2.8.4 3.6 2" strokeLinecap="round" />
    </svg>
  );
}

function Pin({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="1.6" />
    </svg>
  );
}

function Shield({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M12 3.5 19 6.5v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5z" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M3 7h8M8 3.5 11.5 7 8 10.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  const d = direction === "left" ? "M9 3.5 4.5 8 9 12.5" : "M5 3.5 9.5 8 5 12.5";
  return (
    <svg width="16" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

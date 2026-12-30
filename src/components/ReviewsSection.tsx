import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { reviews, reviewsIntro, reviewsLabel } from "../content/home";
import { useSliderSwipe } from "../lib/useSliderSwipe";
import { kicker, wrap } from "../lib/ui";

export function ReviewsSection() {
  const clipRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [metrics, setMetrics] = useState({ step: 0, extra: 0, maxIndex: 0 });

  useLayoutEffect(() => {
    const clip = clipRef.current;
    const track = trackRef.current;
    if (!clip || !track) return;

    const measure = () => {
      const card = track.children[0] as HTMLElement | undefined;
      if (!card) {
        setMetrics({ step: 0, extra: 0, maxIndex: 0 });
        return;
      }
      const step = card.getBoundingClientRect().width;
      if (step <= 0) return;
      const styles = getComputedStyle(clip);
      const visible =
        clip.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      const extra = Math.max(0, track.scrollWidth - visible);
      setMetrics({
        step,
        extra,
        maxIndex: Math.max(0, Math.round(extra / step)),
      });
    };

    measure();
    const frame = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(clip);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { step, extra, maxIndex } = metrics;
  const slide = Math.min(index, maxIndex);
  const offset = slide >= maxIndex && extra > 0 ? extra : slide * step;
  const atStart = slide <= 0;
  const atEnd = maxIndex > 0 && slide >= maxIndex;

  const goPrev = useCallback(() => setIndex((current) => Math.max(0, current - 1)), []);
  const goNext = useCallback(
    () => setIndex((current) => Math.min(maxIndex, current + 1)),
    [maxIndex],
  );
  const { swipeProps } = useSliderSwipe(goPrev, goNext);
  const { className: swipeClass, ...swipeHandlers } = swipeProps;

  return (
    <section
      id="reviews"
      className="bg-paper pt-28 pb-16 max-desk:pt-20 max-desk:pb-12 max-md:pt-16 max-md:pb-10"
      data-no-reveal
    >
      <div className={wrap}>
        <div className="mx-auto max-w-[40rem] text-center">
          <p className={kicker}>{reviewsLabel}</p>
          <h2 className="mx-auto whitespace-pre-line font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15]">
            {reviewsIntro}
          </h2>
        </div>
      </div>

      <div className="mt-12 max-md:mt-8">
        <div
          ref={clipRef}
          className={`slider-clip w-full px-5 md:px-10 ${swipeClass}`}
          {...swipeHandlers}
        >
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none [--slide:100%] md:[--slide:42%] desk:[--slide:26%]"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {reviews.map((review) => (
              <div key={review.name} className="w-[var(--slide)] shrink-0 px-1.5 md:px-2.5">
                <article className="flex h-full min-h-[280px] flex-col rounded-[20px] bg-white p-7 shadow-[0_18px_40px_rgba(31,42,68,0.07)] md:min-h-[320px] md:p-8">
                  <span className="font-serif text-[52px] leading-none text-gold" aria-hidden="true">
                    “
                  </span>
                  <p className="mt-4 m-0 flex-1 text-[15px] leading-relaxed">{review.text}</p>
                  <div className="mt-8">
                    <p className="m-0 text-sm font-bold leading-tight">{review.name}</p>
                    <p className="mt-0.5 mb-0 text-[10px] font-bold tracking-[0.14em] text-ink/45 uppercase">
                      Google review
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className={`${wrap} mt-10 flex items-center justify-center gap-3 md:mt-16`}>
          <ArrowButton direction="left" disabled={atStart} onClick={goPrev} />
          <ArrowButton direction="right" disabled={atEnd} onClick={goNext} />
        </div>
      </div>
    </section>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="grid size-11 place-items-center rounded-full border border-ink/20 bg-transparent text-ink transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-35"
      aria-label={direction === "left" ? "Previous review" : "Next review"}
      onClick={onClick}
      disabled={disabled}
    >
      <Chevron direction={direction} />
    </button>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  const d = direction === "left" ? "M9 3.5 4.5 8 9 12.5" : "M5 3.5 9.5 8 5 12.5";
  return (
    <svg width="16" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

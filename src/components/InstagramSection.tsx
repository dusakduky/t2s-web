import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { reels, reelsCta, reelsIntro, reelsLabel } from "../content/home";
import { useSliderSwipe } from "../lib/useSliderSwipe";
import { btnGhost, kicker, wrap } from "../lib/ui";

export function InstagramSection() {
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
      id="instagram"
      className="bg-paper pt-16 pb-28 max-desk:pt-12 max-desk:pb-20 max-md:pt-10 max-md:pb-16"
      data-no-reveal
    >
      <div className={wrap}>
        <div className="mx-auto max-w-[40rem] text-center">
          <p className={kicker}>{reelsLabel}</p>
          <h2 className="mx-auto whitespace-pre-line font-serif text-[clamp(32px,4vw,48px)] font-normal leading-[1.15]">
            {reelsIntro}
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
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none [--slide:72%] md:[--slide:38%] desk:[--slide:22%]"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {reels.map((reel) => (
              <div key={reel.href} className="w-[var(--slide)] shrink-0 px-1.5 md:px-2.5">
                <a
                  className="group block text-ink no-underline"
                  href={reel.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Watch ${reel.caption} on Instagram`}
                >
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-[20px]">
                    <img src={reel.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-ink/25 transition group-hover:bg-ink/35" />
                    <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink shadow-[0_10px_24px_rgba(31,42,68,0.25)] md:size-14">
                      <PlayIcon />
                    </span>
                  </span>
                  <span className="mt-3 block md:mt-4">
                    <span className="block font-serif text-[18px] leading-[1.15] md:text-[22px]">{reel.caption}</span>
                    <span className="mt-1 block text-[10px] font-bold tracking-[0.14em] text-ink/45 uppercase">
                      Watch on Instagram
                    </span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className={`${wrap} mt-10 flex flex-col items-center gap-6 md:mt-16`}>
          <div className="flex items-center justify-center gap-3">
            <ArrowButton direction="left" disabled={atStart} onClick={goPrev} />
            <ArrowButton direction="right" disabled={atEnd} onClick={goNext} />
          </div>
          <a className={btnGhost} href={reelsCta.href} target="_blank" rel="noreferrer">
            {reelsCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <path d="M6 3.8v10.4L15 9z" />
    </svg>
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
      aria-label={direction === "left" ? "Previous reel" : "Next reel"}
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

import { useEffect, useRef, useState } from "react";
import { guardian } from "../content/home";
import { actions, btnGhost, btnNavy, heading, lede, section, wrap } from "../lib/ui";

const slides = [
  {
    src: "/images/guardian-slide-meeting.jpg?v=5",
    alt: "A teacher helping teenage students with their homework",
  },
  {
    src: "/images/guardian-slide-walk.jpg?v=4",
    alt: "A teacher going through papers with two students",
  },
  {
    src: "/images/guardian-slide-campus.jpg?v=5",
    alt: "Parents and children at the kitchen table during schoolwork",
  },
  {
    src: "/images/guardian-slide-park.jpg?v=5",
    alt: "Barcelona from Park Güell, with the city and sea beyond",
  },
];

const AUTO_MS = 3200;
const SWIPE_PX = 48;

function GuardianSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const step = (delta: number) => {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className="relative h-[520px] touch-pan-y overflow-hidden rounded-[20px] max-md:h-[380px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        const end = event.changedTouches[0]?.clientX;
        if (start != null && end != null) {
          const delta = end - start;
          if (Math.abs(delta) >= SWIPE_PX) step(delta < 0 ? 1 : -1);
        }
        setPaused(false);
      }}
      onTouchCancel={() => {
        touchStartX.current = null;
        setPaused(false);
      }}
    >
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slideIndex === index ? slide.alt : ""}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
            className={`h-2.5 w-2.5 rounded-full ${slideIndex === index ? "bg-white" : "bg-white/45"}`}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </div>
  );
}

export function GuardianSection() {
  return (
    <section className={section}>
      <div className={wrap}>
        <div className="grid grid-cols-2 items-center gap-x-16 gap-y-12 max-desk:grid-cols-1">
          <div className="max-w-[36rem]">
            <h2 className={heading}>{guardian.title}</h2>
            <p className={lede}>{guardian.text}</p>
            <div className={actions}>
              <a className={btnNavy} href={guardian.primary.href}>
                {guardian.primary.label}
              </a>
              <a className={btnGhost} href={guardian.secondary.href}>
                {guardian.secondary.label}
              </a>
            </div>
          </div>
          <GuardianSlideshow />
        </div>
      </div>
    </section>
  );
}

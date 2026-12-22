import { useEffect, useRef, useState } from "react";
import { closer, faqIntro, faqs } from "../content/home";
import { btnNavy, heading, section, wrap } from "../lib/ui";

export type FaqItem = { q: string; a: string };

export function FaqSection({
  intro = faqIntro,
  items = faqs,
  cta = closer.primary,
}: {
  intro?: string;
  items?: readonly FaqItem[];
  cta?: { href: string; label: string };
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [leftVisible, setLeftVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftEl = leftRef.current;
    if (!leftEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLeftVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(leftEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rightEl = rightRef.current;
    if (!rightEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRightVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(rightEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`${section} bg-paper`}>
      <div className={wrap}>
        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-12 max-desk:grid-cols-1">
          <div
            ref={leftRef}
            className={`flex max-w-[390px] flex-col items-start gap-6 transition duration-700 ease-out motion-reduce:transition-none max-desk:mx-auto max-desk:max-w-[520px] max-desk:items-center max-desk:text-center ${
              leftVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className={`${heading} mb-0`}>{intro}</h2>
            <div className="flex items-center justify-start">
              <a className={btnNavy} href={cta.href}>
                {cta.label}
              </a>
            </div>
          </div>

          <div
            ref={rightRef}
            className={`flex flex-col gap-4 transition duration-700 ease-out motion-reduce:transition-none ${
              rightVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {items.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `t2s-faq-${index}`;
              return (
                <div className="rounded-[20px] bg-sand px-10 py-8 max-md:p-6" key={faq.q}>
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-between gap-6 bg-transparent p-0 text-left text-ink"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="mr-6 text-lg leading-[1.2] font-semibold max-md:mr-4">{faq.q}</span>
                    <span className="relative flex size-10 shrink-0 items-center justify-center" aria-hidden="true">
                      <span className="h-0.5 w-[18px] rounded-sm bg-ink" />
                      <span
                        className={`absolute h-0.5 w-[18px] rounded-sm bg-ink transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-0" : "-rotate-90"
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen ? "max-h-[500px]" : "max-h-0"
                    }`}
                    id={panelId}
                  >
                    <p className="mt-0 mb-0 w-[90%] pt-4 pb-3 text-base leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

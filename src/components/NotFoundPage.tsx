import { notFound } from "../content/services";
import { applySeo } from "../lib/seo";
import { btnGhost, btnGold } from "../lib/ui";
import { useEffect } from "react";

export function NotFoundPage() {
  useEffect(() => {
    applySeo(notFound.seo);
  }, []);

  return (
    <main id="t2s-content" tabIndex={-1}>
      <section className="bg-paper pt-24 pb-28 max-md:pt-16 max-md:pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="mx-auto max-w-[16ch] font-serif text-[clamp(40px,6vw,72px)] leading-[0.98] font-normal">
            {notFound.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed">{notFound.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {notFound.actions.map((action, index) => (
              <a className={index === 0 ? btnGold : btnGhost} href={action.href} key={action.href}>
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

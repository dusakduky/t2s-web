import type { Cta } from "../content/services";
import { btnGhost, btnGold } from "../lib/ui";
import { MediaSlot } from "./MediaSlot";

type PageHeroProps = {
  label: string;
  title: string;
  text: string;
  primary?: Cta;
  secondary?: Cta;
  image?: {
    src: string;
    alt: string;
    slot: string;
    ratio?: "4 / 3" | "3 / 2" | "4 / 5" | "9 / 16" | "1 / 1" | "16 / 9";
    position?: string;
  };
};

export function PageHero({ label, title, text, primary, secondary, image }: PageHeroProps) {
  return (
    <section className="overflow-hidden bg-paper pt-24 max-md:pt-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-6 text-[12px] leading-snug font-bold tracking-[0.22em] text-ink uppercase">{label}</p>
        <h1 className="mx-auto max-w-[18ch] font-serif text-[clamp(40px,6vw,72px)] leading-[0.98] font-normal">{title}</h1>
        {text ? <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed">{text}</p> : null}
        {primary || secondary ? (
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {primary ? (
              <a className={btnGold} href={primary.href}>
                {primary.label}
              </a>
            ) : null}
            {secondary ? (
              <a className={btnGhost} href={secondary.href}>
                {secondary.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      {image ? (
        <div className="mx-auto mt-16 max-w-[920px] px-6 pb-8 max-md:mt-10">
          <MediaSlot
            slot={image.slot}
            ratio={image.ratio ?? "3 / 2"}
            src={image.src}
            alt={image.alt}
            position={image.position}
          />
        </div>
      ) : (
        <div className="h-16 max-md:h-10" />
      )}
    </section>
  );
}

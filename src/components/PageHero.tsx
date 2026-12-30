import type { Cta } from "../content/services";
import { btnGhost, btnGold, kicker, wrap } from "../lib/ui";
import { MediaSlot } from "./MediaSlot";

type PageHeroProps = {
  label: string;
  title: string;
  text: string;
  primary?: Cta;
  secondary?: Cta;
  layout?: "stack" | "split";
  image?: {
    src: string;
    alt: string;
    slot: string;
    ratio?: "4 / 3" | "3 / 2" | "4 / 5" | "3 / 4" | "9 / 16" | "1 / 1" | "16 / 9";
    position?: string;
  };
};

const portraitRatios = new Set(["4 / 5", "3 / 4", "9 / 16", "1 / 1"]);

export function PageHero({ label, title, text, primary, secondary, image, layout = "stack" }: PageHeroProps) {
  const portrait = image?.ratio ? portraitRatios.has(image.ratio) : false;
  const split = layout === "split" && Boolean(image);

  const copy = (
    <>
      <p className={kicker}>{label}</p>
      <h1
        className={`${split ? "max-md:mx-auto" : "mx-auto"} max-w-[18ch] font-serif text-[clamp(40px,6vw,72px)] leading-[0.98] font-normal`}
      >
        {title}
      </h1>
      {text ? (
        <p className={`${split ? "max-md:mx-auto" : "mx-auto"} mt-6 max-w-xl text-base leading-relaxed`}>{text}</p>
      ) : null}
      {primary || secondary ? (
        <div
          className={`mt-8 flex flex-wrap gap-2.5 ${split ? "justify-start max-md:justify-center" : "justify-center"}`}
        >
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
    </>
  );

  if (split && image) {
    return (
      <section className="overflow-hidden bg-paper pt-24 pb-16 max-md:pt-16 max-md:pb-10">
        <div className={`${wrap} grid grid-cols-2 items-center gap-x-16 gap-y-10 max-desk:grid-cols-1`}>
          <div className="flex flex-col justify-center text-left max-md:items-center max-md:text-center">{copy}</div>
          <div className={portrait ? "mx-auto w-full max-w-[520px] max-desk:max-w-[540px]" : "w-full"}>
            <MediaSlot
              slot={image.slot}
              ratio={image.ratio ?? "3 / 2"}
              src={image.src}
              alt={image.alt}
              position={image.position}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-paper pt-24 max-md:pt-16">
      <div className="mx-auto max-w-3xl px-6 text-center">{copy}</div>
      {image ? (
        <div className={`mx-auto mt-16 px-6 pb-8 max-md:mt-10 ${portrait ? "max-w-[540px]" : "max-w-[920px]"}`}>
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

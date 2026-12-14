import { guardian } from "../content/home";
import { actions, btnGhost, btnNavy, heading, lede, section, wrap } from "../lib/ui";

const columnOne = [
  {
    src: "/images/barcelona-street-wide.jpg",
    alt: "A student with a suitcase on a quiet Barcelona street",
  },
  {
    src: "/images/student-room-wide.jpg",
    alt: "A sunlit student room with a desk by the window",
  },
  {
    src: "/images/madrid-elegance.jpg",
    alt: "A woman in a light coat on a sunlit Madrid street",
  },
];

const columnTwo = [
  {
    src: "/images/park-guell.jpg",
    alt: "A crowded path at Park Güell in Barcelona",
  },
  {
    src: "/images/barcelona-apartment-wide.jpg",
    alt: "A student unpacking in a sunlit Barcelona apartment",
  },
  {
    src: "/images/barcelona-city.jpg",
    alt: "Sunlit buildings in Barcelona",
  },
];

const frame = "h-[300px] w-full overflow-hidden rounded-[20px] max-md:h-[240px]";

function GalleryColumn({
  images,
  direction,
}: {
  images: { src: string; alt: string }[];
  direction: "down" | "up";
}) {
  const frames = [...images, ...images];

  return (
    <div
      className={`guardian-col flex w-[48%] flex-col gap-5 max-md:w-full ${direction === "down" ? "guardian-col-down" : "guardian-col-up max-md:hidden"}`}
    >
      {frames.map((image, index) => {
        const copy = index >= images.length;
        return (
          <div key={`${direction}-${copy ? "dup-" : ""}${image.src}`} className={`${frame} ${copy ? "guardian-col-dup" : ""}`}>
            <img src={image.src} alt={copy ? "" : image.alt} className="h-full w-full object-cover" />
          </div>
        );
      })}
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

          <div className="relative h-[640px] overflow-hidden max-md:h-[460px]">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-paper to-transparent" />
            <div className="flex items-start justify-between">
              <GalleryColumn images={columnOne} direction="down" />
              <GalleryColumn images={columnTwo} direction="up" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-linear-to-t from-paper to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

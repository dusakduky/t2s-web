import type { StepIcon, TextBlock } from "../content/services";
import { btnNavy, grid } from "../lib/ui";

const stepIconButton =
  "bg-ink text-white shadow-[0_10px_22px_rgba(31,42,68,0.16)] ring-1 ring-ink/10";

export function ServiceStepCards({
  sections,
  heading: Heading = "h2",
  iconClassName = stepIconButton,
  gridClassName = grid,
  cardClassName = "flex min-h-[280px] flex-col rounded-[20px] border border-ink/10 bg-white p-7 shadow-[0_18px_40px_rgba(31,42,68,0.07)] max-md:min-h-0",
  headingClassName = "mt-6 text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink",
}: {
  sections: readonly TextBlock[];
  heading?: "h2" | "h3";
  iconClassName?: string;
  gridClassName?: string;
  cardClassName?: string;
  headingClassName?: string;
}) {
  return (
    <div className={gridClassName}>
      {sections.map((block, index) => (
        <article className={cardClassName} key={block.title}>
          <div className="flex items-center gap-3">
            <span
              className={`grid size-12 shrink-0 place-items-center rounded-full ${iconClassName}`}
            >
              <StepGlyph name={block.icon ?? fallbackIcon(index)} />
            </span>
            {block.tag ? (
              <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">
                {block.tag}
              </span>
            ) : null}
          </div>
          <Heading className={headingClassName}>{block.title}</Heading>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{block.text}</p>
          {block.cta ? (
            <div className="mt-auto pt-6">
              <a
                className={
                  block.featured
                    ? `${btnNavy} w-fit gap-1.5 px-4 py-2 text-[13px]`
                    : "inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-gold no-underline hover:underline hover:underline-offset-[0.16em]"
                }
                href={block.cta.href}
              >
                {block.cta.label}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function fallbackIcon(index: number): StepIcon {
  return (["campus", "list", "home"] as const)[index] ?? "check";
}

function StepGlyph({ name }: { name: StepIcon }) {
  const common = "size-5";
  if (name === "campus") return <Campus className={common} />;
  if (name === "list") return <List className={common} />;
  if (name === "home") return <Home className={common} />;
  if (name === "plane") return <Plane className={common} />;
  if (name === "pin") return <Pin className={common} />;
  if (name === "calendar") return <Calendar className={common} />;
  if (name === "docs") return <Docs className={common} />;
  if (name === "people") return <People className={common} />;
  if (name === "shield") return <Shield className={common} />;
  if (name === "alert") return <Alert className={common} />;
  return <Check className={common} />;
}

function Campus({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3.5 20V10.5L12 5l8.5 5.5V20" strokeLinejoin="round" />
      <path d="M8 20v-6h3v6M13 14h3v3" strokeLinejoin="round" />
      <circle cx="17.2" cy="8.2" r="3.1" />
      <path d="M17.2 6.7v1.6l1 .8" strokeLinecap="round" />
    </svg>
  );
}

function List({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="5" y="4" width="11" height="16" rx="1.6" />
      <path d="M8 8.5h5M8 12h5M8 15.5h3.5" strokeLinecap="round" />
      <circle cx="18" cy="16.5" r="3" />
      <path d="M18 15.2v1.5h1.2" strokeLinecap="round" />
    </svg>
  );
}

function Home({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3.8 11.2 12 4.8l8.2 6.4V20H3.8z" strokeLinejoin="round" />
      <path d="M10 20v-5.2h4V20" />
      <path d="M16.6 12.6c.9 0 1.6.7 1.6 1.6 0 .5-.2 1-.6 1.3l1.3 2.1h-1.5l-1.1-1.8h-.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Plane({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3.5 16.5 20 9.5 15.5 21l-2.3-5.2zM10.8 13.4 7 7.5l3.2 1.2" strokeLinejoin="round" />
    </svg>
  );
}

function Pin({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="1.6" />
    </svg>
  );
}

function Calendar({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M8 4v4M16 4v4M4 10h16" strokeLinecap="round" />
    </svg>
  );
}

function Docs({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M7 3.5h7l4 4V20.5H7z" strokeLinejoin="round" />
      <path d="M14 3.5V8h4.5M9 12h6M9 16h6" />
    </svg>
  );
}

function People({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="9" cy="9" r="2.2" />
      <circle cx="16" cy="10" r="1.8" />
      <path d="M4.5 18.5c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6M14 15c1.4-.2 2.8.4 3.6 2" strokeLinecap="round" />
    </svg>
  );
}

function Shield({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3.5 19 6.5v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5z" strokeLinejoin="round" />
    </svg>
  );
}

function Alert({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 4.5 20.5 19h-17z" strokeLinejoin="round" />
      <path d="M12 10v4.5M12 16.8v.2" strokeLinecap="round" />
    </svg>
  );
}

function Check({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="m8.5 12.2 2.4 2.4 4.6-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

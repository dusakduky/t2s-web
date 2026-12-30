import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { guides, services } from "../content/home";
import { hubTopics, serviceLinks } from "../lib/site";
import { btnGold, btnGhostLight, wrap } from "../lib/ui";

const DESKTOP = "(min-width: 1120px)";

const navLink =
  "flex min-h-20 items-center px-3.5 text-sm font-semibold text-white no-underline hover:text-sand max-desk:min-h-12 max-desk:px-0";
const caretButton =
  "grid h-20 w-8 place-items-center border-0 bg-transparent text-white max-desk:ml-auto max-desk:h-12 max-desk:w-10";
const megaPanel =
  "fixed inset-x-0 top-20 z-[890] bg-ink text-white max-desk:hidden invisible pointer-events-none";

function splitColumns<T>(items: readonly T[], count: number) {
  const size = Math.ceil(items.length / count);
  return Array.from({ length: count }, (_, index) => items.slice(index * size, (index + 1) * size));
}

function isDesk() {
  return window.matchMedia(DESKTOP).matches;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [holdClosed, setHoldClosed] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const servicesId = useId();
  const hubId = useId();

  function closeMenus() {
    setOpen(false);
    setExpanded(null);
    setHoldClosed(true);
    const active = document.activeElement;
    if (active instanceof HTMLElement && headerRef.current?.contains(active)) active.blur();
  }

  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const sync = () => {
      if (media.matches) setOpen(false);
    };
    sync();
    const onPointer = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setExpanded(null);
        setHoldClosed(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setExpanded((current) => {
        if (current) return null;
        setOpen(false);
        return current;
      });
    };
    media.addEventListener("change", sync);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function toggleMenu() {
    setOpen((value) => {
      const next = !value;
      if (!next) setExpanded(null);
      return next;
    });
  }

  function onSubClick(id: string) {
    if (isDesk()) return;
    setExpanded((current) => (current === id ? null : id));
  }

  const serviceItems = serviceLinks.map((link) => {
    const match = services.find((service) => service.href === link.href);
    return { href: link.href, label: link.label, text: match?.text };
  });
  const hubCols = splitColumns(hubTopics, 3);

  return (
    <header
      className="sticky top-0 z-[900] bg-ink text-white [&_:focus-visible]:outline-white"
      ref={headerRef}
      onMouseLeave={() => setHoldClosed(false)}
      onClick={(event) => {
        const anchor = (event.target as Element | null)?.closest("a");
        const href = anchor?.getAttribute("href");
        if (!href || href.startsWith("#")) return;
        closeMenus();
      }}
    >
      <div className="mx-auto grid min-h-20 max-w-[1400px] grid-cols-[auto_1fr_auto] items-center px-10 max-desk:min-h-[72px] max-desk:grid-cols-[1fr_auto] max-desk:px-6 max-md:px-4">
        <a className="justify-self-start shrink-0 no-underline" href="/">
          <img src="/logo.png" alt="T2S Premium" className="h-11 w-auto max-desk:h-12" />
        </a>
        <nav
          id="t2s-nav"
          className={`flex items-center justify-center text-sm leading-snug font-semibold max-desk:absolute max-desk:inset-x-0 max-desk:top-full max-desk:m-0 max-desk:max-h-[calc(100dvh-72px)] max-desk:flex-col max-desk:items-stretch max-desk:overflow-auto max-desk:bg-ink max-desk:px-6 max-desk:pt-2 max-desk:pb-5 ${open ? "max-desk:flex" : "max-desk:hidden"}`}
          aria-label="Main navigation"
        >
          <NavGroup
            group="group/services"
            trigger={
              <>
                <a className={navLink} href="/services/">
                  Services
                </a>
                <button
                  type="button"
                  className={caretButton}
                  aria-label="Show services menu"
                  aria-controls={servicesId}
                  aria-expanded={expanded === servicesId}
                  onClick={() => onSubClick(servicesId)}
                >
                  <Caret />
                </button>
              </>
            }
            panel={
              <>
                <MobileList id={servicesId} hidden={expanded !== servicesId}>
                  {serviceItems.map((link) => (
                    <MobileItem key={link.href} href={link.href} label={link.label} />
                  ))}
                </MobileList>
                <div
                  className={`${megaPanel} ${
                    holdClosed
                      ? ""
                      : "desk:group-hover/services:visible desk:group-hover/services:pointer-events-auto desk:group-focus-within/services:visible desk:group-focus-within/services:pointer-events-auto"
                  }`}
                >
                  <div className={`${wrap} grid grid-cols-6 gap-4 py-12`}>
                    {serviceItems.map((link, index) => (
                      <MegaItem
                        key={link.href}
                        href={link.href}
                        label={link.label}
                        text={link.text}
                        boxed
                        className={index < 3 ? "col-span-2" : "col-span-3"}
                      />
                    ))}
                  </div>
                </div>
              </>
            }
          />
          <SimpleLink href="/packages/" label="Packages" />
          <SimpleLink href="/services/academic-guardianship/" label="Guardianship" />
          <SimpleLink href="/for-institutions/" label="For Institutions" />
          <NavGroup
            group="group/hub"
            trigger={
              <>
                <a className={navLink} href="/student-hub/">
                  Student Hub
                </a>
                <button
                  type="button"
                  className={caretButton}
                  aria-label="Show Student Hub menu"
                  aria-controls={hubId}
                  aria-expanded={expanded === hubId}
                  onClick={() => onSubClick(hubId)}
                >
                  <Caret />
                </button>
              </>
            }
            panel={
              <>
                <MobileList id={hubId} hidden={expanded !== hubId}>
                  {hubTopics.map((link) => (
                    <MobileItem key={link.href} href={link.href} label={link.label} />
                  ))}
                </MobileList>
                <div
                  className={`${megaPanel} ${
                    holdClosed
                      ? ""
                      : "desk:group-hover/hub:visible desk:group-hover/hub:pointer-events-auto desk:group-focus-within/hub:visible desk:group-focus-within/hub:pointer-events-auto"
                  }`}
                >
                  <div className={`${wrap} grid min-h-[220px] grid-cols-3 py-12`}>
                    {hubCols.map((column, index) => (
                      <MegaColumn key={column[0]?.href ?? index} index={index}>
                        {column.map((link) => (
                          <MegaItem key={link.href} href={link.href} label={link.label} />
                        ))}
                        {index === 0 ? (
                          <a className={`${btnGhostLight} mt-auto w-fit`} href={guides.more.href}>
                            {guides.more.label}
                          </a>
                        ) : null}
                      </MegaColumn>
                    ))}
                  </div>
                </div>
              </>
            }
          />
          <SimpleLink href="/about-us/" label="About Us" />
        </nav>
        <div className="flex items-center justify-end justify-self-end gap-2.5">
          <a
            className={`${btnGold} shrink-0 max-desk:min-h-9 max-desk:px-3.5 max-desk:py-1.5 max-desk:text-[13px] max-desk:whitespace-nowrap`}
            href="/get-a-quote/"
          >
            Get a Quote
          </a>
          <button
            type="button"
            id="t2s-menu"
            className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-transparent text-gold max-desk:inline-flex"
            aria-controls="t2s-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
            {open ? <MenuCloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

function NavGroup({ group, trigger, panel }: { group: string; trigger: ReactNode; panel: ReactNode }) {
  return (
    <div
      className={`relative flex items-center max-desk:flex-wrap max-desk:justify-between max-desk:border-t max-desk:border-sand/15 ${group}`}
    >
      <div className="flex items-center max-desk:w-full">{trigger}</div>
      {panel}
    </div>
  );
}

function SimpleLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="relative flex items-center max-desk:border-t max-desk:border-sand/15">
      <a className={navLink} href={href}>
        {label}
      </a>
    </div>
  );
}

function MegaColumn({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div
      className={`flex h-full flex-col gap-6 ${index === 0 ? "pr-10" : "border-l border-white/15 px-10"} ${index === 2 ? "pr-0" : ""}`}
    >
      {children}
    </div>
  );
}

function MegaItem({
  href,
  label,
  text,
  boxed,
  className = "",
}: {
  href: string;
  label: string;
  text?: string;
  boxed?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`group/item flex items-start gap-3 no-underline ${
        boxed ? "h-full border border-white/20 px-5 py-5" : ""
      } ${className}`}
      href={href}
    >
      <NavIcon href={href} />
      <span className="min-w-0">
        <span className="block text-[17px] font-semibold text-white group-hover/item:text-gold">{label}</span>
        {text ? <span className="mt-2 block text-[15px] leading-relaxed font-normal text-white/65">{text}</span> : null}
      </span>
    </a>
  );
}

function MobileList({
  id,
  hidden,
  children,
}: {
  id: string;
  hidden: boolean;
  children: ReactNode;
}) {
  return (
    <div id={id} className="hidden max-desk:block max-desk:w-full" hidden={hidden}>
      {children}
    </div>
  );
}

function MobileItem({ href, label }: { href: string; label: string }) {
  return (
    <a className={`${navLink} w-full gap-3`} href={href}>
      <NavIcon href={href} />
      {label}
    </a>
  );
}

function HamburgerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 5.5h10M4 9h10M4 12.5h10" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

function MenuCloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

function Caret() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 5.2 7 9l4-3.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function NavIcon({ href }: { href: string }) {
  const kind = iconKind(href);
  const sw = 1.2;
  const cap = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <span
      className={`mt-0.5 grid shrink-0 place-items-center text-gold max-desk:mt-0 ${kind === "plane" ? "size-[22px]" : "size-5"}`}
      aria-hidden="true"
    >
      <svg width={kind === "plane" ? 22 : 20} height={kind === "plane" ? 22 : 20} viewBox="0 0 24 24" fill="none">
        {kind === "plane" ? (
          <>
            <path
              d="M9 7.2V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.6"
              stroke="currentColor"
              strokeWidth={sw}
              {...cap}
            />
            <rect x="5" y="7.2" width="14" height="12.3" rx="2" stroke="currentColor" strokeWidth={sw} />
            <path d="M5 12.5h14" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
          </>
        ) : null}
        {kind === "home" ? (
          <path
            d="M4.5 11.5 12 5l7.5 6.5V19.5a.75.75 0 0 1-.75.75H15v-5.75h-6V20.25H5.25A.75.75 0 0 1 4.5 19.5v-8Z"
            stroke="currentColor"
            strokeWidth={sw}
            {...cap}
          />
        ) : null}
        {kind === "docs" ? (
          <>
            <path
              d="M7.25 3.75h6.9L19.25 9.85V19.25a.75.75 0 0 1-.75.75H7.25a.75.75 0 0 1-.75-.75V4.5a.75.75 0 0 1 .75-.75Z"
              stroke="currentColor"
              strokeWidth={sw}
              {...cap}
            />
            <path d="M14.25 4V9.25h5.25M9.25 13.25h6M9.25 16.75h4" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
          </>
        ) : null}
        {kind === "family" ? (
          <>
            <circle cx="9" cy="8" r="2.15" stroke="currentColor" strokeWidth={sw} />
            <circle cx="16" cy="9.2" r="1.85" stroke="currentColor" strokeWidth={sw} />
            <path
              d="M4.75 19.25c.35-2.75 2.15-4.5 4.1-4.5s3.75 1.75 4.1 4.5M13.35 14.75c1.45-.35 3.05.65 3.7 2.45"
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
            />
          </>
        ) : null}
        {kind === "remote" ? (
          <>
            <rect x="4.25" y="5.25" width="15.5" height="10.5" rx="1.5" stroke="currentColor" strokeWidth={sw} />
            <path d="M8.25 19.75h7.5M12 16v3.75" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
          </>
        ) : null}
        {kind === "life" ? (
          <>
            <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth={sw} />
            <path
              d="M12 3.75v2M12 18.25V20.25M3.75 12h2M18.25 12H20.25M6.1 6.1l1.4 1.4M16.5 16.5l1.4 1.4M18 6.1l-1.4 1.4M7.5 16.5l-1.4 1.4"
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
            />
          </>
        ) : null}
      </svg>
    </span>
  );
}

function iconKind(href: string) {
  if (href.includes("student-relocation") || href.includes("topic=moving")) return "plane";
  if (href.includes("accommodation") || href.includes("topic=accommodation")) return "home";
  if (href.includes("immigration") || href.includes("topic=paperwork")) return "docs";
  if (href.includes("family-support") || href.includes("topic=parents") || href.includes("guardianship")) return "family";
  if (href.includes("remote-relocation")) return "remote";
  if (href.includes("topic=life")) return "life";
  return "docs";
}

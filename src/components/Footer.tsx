import type { ReactNode } from "react";
import { closer } from "../content/home";
import { contacts } from "../lib/site";
import { btnGold, wrap } from "../lib/ui";
import { madridYear } from "../lib/period";

const exploreItems = [
  { href: "/services/", label: "Services" },
  { href: "/packages/", label: "Packages" },
  { href: "/services/academic-guardianship/", label: "Guardianship" },
  { href: "/for-institutions/", label: "For Institutions" },
];

const informationItems = [
  { href: "/about-us/", label: "About Us" },
  { href: "/student-hub/", label: "Student Hub" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
];

const socials = [
  { href: contacts.instagram, label: "Instagram" },
  { href: contacts.facebook, label: "Facebook" },
  { href: contacts.whatsapp, label: "WhatsApp" },
];

const label = "mb-5 text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase";
const bigLink =
  "block w-fit py-0.5 text-[clamp(18px,1.8vw,24px)] leading-[1.28] font-normal text-white no-underline hover:text-gold";
const metaLink = "text-[12px] font-semibold tracking-[0.14em] text-white/55 uppercase no-underline hover:text-white";
const footerRule = "border-t border-white/15";

export function Footer() {
  const year = madridYear();

  return (
    <footer className="bg-ink px-14 pt-20 pb-10 text-white max-desk:px-8 max-desk:pt-16 max-md:px-6 max-md:pb-[calc(104px+env(safe-area-inset-bottom))]">
      <div className={`${wrap} !px-0`}>
        <div className="flex flex-col items-center text-center">
          <a className="shrink-0 no-underline" href="/">
            <img src="/logo.png" alt="T2S Premium" className="h-20 w-auto max-md:h-16" />
          </a>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/70">{closer.text}</p>
          <a className={`${btnGold} mt-6`} href={closer.primary.href}>
            {closer.primary.label}
          </a>
        </div>

        <div className={`${footerRule} mt-12 pt-12 max-md:mt-10 max-md:pt-10`}>
          <div className="flex items-start justify-between gap-16 max-desk:flex-col max-desk:gap-14">
            <div className="flex gap-x-16 gap-y-10 max-md:flex-col">
              <section>
                <h2 className={label}>Explore</h2>
                {exploreItems.map((link) => (
                  <a className={bigLink} key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </section>
              <section>
                <h2 className={label}>Information</h2>
                {informationItems.map((link) => (
                  <a className={bigLink} key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </section>
            </div>
            <div className="grid w-full max-w-[480px] shrink-0 grid-cols-2 gap-x-12 gap-y-10 max-md:max-w-none">
              <ContactBlock title="Location">
                <span className="block font-semibold">{contacts.barcelona.label}</span>
                <span className="mt-1 block text-white/70">{contacts.barcelona.address}</span>
                <a className="mt-1 block" href={contacts.barcelona.tel}>
                  {contacts.barcelona.phone}
                </a>
                <span className="mt-5 block font-semibold">{contacts.madrid.label}</span>
                <span className="mt-1 block text-white/70">{contacts.madrid.address}</span>
                <a className="mt-1 block" href={contacts.madrid.tel}>
                  {contacts.madrid.phone}
                </a>
              </ContactBlock>
              <ContactBlock title="Social" align="end">
                {socials.map((link) => (
                  <a className="mt-1 block first:mt-0" key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </ContactBlock>
              <ContactBlock title="Email">
                <a href={contacts.mailto}>{contacts.email}</a>
              </ContactBlock>
            </div>
          </div>
        </div>

        <div
          className={`${footerRule} mt-16 flex flex-wrap items-center justify-between gap-4 pt-8 max-md:mt-12 max-md:flex-col max-md:items-start`}
        >
          <span className={metaLink} data-t2s-year>
            © {year} T2S Premium
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a className={metaLink} href="/privacy-policy/">
              Privacy Policy
            </a>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <button type="button" id="t2s-cookies" className={`${metaLink} border-0 bg-transparent p-0`}>
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactBlock({
  title,
  children,
  align,
}: {
  title: string;
  children: ReactNode;
  align?: "end";
}) {
  return (
    <section className={align === "end" ? "text-right" : ""}>
      <h2 className={label}>{title}</h2>
      <div className="text-[15px] leading-relaxed [&_a]:text-white [&_a]:no-underline [&_a]:hover:text-gold">{children}</div>
    </section>
  );
}
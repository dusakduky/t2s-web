import { closer } from "../content/home";
import { openCookieSettings } from "../lib/consent";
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
  { href: contacts.instagram, label: "Instagram", icon: InstagramIcon },
  { href: contacts.facebook, label: "Facebook", icon: FacebookIcon },
  { href: contacts.whatsapp, label: "WhatsApp", icon: WhatsAppIcon },
];

const heading = "mb-4 text-[12px] font-semibold tracking-[0.2em] text-gold uppercase";
const metaLink = "text-sm font-semibold tracking-[0.14em] text-white/70 uppercase no-underline hover:text-gold";
const footerRule = "border-t border-white/15";
const linkClass = "mt-1.5 block text-base leading-relaxed text-white no-underline hover:text-gold first:mt-0";

export function Footer() {
  const year = madridYear();

  return (
    <footer className="bg-ink px-14 pt-16 pb-10 text-white max-desk:px-8 max-desk:pt-12 max-md:px-6 max-md:pb-[calc(104px+env(safe-area-inset-bottom))]">
      <div className={`${wrap} !px-0`}>
        <div className="relative overflow-hidden rounded-[4px] border border-gold/30 px-8 py-12 max-md:px-5 max-md:py-10">
          <FrameCorners />
          <img
            src="/images/footer-barcelona.png"
            alt=""
            className="pointer-events-none absolute -bottom-2 -left-8 hidden h-[68%] w-auto max-w-[28%] object-contain object-left-bottom opacity-40 desk:block"
          />
          <img
            src="/images/footer-madrid.png"
            alt=""
            className="pointer-events-none absolute -right-8 -bottom-1 hidden h-[54%] w-auto max-w-[28%] object-contain object-right-bottom opacity-40 desk:block"
          />
          <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
            <a className="shrink-0 no-underline" href="/">
              <img src="/logo.png" alt="T2S Premium" className="h-16 w-auto max-md:h-14" />
            </a>
            <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-white/75">{closer.text}</p>
            <a className={`${btnGold} mt-6 gap-1.5`} href={closer.primary.href}>
              {closer.primary.label}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-4 gap-x-10 gap-y-12 max-desk:grid-cols-2 max-md:mt-12 max-md:grid-cols-1">
          <section>
            <FooterHeading>Explore</FooterHeading>
            {exploreItems.map((link) => (
              <a className={linkClass} key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </section>

          <section>
            <FooterHeading>Information</FooterHeading>
            {informationItems.map((link) => (
              <a className={linkClass} key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </section>

          <section>
            <FooterHeading>Location</FooterHeading>
            <Office
              city={contacts.barcelona.label}
              address={contacts.barcelona.address}
              phone={contacts.barcelona.phone}
              tel={contacts.barcelona.tel}
            />
            <Office
              className="mt-7"
              city={contacts.madrid.label}
              address={contacts.madrid.address}
              phone={contacts.madrid.phone}
              tel={contacts.madrid.tel}
            />
          </section>

          <section className="desk:text-right">
            <FooterHeading align="end">Email</FooterHeading>
            <a className="inline-flex items-center gap-2 text-base text-white no-underline hover:text-gold desk:justify-end" href={contacts.mailto}>
              <MailIcon />
              {contacts.email}
            </a>
            <div className="mt-10">
              <FooterHeading align="end">Social</FooterHeading>
              {socials.map((item) => (
                <a
                  className="mt-2 flex items-center gap-2 text-base text-white no-underline hover:text-gold first:mt-0 desk:justify-end"
                  key={item.href}
                  href={item.href}
                >
                  <item.icon />
                  {item.label}
                </a>
              ))}
            </div>
          </section>
        </div>

        <div className={`${footerRule} mt-14 flex flex-wrap items-center justify-between gap-4 pt-7 max-md:mt-12 max-md:flex-col max-md:items-start`}>
          <span className={metaLink} data-t2s-year>
            © {year} T2S Premium
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <a className={metaLink} href="/privacy-policy/">
              Privacy Policy
            </a>
            <button
              type="button"
              id="t2s-cookies"
              className={`${metaLink} cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-white`}
              onClick={openCookieSettings}
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children, align }: { children: string; align?: "end" }) {
  return (
    <h2 className={heading}>
      {children}
      <span className={`mt-2 block h-px w-8 bg-gold ${align === "end" ? "desk:ml-auto" : ""}`} aria-hidden="true" />
    </h2>
  );
}

function Office({
  city,
  address,
  phone,
  tel,
  className = "",
}: {
  city: string;
  address: string;
  phone: string;
  tel: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="m-0 text-base font-semibold text-gold">{city}</p>
      <p className="mt-2 mb-0 flex items-start gap-2 text-base leading-relaxed text-white/80">
        <PinIcon />
        <span>{address}</span>
      </p>
      <a className="mt-2 inline-flex items-center gap-2 text-base text-white no-underline hover:text-gold" href={tel}>
        <PhoneIcon />
        {phone}
      </a>
    </div>
  );
}

function FrameCorners() {
  const corner = "pointer-events-none absolute size-5 border-gold/35";
  return (
    <>
      <span className={`${corner} top-2 left-2 border-t border-l`} aria-hidden="true" />
      <span className={`${corner} top-2 right-2 border-t border-r`} aria-hidden="true" />
      <span className={`${corner} bottom-2 left-2 border-b border-l`} aria-hidden="true" />
      <span className={`${corner} right-2 bottom-2 border-r border-b`} aria-hidden="true" />
    </>
  );
}

function PinIcon() {
  return (
    <svg className="mt-0.5 size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="1.6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7.2 4.8h2.4l1.2 3-1.6 1.2a12 12 0 0 0 5.8 5.8l1.2-1.6 3 1.2v2.4c0 .8-.6 1.4-1.4 1.4C10.6 18.2 5.8 13.4 5.8 6.2c0-.8.6-1.4 1.4-1.4z" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="6" width="17" height="12" rx="1.6" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.6" cy="7.4" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 8.5h2.2V5.8H14c-2.2 0-3.8 1.6-3.8 3.8V12H8v2.8h2.2V20h3V14.8H16L16.6 12H13.2V9.8c0-.8.4-1.3 1.3-1.3z" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="size-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 4.5a7.5 7.5 0 0 0-6.4 11.3L4.5 19.5l3.8-1A7.5 7.5 0 1 0 12 4.5z" strokeLinejoin="round" />
      <path d="M9.2 9.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.2-.1.4 0 .6.4.7 1.1 1.4 1.9 1.8.2.1.4.1.6 0l.6-.4c.2-.1.4-.1.6 0l1.5.8c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.5.3-1.2.4-1.8.2-2.2-.6-4.2-2.4-5-4.6-.3-.7-.2-1.4.2-1.8z" />
    </svg>
  );
}

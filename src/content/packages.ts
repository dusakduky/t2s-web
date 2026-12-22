import { feesNote, julyPriceNote, packagePrice, packages as homePackages } from "./home";
import { pickPhase, type Phase } from "../lib/period";
import type { Seo } from "../lib/seo";
import type { Cta, TextBlock } from "./services";

export type PackageCardData = {
  id: string;
  href: string;
  quoteHref: string;
  quoteLabel: string;
  title: string;
  price?: { kind: "price" | "note"; value: string };
  featured?: boolean;
  text: string;
  items?: readonly string[];
};

export type PackageDetail = {
  slug: string;
  seo: Seo;
  label: string;
  title: string;
  intro?: string;
  kicker?: string;
  price?: { kind: "price" | "note"; value: string };
  hero: Cta;
  secondary?: Cta;
  items?: readonly string[];
  sections: readonly TextBlock[];
  note?: string;
  closer: readonly Cta[];
};

const origin = "https://t2spremium.eu";

export const packagesIndexSeo: Seo = {
  title: "Student Relocation Packages in Spain | T2S Premium",
  description:
    "Compare five levels of support for studying in Spain, from airport arrival and paperwork to housing, family updates and remote relocation planning.",
  canonical: `${origin}/packages/`,
};

export const packagesIndex = {
  label: "Packages",
  title: "Choose your level of support.",
  intro:
    "Start with what you’ve already arranged. If you have housing, compare the arrival and paperwork options. If you still need a home, start with Premium Relocation.",
  note: feesNote,
  closer: { href: "/services/#fees", label: "Explore Individual Services" },
};

const familyActive: PackageCardData = {
  id: "23",
  href: "/packages/family-first-semester/",
  quoteHref: "/get-a-quote/?service=family-first-semester",
  quoteLabel: "Request This Package",
  title: "Family First-Semester Support",
  price: { kind: "price", value: "€2,090" },
  text: "For families who want practical help with the move and regular updates during the first semester, from 1 September to 31 December 2026.",
  items: [
    "Room or student residence placement",
    "Administrative support",
    "Move-in support",
    "First-month support",
    "Structured family updates",
    "Two practical support appointments",
    "Priority response during the agreed service period",
  ],
};

const familyLater: PackageCardData = {
  id: "23",
  href: "/packages/family-first-semester/",
  quoteHref: "/get-a-quote/?service=family",
  quoteLabel: "Ask About Family Support",
  title: "Family First-Semester Support",
  text: "Tell us when your semester starts. We’ll confirm the available support, dates and fee for your intake.",
};

const remoteBase: PackageCardData = {
  id: "24",
  href: "/packages/remote-city-set-up/",
  quoteHref: "/get-a-quote/?service=remote-city-set-up",
  quoteLabel: "Request This Package",
  title: "Remote City Set-Up",
  price: { kind: "price", value: "€395" },
  text: "Moving to Valencia, Málaga, Sevilla or another Spanish city outside Barcelona and Madrid? Plan your next steps with our team online.",
  items: [
    "Housing and neighbourhood strategy",
    "A personalised administrative plan",
    "Two consultations",
    "Written support",
  ],
};

export function indexPackages(phase: Phase): PackageCardData[] {
  const core = homePackages.map((item) => {
    const price = packagePrice(phase, item.price);
    return {
      id: item.id,
      href: item.href,
      quoteHref: item.quoteHref,
      quoteLabel: "Request This Package",
      title: item.title,
      price,
      featured: item.featured,
      text: item.text,
      items: item.items,
    };
  });
  const family = phase === 0 ? familyActive : familyLater;
  const remote =
    phase === 2 ? { ...remoteBase, price: { kind: "note" as const, value: julyPriceNote } } : remoteBase;
  return [...core, family, remote];
}

export const finderCopy = {
  title: "Which package fits my move?",
  text: "Choose a destination and the kind of help you need. You can change your answers at any time.",
  destination: "Where are you moving?",
  support: "What support do you need?",
  submit: "Find My Package",
  empty: "Choose both options to continue.",
  result: "Your suggested option",
  destinations: [
    { value: "", label: "Select your destination" },
    { value: "bcn", label: "Barcelona" },
    { value: "mad", label: "Madrid" },
    { value: "other", label: "Other city in Spain" },
  ],
  supports: [
    { value: "", label: "Select support" },
    { value: "0", label: "Arrival and local essentials" },
    { value: "1", label: "Arrival and paperwork" },
    { value: "2", label: "Accommodation and a complete move" },
    { value: "3", label: "Family support" },
    { value: "4", label: "Academic guardianship for a student under 18" },
    { value: "5", label: "One individual service" },
  ],
};

export function finderKey(destination: string, support: string) {
  const index = Number(support);
  const map = destination === "other" ? [24, 24, 24, 24, "coverage", "remote"] : [20, 21, 22, 23, "guard", "fees"];
  return map[index];
}

export function guardianTemplate(phase: Phase) {
  return {
    title: "Academic Guardianship",
    text: "Professional local representation for international students under 18 in Barcelona and Madrid.",
    fee: pickPhase(phase, [
      "€820 through 31 December 2026. Up to €2,100 through June 2027. €280 for each required additional month.",
      "Up to €2,100 through June 2027. €280 for each required additional month.",
      "We’ll confirm the complete fee before signing.",
    ]),
    href: "/get-a-quote/?service=guardian",
    label: "Request a Guardianship Quote",
  };
}

export const coverageTemplate = {
  text: "Academic guardianship is available in Barcelona and Madrid only. Tell us about your situation so we can clarify the options.",
  href: "/get-a-quote/?service=general&city=other",
  label: "Ask About Coverage",
};

export const remoteTemplate = {
  text: "We offer remote planning for other Spanish cities. Local appointments and property visits are outside this service.",
  href: "/services/remote-relocation/",
  label: "Explore Remote Support",
};

export const feesTemplate = {
  href: "/services/#fees",
  label: "Explore Individual Services",
};

const welcomeItems = ["Pre-arrival planning", "Airport arrival", "Local essentials", "First-week support"];
const settleItems = [
  "Arrival support",
  "Bank account and insurance support",
  "Local registration support",
  "NIE or TIE preparation, as applicable",
];
const premiumItems = [
  "Room or student residence placement",
  "Administrative support",
  "Move-in support",
  "First-month support",
];
const familyItems = familyActive.items!;
const remoteItems = remoteBase.items!;

export function packageDetail(slug: string, phase: Phase): PackageDetail | null {
  switch (slug) {
    case "welcome-arrival":
      return {
        slug,
        seo: {
          title: "Welcome & Arrival in Spain | T2S Premium",
          description: "Already have somewhere to live? We’ll help you plan your arrival and organise your first week.",
          canonical: `${origin}/packages/welcome-arrival/`,
        },
        label: "Package",
        title: "Welcome & Arrival",
        intro: "Already have somewhere to live? We’ll help you plan your arrival and organise your first week.",
        price: packagePrice(phase, "€350"),
        hero: { href: "/get-a-quote/?service=welcome-arrival", label: "Request This Package" },
        secondary: { href: "/packages/", label: "Compare All Packages" },
        items: welcomeItems,
        sections: [
          {
            title: "What to tell us",
            text: "Send us your destination, arrival date and where you will be staying. We’ll agree the arrival arrangements before you travel.",
          },
          {
            title: "Have you found a home?",
            text: "If you still need accommodation, compare Premium Relocation or ask about a separate housing search.",
          },
        ],
        note: feesNote,
        closer: [
          { href: "/get-a-quote/?service=welcome-arrival", label: "Request This Package" },
          { href: "/services/student-accommodation/", label: "Get Accommodation Support" },
        ],
      };
    case "settle-admin":
      return {
        slug,
        seo: {
          title: "Settle & Admin in Spain | T2S Premium",
          description:
            "Have a place to live and need help with the paperwork? Combine arrival support with the practical steps of settling in.",
          canonical: `${origin}/packages/settle-admin/`,
        },
        label: "Package",
        title: "Settle & Admin",
        intro: "Have a place to live and need help with the paperwork? Combine arrival support with the practical steps of settling in.",
        price: packagePrice(phase, "€690"),
        hero: { href: "/get-a-quote/?service=settle-admin", label: "Request This Package" },
        secondary: { href: "/packages/", label: "Compare All Packages" },
        items: settleItems,
        sections: [
          {
            title: "What to tell us",
            text: "Tell us which steps you have already completed and which documents you need help preparing.",
          },
          {
            title: "Would you like someone to come with you?",
            text: "Ask us to include accompaniment in your quote. We’ll confirm availability and any extra cost before you book.",
          },
        ],
        note: feesNote,
        closer: [
          { href: "/get-a-quote/?service=settle-admin", label: "Request This Package" },
          { href: "/services/immigration-and-documents/", label: "Explore Document Services" },
        ],
      };
    case "premium-relocation":
      return {
        slug,
        seo: {
          title: "Premium Relocation in Spain | T2S Premium",
          description:
            "Get help finding a room or residence, moving in and managing the practical details of your first month.",
          canonical: `${origin}/packages/premium-relocation/`,
        },
        label: "Package",
        title: "Premium Relocation",
        intro: "Get help finding a room or residence, moving in and managing the practical details of your first month.",
        kicker: "Most complete package",
        price: packagePrice(phase, "€1,490"),
        hero: { href: "/get-a-quote/?service=premium-relocation", label: "Request This Package" },
        secondary: { href: "/packages/", label: "Compare All Packages" },
        items: premiumItems,
        sections: [
          {
            title: "What to tell us",
            text: "Tell us your campus, preferred move-in date and monthly housing budget. We’ll discuss your priorities and agree the search scope with you.",
          },
          {
            title: "Would you prefer a private apartment?",
            text: pickPhase(phase, [
              "Replace the included room or residence placement with a private apartment search for an additional €900. One applicant file is included. Each additional applicant file costs €250. Availability and landlord approval vary.",
              "",
              "Ask us to replace the included room or residence placement with a private apartment search. One applicant file is included. We’ll confirm the upgrade fee and the cost of any additional applicant files in your quote. Availability and landlord approval vary.",
            ]),
          },
        ],
        note: feesNote,
        closer: [
          { href: "/get-a-quote/?service=premium-relocation", label: "Request This Package" },
          { href: "/services/student-accommodation/", label: "Compare Housing Options" },
        ],
      };
    case "family-first-semester":
      if (phase === 0) {
        return {
          slug,
          seo: {
            title: "Family First-Semester Support in Spain | T2S Premium",
            description:
              "For families who want practical help with the move and regular updates during the first semester, from 1 September to 31 December 2026.",
            canonical: `${origin}/packages/family-first-semester/`,
          },
          label: "Package",
          title: "Family First-Semester Support",
          intro:
            "For families who want practical help with the move and regular updates during the first semester, from 1 September to 31 December 2026.",
          kicker: "Popular family choice",
          price: { kind: "price", value: "€2,090" },
          hero: { href: "/get-a-quote/?service=family-first-semester", label: "Request This Package" },
          secondary: { href: "/packages/", label: "Compare All Packages" },
          items: familyItems,
          sections: [
            {
              title: "What to tell us",
              text: "Tell us the student’s campus, planned arrival and who should receive updates. We’ll confirm the available support period before booking.",
            },
            {
              title: "How do family updates work?",
              text: "We agree the topics and recipients with the student. For adult students, we need their permission before sharing updates. Academic guardianship is a separate service.",
            },
          ],
          note: feesNote,
          closer: [
            { href: "/get-a-quote/?service=family-first-semester", label: "Request This Package" },
            { href: "/services/academic-guardianship/", label: "Explore Academic Guardianship" },
          ],
        };
      }
      return {
        slug,
        seo: {
          title: "Family First-Semester Support in Spain | T2S Premium",
          description: "Tell us when your semester starts. We’ll confirm the available support, dates and fee for your intake.",
          canonical: `${origin}/packages/family-first-semester/`,
        },
        label: "Package",
        title: "Family First-Semester Support",
        hero: { href: "/get-a-quote/?service=family", label: "Ask About Family Support" },
        sections: [
          {
            title: "Planning a future semester?",
            text: "Tell us when your semester starts. We’ll confirm the available support, dates and fee for your intake.",
          },
          {
            title: "How do family updates work?",
            text: "We agree the topics and recipients with the student. For adult students, we need their permission before sharing updates. Academic guardianship is a separate service.",
          },
        ],
        closer: [{ href: "/get-a-quote/?service=family", label: "Ask About Family Support" }],
      };
    case "remote-city-set-up":
      return {
        slug,
        seo: {
          title: "Remote City Set-Up in Spain | T2S Premium",
          description:
            "Moving to Valencia, Málaga, Sevilla or another Spanish city outside Barcelona and Madrid? Plan your next steps with our team online.",
          canonical: `${origin}/packages/remote-city-set-up/`,
        },
        label: "Package",
        title: "Remote City Set-Up",
        intro:
          "Moving to Valencia, Málaga, Sevilla or another Spanish city outside Barcelona and Madrid? Plan your next steps with our team online.",
        price: packagePrice(phase, "€395"),
        hero: { href: "/get-a-quote/?service=remote-city-set-up", label: "Request This Package" },
        secondary: { href: "/packages/", label: "Compare All Packages" },
        items: remoteItems,
        sections: [
          {
            title: "What to tell us",
            text: "Tell us where you’ll study, when you expect to arrive and what you’ve already arranged. We’ll focus the consultations on the decisions you still need to make.",
          },
          {
            title: "What can I arrange remotely?",
            text: "We’ll help you decide where to look and which practical steps to plan. You carry out local visits, appointments and the move itself.",
          },
        ],
        note: feesNote,
        closer: [
          { href: "/get-a-quote/?service=remote-city-set-up", label: "Request This Package" },
          { href: "/services/remote-relocation/", label: "Explore Remote Support" },
        ],
      };
    default:
      return null;
  }
}

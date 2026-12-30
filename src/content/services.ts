import { feesNote, julyPriceNote, packagePrice, services as serviceCards } from "./home";
import { pickPhase, type Phase } from "../lib/period";
import type { Seo } from "../lib/seo";

export type Cta = { href: string; label: string; secondary?: boolean };
export type FeeRow = { name: string; fee: string; href: string; aria: string };
export type StepIcon =
  | "campus"
  | "list"
  | "home"
  | "plane"
  | "pin"
  | "calendar"
  | "docs"
  | "people"
  | "shield"
  | "alert"
  | "check";
export type TextBlock = {
  title: string;
  text: string;
  tag?: string;
  icon?: StepIcon;
  cta?: Cta;
  featured?: boolean;
};
export type FeaturedPackage = {
  href: string;
  quoteHref: string;
  quoteLabel: string;
  title: string;
  price: string;
  text: string;
  items: readonly string[];
  featured: boolean;
};
export type ServiceFees = {
  id: string;
  title: string;
  intro: string;
  rows: readonly FeeRow[];
  note: string;
  showPrices: boolean;
};
export type ServiceDetail = {
  seo: Seo;
  label: string;
  title: string;
  intro: string;
  image?: {
    src: string;
    alt: string;
    slot: string;
    ratio?: "4 / 3" | "3 / 2" | "4 / 5" | "3 / 4" | "9 / 16" | "1 / 1" | "16 / 9";
    position?: string;
  };
  hero: Cta;
  sections: readonly TextBlock[];
  featured?: FeaturedPackage;
  fees?: ServiceFees;
  closer: readonly Cta[];
};

const quote = (name: string) => `Request a Quote for ${name}`;

export const indexFees: readonly FeeRow[] = [
  { name: "Consultation (45 minutes)", fee: "€95", href: "/get-a-quote/?service=consultation", aria: quote("Consultation (45 minutes)") },
  { name: "Airport arrival and transfer", fee: "€160", href: "/get-a-quote/?service=airport", aria: quote("Airport arrival and transfer") },
  { name: "Night or weekend arrival", fee: "€225", href: "/get-a-quote/?service=late-arrival", aria: quote("Night or weekend arrival") },
  { name: "Supervised minor handover", fee: "€295", href: "/get-a-quote/?service=minor-handover", aria: quote("Supervised minor handover") },
  { name: "First-day support", fee: "€175", href: "/get-a-quote/?service=first-day", aria: quote("First-day support") },
  { name: "Bank and insurance setup", fee: "€150", href: "/get-a-quote/?service=bank-insurance", aria: quote("Bank and insurance setup") },
  { name: "Hospital assistance (2 hours)", fee: "€290", href: "/get-a-quote/?service=hospital", aria: quote("Hospital assistance (2 hours)") },
  { name: "Housing Strategy & Listing Review", fee: "€250", href: "/get-a-quote/?service=listing-review", aria: quote("Housing Strategy & Listing Review") },
  { name: "Room or Residence Placement", fee: "€590", href: "/get-a-quote/?service=room", aria: quote("Room or Residence Placement") },
  { name: "Full Apartment Search", fee: "€890", href: "/get-a-quote/?service=apartment", aria: quote("Full Apartment Search") },
  { name: "NIE or TIE preparation", fee: "€195", href: "/get-a-quote/?service=nie-tie", aria: quote("NIE or TIE preparation") },
  { name: "NIE or TIE with accompaniment", fee: "€395", href: "/get-a-quote/?service=nie-tie-visit", aria: quote("NIE or TIE with accompaniment") },
  { name: "TIE renewal", fee: "€350", href: "/get-a-quote/?service=renewal", aria: quote("TIE renewal") },
  { name: "Permiso de regreso", fee: "€155", href: "/get-a-quote/?service=regreso", aria: quote("Permiso de regreso") },
  { name: "Empadronamiento support", fee: "€125", href: "/get-a-quote/?service=padron", aria: quote("Empadronamiento support") },
  { name: "Empadronamiento with accompaniment", fee: "€225", href: "/get-a-quote/?service=padron-visit", aria: quote("Empadronamiento with accompaniment") },
  { name: "Baccalaureate homologation", fee: "€395", href: "/get-a-quote/?service=bachiller", aria: quote("Baccalaureate homologation") },
  { name: "University homologation", fee: "From €590", href: "/get-a-quote/?service=degree", aria: quote("University homologation") },
  { name: "Student visa support", fee: "€740", href: "/get-a-quote/?service=visa", aria: quote("Student visa support") },
];

const relocationFees = indexFees.slice(0, 7);
const housingFees = indexFees.slice(7, 10);
const documentFees = indexFees.slice(10);

export const servicesIndexSeo: Seo = {
  title: "Student Services in Spain | T2S Premium",
  description:
    "Choose individual student services in Barcelona and Madrid, from housing and paperwork to arrival support. Explore remote planning for other Spanish cities.",
  canonical: "https://t2spremium.eu/services/",
};

export const servicesIndex = {
  label: "Services",
  title: "Student services in Spain",
  intro:
    "Already sorted part of your move? Choose the step you need help with, or compare packages if you would like us to coordinate several parts of your move.",
  cards: serviceCards.map((item) => ({
    href: item.href,
    title: item.title,
    text: item.text,
  })),
  cardMedia: [
    {
      src: "/images/service-relocation.jpg?v=7",
      alt: "A smiling student with a notebook standing outdoors on campus",
      slot: "services-relocation",
      position: "38% 42%",
    },
    { src: "/images/service-accommodation.jpg?v=7", alt: "Bright open-plan living room and dining area in a modern apartment", slot: "services-housing", position: "50% 45%" },
    { src: "/images/service-immigration.jpg?v=7", alt: "A passport and visa application forms on a desk", slot: "services-documents", position: "50% 40%" },
    { src: "/images/service-family-support.jpg?v=7", alt: "A smiling family working through paperwork together at home", slot: "services-family", position: "50% 40%" },
    { src: "/images/service-remote.jpg?v=8", alt: "Historic university campus with a clocktower and green lawns", slot: "services-remote", position: "50% 42%" },
    { src: "/images/service-guardianship.jpg?v=6", alt: "A teacher helping students with a lesson in a sunlit classroom", slot: "services-guardian", position: "50% 42%" },
  ],
  feesTitle: "What does each service cost?",
  feesIntro: [
    "See individual fees for the 2026/27 academic year. If you’re unsure where to begin, start with a 45-minute consultation for €95.",
    "",
    "Request a quote for your intake. If you’re unsure where to begin, start with a 45-minute consultation.",
  ] as const,
  fees: indexFees,
  feesNote,
  actions: [
    { href: "/get-a-quote/?service=consultation", label: "Request a Consultation" },
    { href: "/packages/", label: "Compare Packages", secondary: true },
  ] as const,
};

export function servicesIndexIntro(phase: Phase) {
  return pickPhase(phase, servicesIndex.feesIntro);
}

export function pricedFees(phase: Phase, rows: readonly FeeRow[]): ServiceFees["rows"] {
  if (phase === 2) return rows.map((row) => ({ ...row, fee: "" }));
  return rows;
}

const familyPackage: FeaturedPackage = {
  href: "/packages/family-first-semester/",
  quoteHref: "/get-a-quote/?service=family-first-semester",
  quoteLabel: "Request This Package",
  title: "Family First-Semester Support",
  price: "€2,090",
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
  featured: true,
};

const remotePackage: FeaturedPackage = {
  href: "/packages/remote-city-set-up/",
  quoteHref: "/get-a-quote/?service=remote-city-set-up",
  quoteLabel: "Request This Package",
  title: "Remote City Set-Up",
  price: "€395",
  text: "Moving to Valencia, Málaga, Sevilla or another Spanish city outside Barcelona and Madrid? Plan your next steps with our team online.",
  items: [
    "Housing and neighbourhood strategy",
    "A personalised administrative plan",
    "Two consultations",
    "Written support",
  ],
  featured: false,
};

export function relocationPage(phase: Phase): ServiceDetail {
  return {
    seo: {
      title: "Student Arrival and Relocation in Spain | T2S Premium",
      description:
        "Organise your airport arrival and first days in Barcelona or Madrid. Explore transfers, practical appointments and student relocation packages.",
      canonical: "https://t2spremium.eu/services/student-relocation/",
    },
    label: "Relocation & Arrival",
    title: "Student Relocation Services in Spain",
    intro: "Everything you need to prepare, arrive and settle into your new life in Spain.",
    image: {
      src: "/images/service-relocation.jpg?v=7",
      alt: "A smiling student with a notebook standing outdoors on campus",
      slot: "relocation-hero",
      ratio: "3 / 4",
      position: "center",
    },
    hero: { href: "/get-a-quote/?service=relocation", label: "Get My Relocation Quote" },
    sections: [
      {
        title: "Before you travel",
        text: "Tell us your city, arrival date and whether your accommodation is ready. We’ll help you plan the steps between landing and settling into your new home.",
        icon: "plane",
        cta: { href: "/get-a-quote/?service=relocation", label: "Tell us your plans" },
      },
      {
        title: "On arrival",
        text: "Plan your airport transfer and key collection together. If you arrive late, at a weekend or need a supervised handover for a student under 18, tell us before you book.",
        icon: "pin",
        cta: { href: "#fees", label: "See arrival options" },
      },
      {
        title: "Your first week",
        text: "Choose help with everyday tasks, bank and insurance setup or an individual appointment. We’ll confirm what is included and what you’ll need to arrange yourself.",
        icon: "calendar",
        cta: { href: "/packages/", label: "Compare packages" },
        featured: true,
      },
    ],
    fees: {
      id: "fees",
      title: "Individual services",
      intro: phase === 2 ? julyPriceNote : "",
      rows: pricedFees(phase, relocationFees),
      note: feesNote,
      showPrices: phase !== 2,
    },
    closer: [
      { href: "/get-a-quote/?service=relocation", label: "Get My Relocation Quote" },
      { href: "/packages/", label: "Explore Relocation Packages", secondary: true },
    ],
  };
}

export function accommodationPage(phase: Phase): ServiceDetail {
  const completeMove = pickPhase(phase, [
    "Premium Relocation includes a room or residence placement. You can replace that element with a private apartment search for €900 extra. One applicant file is included. Each additional file costs €250. Housing availability and provider approval are not guaranteed.",
    "",
    "Premium Relocation includes a room or residence placement. You can replace that element with a private apartment search for an additional fee. One applicant file is included. Ask us to confirm the cost of any additional files. Housing availability and provider approval are not guaranteed.",
  ]);
  return {
    seo: {
      title: "Student Accommodation in Barcelona & Madrid | T2S Premium",
      description:
        "Compare a housing review, room or residence placement and a full apartment search. Get help planning a student move in Barcelona or Madrid.",
      canonical: "https://t2spremium.eu/services/student-accommodation/",
    },
    label: "Accommodation",
    title: "Find Your Student Home in Spain",
    intro: "Personalised accommodation support in Barcelona and Madrid.",
    image: {
      src: "/images/service-accommodation.jpg?v=7",
      alt: "Bright open-plan living room and dining area in a modern apartment",
      slot: "housing-hero",
      ratio: "3 / 4",
      position: "center",
    },
    hero: { href: "/get-a-quote/?service=housing", label: "Get Accommodation Support" },
    sections: [
      {
        title: "Start with your campus",
        text: "Tell us the address where you’ll attend classes, your monthly budget, move-in date and length of stay. We’ll use those details to narrow your search.",
        icon: "campus",
        cta: { href: "/get-a-quote/?service=housing", label: "Enter campus details" },
      },
      {
        title: "Choose your level of help",
        text: "If you’ve found a listing, request a review. For a room or residence, we’ll focus on suitable student options. A full apartment search includes application and move-in support for one rental contract.",
        icon: "list",
        cta: { href: "#fees", label: "Compare options" },
      },
      {
        title: "Need a complete move?",
        text: completeMove,
        tag: "Full service",
        icon: "home",
        cta: { href: "/packages/premium-relocation/", label: "Explore Premium" },
        featured: true,
      },
    ],
    fees: {
      id: "fees",
      title: "Individual services",
      intro: phase === 2 ? julyPriceNote : "",
      rows: pricedFees(phase, housingFees),
      note: feesNote,
      showPrices: phase !== 2,
    },
    closer: [
      { href: "/get-a-quote/?service=housing", label: "Get Accommodation Support" },
      { href: "/packages/premium-relocation/", label: "Explore Premium Relocation", secondary: true },
    ],
  };
}

export function documentsPage(phase: Phase): ServiceDetail {
  return {
    seo: {
      title: "Student NIE, TIE and Registration in Spain | T2S Premium",
      description:
        "Get help preparing for NIE or TIE procedures, local registration, visa paperwork and academic recognition in Barcelona or Madrid.",
      canonical: "https://t2spremium.eu/services/immigration-and-documents/",
    },
    label: "Immigration & Documents",
    title: "Student Immigration and Administrative Support in Spain",
    intro: "Expert guidance for the paperwork behind your move.",
    image: {
      src: "/images/service-immigration.jpg?v=7",
      alt: "A passport and visa application forms on a desk",
      slot: "documents-hero",
      ratio: "3 / 4",
      position: "center",
    },
    hero: { href: "/get-a-quote/?service=documents", label: "Get Help With My Documents" },
    sections: [
      {
        title: "Which step are you on?",
        text: "Tell us whether you are preparing to travel, have already arrived or need help with a renewal. Share the name of the procedure and any deadline. Please leave personal documents out of the enquiry form.",
        icon: "list",
        cta: { href: "/get-a-quote/?service=documents", label: "Tell us your step" },
      },
      {
        title: "Prep or accompaniment?",
        text: "We can help you organise the relevant papers. If you want someone to attend an appointment with you, select the accompaniment option and we’ll confirm availability.",
        icon: "people",
        cta: { href: "#fees", label: "Compare document fees" },
      },
      {
        title: "Academic documents",
        text: "If a school asks for recognition of previous studies, send us the exact wording of its request. We’ll confirm the service that fits. Appointment availability and official decisions remain with the authorities.",
        icon: "docs",
        cta: { href: "/homologation/", label: "Explore recognition" },
        featured: true,
      },
    ],
    fees: {
      id: "fees",
      title: "Individual services",
      intro: phase === 2 ? julyPriceNote : "",
      rows: pricedFees(phase, documentFees),
      note: feesNote,
      showPrices: phase !== 2,
    },
    closer: [
      { href: "/get-a-quote/?service=documents", label: "Get Help With My Documents" },
      { href: "/homologation/", label: "Explore Academic Recognition", secondary: true },
    ],
  };
}

export function familyPage(phase: Phase): ServiceDetail {
  const now = phase === 0;
  return {
    seo: {
      title: "Family Support for Students in Spain | T2S Premium",
      description: now
        ? "Plan a student move with family updates, practical support appointments and relocation help in Barcelona and Madrid."
        : "Plan a student move to Barcelona or Madrid. Ask about family updates and practical support for your next semester.",
      canonical: "https://t2spremium.eu/services/family-support/",
    },
    label: "Family Support",
    title: "Family Support for Students in Spain",
    intro: "Agree how your family will stay informed as your student settles in.",
    image: {
      src: "/images/service-family-support.jpg?v=7",
      alt: "A smiling family working through paperwork together at home",
      slot: "family-hero",
      ratio: "3 / 4",
      position: "center",
    },
    hero: { href: "/get-a-quote/?service=family", label: "Ask About Family Support" },
    sections: now
      ? [
          {
            title: "Planning together",
            text: "We’ll help your family identify what is already arranged, what still needs attention and who will be in touch after arrival.",
            icon: "people",
            cta: { href: "/get-a-quote/?service=family", label: "Ask about family support" },
          },
          {
            title: "The first semester",
            text: "Family First-Semester Support combines Premium Relocation with structured updates, two practical support appointments and priority response during the agreed period. We obtain the adult student’s permission before sharing updates.",
            icon: "calendar",
            cta: { href: "/packages/family-first-semester/", label: "See first-semester support" },
          },
          {
            title: "If your child is under 18",
            text: "If your school asks for a local guardian, tell us what it has requested. Academic guardianship is available separately in Barcelona and Madrid.",
            icon: "shield",
            cta: { href: "/services/academic-guardianship/", label: "Explore guardianship" },
            featured: true,
          },
        ]
      : [
          {
            title: "Planning together",
            text: "We’ll help your family identify what is already arranged, what still needs attention and who will be in touch after arrival.",
            icon: "people",
            cta: { href: "/get-a-quote/?service=family", label: "Ask about family support" },
          },
          {
            title: "A future semester",
            text: "Tell us when your semester starts. We’ll confirm the available support, dates and fee for your intake.",
            icon: "calendar",
            cta: { href: "/get-a-quote/?service=family", label: "Ask about dates" },
          },
          {
            title: "If your child is under 18",
            text: "If your school asks for a local guardian, tell us what it has requested. Academic guardianship is available separately in Barcelona and Madrid.",
            icon: "shield",
            cta: { href: "/services/academic-guardianship/", label: "Explore guardianship" },
            featured: true,
          },
        ],
    featured: now ? familyPackage : undefined,
    closer: [
      { href: "/get-a-quote/?service=family", label: "Ask About Family Support" },
      { href: "/services/academic-guardianship/", label: "Explore Academic Guardianship", secondary: true },
    ],
  };
}

export function remotePage(phase: Phase): ServiceDetail {
  const price = packagePrice(phase, remotePackage.price);
  return {
    seo: {
      title: "Remote Student Relocation Planning in Spain | T2S Premium",
      description:
        "Plan a move to Valencia, Málaga, Sevilla or another Spanish city with two consultations, a housing strategy and written guidance.",
      canonical: "https://t2spremium.eu/services/remote-relocation/",
    },
    label: "Remote Relocation",
    title: "Remote Relocation Support Across Spain",
    intro: "Prepare for a move beyond Barcelona and Madrid, wherever you are now.",
    image: {
      src: "/images/service-remote.jpg?v=8",
      alt: "Historic university campus with a clocktower and green lawns",
      slot: "remote-hero",
      ratio: "3 / 4",
      position: "50% 42%",
    },
    hero: { href: "/get-a-quote/?service=remote", label: "Plan My Remote Move" },
    sections: [
      {
        title: "Choose an area",
        text: "Share your campus address, budget and timetable. We’ll help you compare areas and think through the daily journey to class.",
        icon: "campus",
        cta: { href: "/get-a-quote/?service=remote", label: "Share your campus" },
      },
      {
        title: "Organise your paperwork",
        text: "Use your two consultations to discuss the practical steps ahead. Your written plan brings together housing priorities and the administrative tasks to check locally.",
        icon: "docs",
        cta: { href: "/packages/remote-city-set-up/", label: "See the remote package" },
      },
      {
        title: "What happens locally?",
        text: "You handle viewings, bookings and appointments in your destination. The remote package covers planning and written support. Local academic guardianship is available in Barcelona and Madrid only.",
        icon: "pin",
        cta: { href: "/get-a-quote/?service=remote", label: "Plan my remote move" },
        featured: true,
      },
    ],
    featured: { ...remotePackage, price: price.value },
    closer: [
      { href: "/get-a-quote/?service=remote", label: "Plan My Remote Move" },
      { href: "/packages/remote-city-set-up/", label: "Explore Remote City Set-Up", secondary: true },
    ],
  };
}

const guardianRowsPhase0 = [
  { name: "Through 31 December 2026", fee: "€820", href: "", aria: "" },
  { name: "Academic year through June 2027", fee: "Up to €2,100", href: "", aria: "" },
  { name: "Each required additional month", fee: "€280", href: "", aria: "" },
] as const;

const guardianRowsPhase1 = [
  { name: "Academic year through June 2027", fee: "Up to €2,100", href: "", aria: "" },
  { name: "Each required additional month", fee: "€280", href: "", aria: "" },
] as const;

export function guardianshipPage(phase: Phase): ServiceDetail {
  const fees =
    phase === 2
      ? undefined
      : {
          id: "fees",
          title: "Fees for the 2026/27 academic year",
          intro:
            "We arrange cover for the full period your child remains a minor. We confirm the dates and complete fee before signing, based on the date of birth on the student’s passport. Please leave passport details out of this form.",
          rows: (phase === 0 ? guardianRowsPhase0 : guardianRowsPhase1).map((row) => ({ ...row })),
          note: "",
          showPrices: true,
        };
  const extraSection =
    phase === 2
      ? {
          title: "How we confirm your fee",
          text: "We arrange cover for the full period your child remains a minor. We confirm the dates and complete fee before signing, based on the date of birth on the student’s passport. Please leave passport details out of this form.",
          icon: "check" as const,
          cta: { href: "/get-a-quote/?service=guardian", label: "Request a quote" },
        }
      : null;
  return {
    seo: {
      title: "Academic Guardianship in Barcelona & Madrid | T2S Premium",
      description:
        "Explore local representation for students under 18, notarial coordination, support in urgent situations and the fee for the full period of guardianship.",
      canonical: "https://t2spremium.eu/services/academic-guardianship/",
    },
    label: "Academic Guardianship",
    title: "Academic Guardianship in Spain",
    intro: "Professional local representation for international students under 18 in Barcelona and Madrid.",
    image: {
      src: "/images/service-guardianship.jpg?v=6",
      alt: "A teacher helping students with a lesson in a sunlit classroom",
      slot: "guardian-hero",
      ratio: "3 / 4",
      position: "center",
    },
    hero: { href: "/get-a-quote/?service=guardian", label: "Request a Guardianship Quote" },
    sections: [
      {
        title: "What we arrange",
        text: "We coordinate one notarised guardianship letter for the contracted period and appoint a local guardian. The guardian represents the student before the relevant Spanish authorities within the agreed scope.",
        icon: "shield",
        cta: { href: "/get-a-quote/?service=guardian", label: "Request a quote" },
      },
      {
        title: "If something is urgent",
        text: "Our service includes guardian attendance in urgent or emergency hospital cases, parent notification and practical coordination during urgent incidents.",
        icon: "alert",
        cta: { href: "/get-a-quote/?service=guardian", label: "Ask about coverage" },
      },
      {
        title: "What stays with family",
        text: "Tutoring, mentoring, accommodation management and daily parental supervision fall outside the guardianship service.",
        icon: "people",
        cta: { href: "/services/family-support/", label: "Explore family support" },
        featured: true,
      },
      ...(extraSection ? [extraSection] : []),
    ],
    fees,
    closer: [
      { href: "/get-a-quote/?service=guardian", label: "Request a Guardianship Quote" },
      { href: "/services/family-support/", label: "Explore Family Support", secondary: true },
    ],
  };
}

export function homologationPage(): ServiceDetail {
  return {
    seo: {
      title: "Academic Homologation in Spain | T2S Premium",
      description:
        "Request support for recognition of secondary or university studies in Spain. Share the wording of your school’s request before starting.",
      canonical: "https://t2spremium.eu/homologation/",
    },
    label: "Services",
    title: "Academic recognition in Spain",
    intro: "Has your school asked for homologación? Tell us which qualification you hold and what the institution needs.",
    hero: { href: "/get-a-quote/?service=recognition", label: "Ask About Academic Recognition" },
    sections: [
      {
        title: "Start with the request",
        text: "Copy the exact term used by the university or school into your enquiry. Include the level of study, country where you studied and the submission deadline. You can leave your certificates and personal identification documents out of the form.",
        icon: "docs",
        cta: { href: "/get-a-quote/?service=recognition", label: "Send the request wording" },
      },
      {
        title: "Choose the level of study",
        text: "Secondary school and university qualifications follow different routes. We’ll review your request and confirm the appropriate support and fee before you book.",
        icon: "list",
        cta: { href: "/get-a-quote/?service=recognition", label: "Ask which route fits" },
      },
      {
        title: "What happens next?",
        text: "We’ll confirm the work we can help with and the documents you may need to prepare. The relevant authority decides the outcome.",
        icon: "check",
        cta: { href: "/services/immigration-and-documents/", label: "Explore document services" },
        featured: true,
      },
    ],
    closer: [
      { href: "/get-a-quote/?service=recognition", label: "Ask About Academic Recognition" },
      { href: "/services/immigration-and-documents/", label: "Explore Document Services", secondary: true },
    ],
  };
}

export const notFound = {
  title: "We couldn’t find that page",
  text: "Use the links below to find the service or guide you need.",
  actions: [
    { href: "/services/", label: "Explore Our Services" },
    { href: "/student-hub/", label: "Student Hub", secondary: true },
    { href: "/", label: "Back to Home", secondary: true },
  ] as const,
  seo: {
    title: "We couldn’t find that page | T2S Premium",
    description: "Use the links below to find the service or guide you need.",
    canonical: "https://t2spremium.eu/",
    robots: "noindex, follow",
  } satisfies Seo,
};

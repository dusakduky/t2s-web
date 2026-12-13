import type { Phase } from "../lib/period";

export const homeSeo = {
  title: "Student Relocation in Barcelona & Madrid | T2S Premium",
  description:
    "Plan your move to Spain with help finding accommodation, organising arrival, preparing paperwork and arranging academic guardianship in Barcelona or Madrid.",
  canonical: "https://t2spremium.eu/",
} as const;

export const hero = {
  label: "Student relocation in Spain",
  title: "Your new life in Spain starts here.",
  text: "From finding your home to arranging your paperwork, our local experts help international students and their families relocate to Spain with confidence.",
  primary: { href: "/get-a-quote/?service=relocation", label: "Get My Relocation Quote" },
  secondary: { href: "/packages/", label: "Explore Our Packages" },
} as const;

export const cityBand = "Barcelona   ·   Madrid   ·   Spain-wide remote support";

export const servicesIntro = "Everything you need for your move to Spain.";

export const services = [
  {
    href: "/services/student-relocation/",
    title: "Relocation & Arrival",
    text: "Plan your journey from the airport to your first week in Spain.",
  },
  {
    href: "/services/student-accommodation/",
    title: "Accommodation",
    text: "Compare a room, student residence or private apartment.",
  },
  {
    href: "/services/immigration-and-documents/",
    title: "Immigration & Documents",
    text: "Get help with registration, residence documents and academic records.",
  },
  {
    href: "/services/family-support/",
    title: "Family Support",
    text: "Arrange practical support and agree how your family will stay informed.",
  },
  {
    href: "/services/remote-relocation/",
    title: "Remote Relocation",
    text: "Plan a move to another Spanish city with two consultations and written guidance.",
  },
  {
    href: "/services/academic-guardianship/",
    title: "Academic Guardianship",
    text: "Arrange local representation for a student under 18 in Barcelona or Madrid.",
  },
] as const;

export const packagesIntro = "Choose your level of support.";

export const packages = [
  {
    id: "20",
    href: "/packages/welcome-arrival/",
    quoteHref: "/get-a-quote/?service=welcome-arrival",
    title: "Welcome & Arrival",
    price: "€350",
    featured: false,
    text: "Already have somewhere to live? We’ll help you plan your arrival and organise your first week.",
    items: ["Pre-arrival planning", "Airport arrival", "Local essentials", "First-week support"],
  },
  {
    id: "21",
    href: "/packages/settle-admin/",
    quoteHref: "/get-a-quote/?service=settle-admin",
    title: "Settle & Admin",
    price: "€690",
    featured: false,
    text: "Have a place to live and need help with the paperwork? Combine arrival support with the practical steps of settling in.",
    items: [
      "Arrival support",
      "Bank account and insurance support",
      "Local registration support",
      "NIE or TIE preparation, as applicable",
    ],
  },
  {
    id: "22",
    href: "/packages/premium-relocation/",
    quoteHref: "/get-a-quote/?service=premium-relocation",
    title: "Premium Relocation",
    price: "€1,490",
    featured: true,
    text: "Get help finding a room or residence, moving in and managing the practical details of your first month.",
    items: [
      "Room or student residence placement",
      "Administrative support",
      "Move-in support",
      "First-month support",
    ],
  },
] as const;

export const julyPriceNote = "Request a quote for your intake.";

export function packagePrice(phase: Phase, price: string): { kind: "price" | "note"; value: string } {
  if (phase === 2) return { kind: "note", value: julyPriceNote };
  return { kind: "price", value: price };
}

export const feesNote = "Official fees and third-party expenses are separate unless expressly included.";

export const packageActions = [
  { href: "/packages/", label: "Compare All Packages", secondary: false },
  { href: "/packages/#finder", label: "Find My Package", secondary: true },
] as const;

export const stepsLabel = "How it works";
export const stepsIntro = "Your move in three simple steps.";

export const steps = [
  { n: "01", title: "Tell us your plans", text: "Share your destination, dates and what you’ve already arranged." },
  { n: "02", title: "Choose your support", text: "Review the scope, price and next steps in your personalised proposal." },
  { n: "03", title: "Arrive prepared", text: "Our team coordinates the agreed support as you settle in." },
] as const;

export const guardian = {
  title: "A trusted local guardian for your child.",
  text: "If your child will study in Barcelona or Madrid before turning 18, speak to us about local representation, notarial coordination and support during urgent incidents.",
  primary: { href: "/services/academic-guardianship/", label: "Explore Academic Guardianship" },
  secondary: { href: "/get-a-quote/?service=guardian", label: "Request a Guardianship Quote" },
} as const;

export const destinationsIntro = "Your destination. Our local expertise.";

export const destinations = [
  {
    href: "/barcelona/",
    title: "Barcelona",
    text: "Plan your commute, housing and arrival around your campus.",
    slot: "barcelona-card",
    image: "/images/barcelona-city.jpg",
    alt: "Barcelona rooftops in late-day light",
  },
  {
    href: "/madrid/",
    title: "Madrid",
    text: "Compare areas and organise your first days in the capital.",
    slot: "madrid-card",
    image: "/images/madrid-city.jpg",
    alt: "A leafy Madrid street in the evening",
  },
  {
    href: "/services/remote-relocation/",
    title: "Other Spanish cities",
    text: "Prepare your move with an online plan and written support.",
    slot: "other-cities-card",
    image: "/images/other-spanish-city.jpg",
    alt: "A sunlit street of orange trees in another Spanish city",
  },
] as const;

export const institutions = {
  title: "Supporting educational institutions.",
  text: "Give admitted students and their families a direct contact for housing, paperwork and arrival questions. We can support individual referrals or a whole intake.",
  href: "/for-institutions/#partnership",
  label: "Become a Partner",
} as const;

export const whyIntro = "Why T2S Premium?";

export const reasons = [
  { title: "Local teams", text: "Work with people based in Barcelona and Madrid." },
  { title: "Flexible support", text: "Choose a single service or a package for your move." },
  { title: "A clear proposal", text: "See the scope and fee before you decide." },
] as const;

export const guides = {
  title: "Your guide to studying and living in Spain.",
  text: "Start with a practical guide to your first days, your paperwork or your housing search.",
  items: [
    {
      href: "/student-hub/nie-vs-tie/",
      title: "NIE vs TIE: What International Students Need to Know",
      text: "Your university asks for an NIE. A friend says you need an appointment for a TIE. Before you book anything, check the exact wording of the request and the documents you already have.",
    },
    {
      href: "/student-hub/student-accommodation-spain/",
      title: "How to Find Student Accommodation in Spain Safely",
      text: "You have found a bright room near campus and the advertiser wants a deposit today. Before paying, make sure you can answer three questions. Which room are you booking? Who can rent it to you? What happens if your plans change?",
    },
    {
      href: "/student-hub/empadronamiento/",
      title: "Empadronamiento Explained for International Students",
      text: "Empadronamiento is the process of registering where you usually live on the local municipal register, the padrón. Your starting point is the town hall for your home address, even if your classes are in a different municipality.",
    },
  ],
  more: { href: "/student-hub/", label: "Explore the Student Hub" },
} as const;

export const faqIntro = "Frequently asked questions.";

export const faqs = [
  {
    q: "Can I book just one service?",
    a: "Yes. If you only need help with one step, choose an individual service and tell us what you have arranged.",
  },
  {
    q: "What if I already have accommodation?",
    a: "Welcome & Arrival covers your arrival and first week. Settle & Admin combines arrival support with local registration, bank and insurance support and NIE or TIE preparation.",
  },
  {
    q: "Can you help outside Barcelona and Madrid?",
    a: "Remote City Set-Up includes a housing strategy, an administrative plan, two consultations and written support for other Spanish cities.",
  },
  {
    q: "Can you arrange a guardian for my child?",
    a: "We offer academic guardianship in Barcelona and Madrid. We confirm the period, scope and total fee before signing.",
  },
  {
    q: "Are all fees included?",
    a: "Official fees and third-party expenses are separate unless expressly included.",
  },
  {
    q: "Does an enquiry confirm my booking?",
    a: "No. We review your request and send you the scope, price and next steps before you decide.",
  },
] as const;

export const closer = {
  title: "Ready to start your new chapter?",
  text: "Tell us where you’re going and when you plan to arrive. We’ll help you choose the right support.",
  primary: { href: "/get-a-quote/", label: "Get a Quote" },
  secondary: { href: "https://wa.me/34663443243", label: "WhatsApp" },
} as const;

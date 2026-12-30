import { gaMeasurementId } from "../lib/consent";
import type { Seo } from "../lib/seo";
import type { Cta, TextBlock } from "./services";
import { contacts } from "../lib/site";
import type { Phase } from "../lib/period";

const origin = "https://t2spremium.eu";

export const quoteSeo: Seo = {
  title: "Get a Student Relocation Quote | T2S Premium",
  description: "Tell us your destination, arrival date and the help you need. Request a personalised quote for student relocation in Spain.",
  canonical: `${origin}/get-a-quote/`,
};

export const quoteCopy = {
  label: "Get a Quote",
  title: "Let’s plan your move to Spain",
  text: "Tell us a little about your plans and our team will contact you to discuss the right support for your relocation.",
  required: "* Required field",
  submit: "Request My Quote",
  sending: "Sending…",
  success:
    "Thank you for contacting T2S Premium! Your enquiry has been successfully received. Our team will review your request and contact you to discuss the next steps.",
  failure: "We couldn’t submit your enquiry. Please try again or contact us directly at office@t2spremium.eu.",
  transfer: "Are you enquiring on behalf of an organisation?",
  transferCta: { href: "/for-institutions/#partnership", label: "Go to the Partnership Form" },
  coverage: "Ask About Coverage",
  messageHelp: "Please leave passport numbers, medical details and other sensitive information out of this form.",
  privacy:
    "I have read the Privacy Policy and understand how my personal information will be processed. *",
};

export const quoteRoles = [
  { value: "", label: "Select your role" },
  { value: "Student", label: "Student" },
  { value: "Parent or guardian", label: "Parent or guardian" },
  { value: "Institution", label: "Institution" },
  { value: "Agency", label: "Agency" },
];

export const quoteCities = [
  { value: "", label: "Select your destination" },
  { value: "bcn", label: "Barcelona" },
  { value: "mad", label: "Madrid" },
  { value: "other", label: "Other city in Spain" },
];

const quoteServicesCore = [
  { value: "", label: "Select a service or package" },
  { value: "general", label: "Help me choose" },
  { value: "relocation", label: "Relocation & Arrival" },
  { value: "housing", label: "Accommodation" },
  { value: "documents", label: "Immigration & Documents" },
  { value: "family", label: "Family Support" },
  { value: "remote", label: "Remote Relocation" },
  { value: "guardian", label: "Academic Guardianship" },
  { value: "recognition", label: "Academic recognition" },
  { value: "welcome-arrival", label: "Welcome & Arrival" },
  { value: "settle-admin", label: "Settle & Admin" },
  { value: "premium-relocation", label: "Premium Relocation" },
] as const;

const quoteServicesTail = [
  { value: "remote-city-set-up", label: "Remote City Set-Up" },
  { value: "consultation", label: "Consultation (45 minutes)" },
  { value: "airport", label: "Airport arrival and transfer" },
  { value: "late-arrival", label: "Night or weekend arrival" },
  { value: "minor-handover", label: "Supervised minor handover" },
  { value: "first-day", label: "First-day support" },
  { value: "bank-insurance", label: "Bank and insurance setup" },
  { value: "hospital", label: "Hospital assistance (2 hours)" },
  { value: "listing-review", label: "Housing Strategy & Listing Review" },
  { value: "room", label: "Room or Residence Placement" },
  { value: "apartment", label: "Full Apartment Search" },
  { value: "nie-tie", label: "NIE or TIE preparation" },
  { value: "nie-tie-visit", label: "NIE or TIE with accompaniment" },
  { value: "renewal", label: "TIE renewal" },
  { value: "regreso", label: "Permiso de regreso" },
  { value: "padron", label: "Empadronamiento support" },
  { value: "padron-visit", label: "Empadronamiento with accompaniment" },
  { value: "bachiller", label: "Baccalaureate homologation" },
  { value: "degree", label: "University homologation" },
  { value: "visa", label: "Student visa support" },
] as const;

export function quoteServices(phase: Phase) {
  if (phase === 0) {
    return [
      ...quoteServicesCore,
      { value: "family-first-semester", label: "Family First-Semester Support" },
      ...quoteServicesTail,
    ];
  }
  return [...quoteServicesCore, ...quoteServicesTail];
}

export const barcelonaPage = {
  seo: {
    title: "Student Relocation in Barcelona | T2S Premium",
    description:
      "Plan a student move to Barcelona with local help for housing, arrival, documents and academic guardianship. Arrange key collection before you fly.",
    canonical: `${origin}/barcelona/`,
  } satisfies Seo,
  label: "Barcelona",
  title: "Moving to Barcelona as a student",
  intro: "A good first week starts with two addresses. Where will you collect your keys and where will you have your first class? We’ll help you plan around both.",
  image: { src: "/images/barcelona-city.jpg?v=3", alt: "Park Güell at sunrise with a view over Barcelona and the sea", slot: "barcelona-page" },
  hero: { href: "/get-a-quote/?city=bcn", label: "Get My Barcelona Quote" },
  secondary: { href: "/student-hub/moving-to-barcelona/", label: "Read the Barcelona Checklist" },
  sections: [
    {
      title: "Plan the trip to your front door",
      text: "Confirm the airport terminal, when your housing provider can meet you and whether the keys are held elsewhere. Share your arrival window so we can discuss a transfer and first-day support.",
      icon: "plane",
    },
    {
      title: "Look beyond the neighbourhood name",
      text: "The right location depends on the entrance you use for classes, the walk home and the time of day you travel. We can help you compare a residence with a room in a shared flat.",
      icon: "home",
    },
  ] satisfies TextBlock[],
  localTitle: "Local support in Barcelona",
  local: [
    { href: "/services/student-accommodation/?city=bcn", label: "Find Accommodation" },
    { href: "/services/immigration-and-documents/?city=bcn", label: "Explore Document Services" },
    { href: "/services/academic-guardianship/?city=bcn", label: "Explore Academic Guardianship" },
  ] satisfies Cta[],
  address: contacts.barcelona.address,
  phone: { href: contacts.barcelona.tel, label: contacts.barcelona.phone },
  whatsapp: { href: contacts.whatsapp, label: "WhatsApp" },
};

export const madridPage = {
  seo: {
    title: "Student Relocation in Madrid | T2S Premium",
    description:
      "Plan a student move to Madrid with local help for housing, arrival, documents and academic guardianship. Compare campus routes before choosing a room.",
    canonical: `${origin}/madrid/`,
  } satisfies Seo,
  label: "Madrid",
  title: "Moving to Madrid as a student",
  intro:
    "Start with your teaching building. Some Madrid programmes split classes across sites. We can help you plan housing and arrival around your actual timetable.",
  image: { src: "/images/madrid-city.jpg?v=2", alt: "Plaza Mayor in Madrid at sunset, with the equestrian statue in the square", slot: "madrid-page" },
  hero: { href: "/get-a-quote/?city=mad", label: "Get My Madrid Quote" },
  secondary: { href: "/student-hub/moving-to-madrid/", label: "Read the Madrid Checklist" },
  sections: [
    {
      title: "Choose a base for your week",
      text: "Make a list of the places you need to reach on class days. Compare the return trip after your last seminar, including the walk from the stop to your building. Tell us which journey matters most when we discuss housing.",
      icon: "home",
    },
    {
      title: "Plan your first few days",
      text: "Once you know when you can collect your keys, plan a practice trip to campus. We can also help you organise local paperwork and arrival support around your schedule.",
      icon: "calendar",
    },
  ] satisfies TextBlock[],
  localTitle: "Local support in Madrid",
  local: [
    { href: "/services/student-accommodation/?city=mad", label: "Find Accommodation" },
    { href: "/services/immigration-and-documents/?city=mad", label: "Explore Document Services" },
    { href: "/services/academic-guardianship/?city=mad", label: "Explore Academic Guardianship" },
  ] satisfies Cta[],
  address: contacts.madrid.address,
  phone: { href: contacts.madrid.tel, label: contacts.madrid.phone },
  whatsapp: { href: contacts.whatsapp, label: "WhatsApp" },
};

export const aboutPage = {
  seo: {
    title: "About Our Student Relocation Team | T2S Premium",
    description:
      "Meet Una Balaban and the T2S Premium team. Learn how a master’s move to Spain in 2013 shaped our support for international students, families and institutions.",
    canonical: `${origin}/about-us/`,
  } satisfies Seo,
  label: "About Us",
  title: "We remember our first days in Spain",
  intro:
    "When Una Balaban arrived in Spain in 2013 for her master’s studies, she faced the same questions many students ask us today. Where should I live? Which paperwork comes first? Who can help when I arrive?",
  image: {
    src: "/images/about-una-balaban.webp",
    alt: "Una Balaban, founder of T2S Premium, smiling in a light tweed blazer",
    slot: "about-page",
    ratio: "4 / 5",
    position: "center 20%",
  },
  founder: {
    cards: [
      {
        title: "A new chapter in Spain",
        text: "Una came to Spain ready for a new chapter. She soon found that settling in was harder than the course itself. Finding a room, registering an address, preparing the TIE and waiting through office appointments all took time, patience and local knowledge.",
        icon: "plane" as const,
      },
      {
        title: "Why T2S Premium started",
        text: "Those first months made the gap clear. International students needed someone who could explain the next step, help organise the practical work and stay close when plans changed. That is why she founded T2S Premium.",
        icon: "pin" as const,
      },
      {
        title: "Our mission",
        text: "Make the practical side of a student move easier, so students and families can focus on the studies, the city and the first weeks of a new life in Spain.",
        icon: "check" as const,
      },
    ] satisfies TextBlock[],
  },
  helpTitle: "What we help with",
  help: [
    {
      title: "Accommodation",
      text: "Compare a room, a student residence or a private apartment, and plan the search around campus and arrival dates.",
      href: "/services/student-accommodation/",
    },
    {
      title: "Arrival and first weeks",
      text: "Organise the journey from the airport, key collection and the practical steps of the first week in Spain.",
      href: "/services/student-relocation/",
    },
    {
      title: "Paperwork",
      text: "Prepare for local registration, NIE or TIE appointments and the documents students usually need after arrival.",
      href: "/services/immigration-and-documents/",
    },
    {
      title: "Family support",
      text: "Agree practical appointments and how parents will stay informed while a student settles in.",
      href: "/services/family-support/",
    },
    {
      title: "Academic guardianship",
      text: "Arrange local representation for a student under 18 in Barcelona or Madrid, including urgent incident support.",
      href: "/services/academic-guardianship/",
    },
    {
      title: "Other Spanish cities",
      text: "If the move is outside Barcelona and Madrid, plan housing and paperwork with remote consultations and written guidance.",
      href: "/services/remote-relocation/",
    },
  ],
  peopleTitle: "Who we work with",
  people: [
    {
      title: "Students",
      text: "International students moving for a degree, a master’s or another study programme, whether they already have housing or still need to find it.",
      icon: "campus" as const,
      cta: { href: "/get-a-quote/", label: "Tell us your plans" },
    },
    {
      title: "Parents and families",
      text: "Families who want a local contact for arrival, paperwork and day-to-day questions, including guardianship when a student is under 18.",
      icon: "people" as const,
      cta: { href: "/services/family-support/", label: "See family support" },
    },
    {
      title: "Institutions",
      text: "Universities, business schools, schools, agencies and programme organisers who want admitted students to have a practical contact in Spain.",
      icon: "docs" as const,
      cta: { href: "/for-institutions/#partnership", label: "Become a Partner" },
      featured: true,
    },
  ] satisfies TextBlock[],
  placesTitle: "Where we work",
  places: [
    {
      title: "Barcelona",
      text: "Local support for housing, arrival, documents and academic guardianship, with an office at Carrer de Rosselló 217.",
      href: "/barcelona/",
      label: "Barcelona support",
    },
    {
      title: "Madrid",
      text: "Local support planned around campus sites, housing and the first days in the capital, with an office at Calle José Ortega y Gasset 73.",
      href: "/madrid/",
      label: "Madrid support",
    },
    {
      title: "Elsewhere in Spain",
      text: "Remote planning for cities such as Valencia, Málaga or Sevilla, with consultations and written next steps.",
      href: "/services/remote-relocation/",
      label: "Remote relocation",
    },
  ],
  approachTitle: "How we work with you",
  approach: [
    {
      title: "Tell us your plans",
      text: "Share your destination, dates and what you have already arranged. We review the request before suggesting the next step.",
    },
    {
      title: "See the scope first",
      text: "You receive the support, fee and next steps in a personalised proposal. An enquiry does not confirm a booking.",
    },
    {
      title: "Arrive with a plan",
      text: "Our team coordinates the agreed support as you settle in. Official fees and third-party expenses stay separate unless they are expressly included.",
    },
  ],
  closer: {
    title: "Ready to talk through your move?",
    text: "Tell us where you are going and when you plan to arrive. We will help you choose the right support.",
    primary: { href: "/get-a-quote/", label: "Get a Quote" },
    secondary: { href: "/contact/", label: "Contact Our Team" },
  },
  primary: { href: "/services/", label: "Explore Our Services" },
  secondary: { href: "/get-a-quote/", label: "Get a Quote" },
};

export const contactPage = {
  seo: {
    title: "Contact T2S Premium | Barcelona and Madrid",
    description:
      "Contact our Barcelona or Madrid team by phone, email or WhatsApp. Request a student relocation quote or discuss an institutional partnership.",
    canonical: `${origin}/contact/`,
  } satisfies Seo,
  label: "Contact",
  title: "Contact T2S Premium",
  intro: "Tell us where you’re moving, when you expect to arrive and which parts of the move you’ve already organised.",
  offices: [
    {
      title: contacts.barcelona.label,
      address: contacts.barcelona.address,
      href: contacts.barcelona.tel,
      phone: contacts.barcelona.phone,
    },
    {
      title: contacts.madrid.label,
      address: contacts.madrid.address,
      href: contacts.madrid.tel,
      phone: contacts.madrid.phone,
    },
  ],
  whatsappLine: "General mobile and WhatsApp · +34 663 44 32 43",
  primary: { href: "/get-a-quote/", label: "Get a Quote" },
  actions: [
    { href: contacts.whatsapp, label: "WhatsApp" },
    { href: contacts.mailto, label: contacts.email },
    { href: "/for-institutions/#partnership", label: "Become a Partner" },
  ] satisfies Cta[],
};

export const goldPage = {
  seo: {
    title: "Current Student Support Options | T2S Premium",
    description:
      "Compare current relocation packages and ask about separate academic guardianship for students under 18 in Barcelona and Madrid.",
    canonical: `${origin}/gold-package/`,
  } satisfies Seo,
  label: "Packages",
  title: "Looking for the Gold package?",
  intro:
    "Our current packages are organised around the help you need. If you already have a Gold package agreement, contact us with your booking reference. For a new move, compare the current options or ask us about guardianship separately.",
  primary: { href: "/packages/", label: "Compare Packages" },
  secondary: { href: "/contact/", label: "Contact Our Team" },
};

export const institutionsPage = {
  seo: {
    title: "Student Relocation for Institutions in Spain | T2S Premium",
    description:
      "Support admitted students through individual referrals, shared arrival materials or a tailored relocation programme for a defined intake in Spain.",
    canonical: `${origin}/for-institutions/`,
  } satisfies Seo,
  label: "For Institutions",
  title: "Your Student Relocation Partner in Spain",
  intro: "Give your students and their families a local contact for the practical questions that follow an offer of admission.",
  hero: { href: "/for-institutions/#partnership", label: "Become a Partner" },
  support: {
    title: "Support beyond admissions",
    text: "We work with universities, business schools, international schools, education agencies and programme organisers. We offer local support in Barcelona and Madrid and remote planning elsewhere in Spain.",
  },
  modelsTitle: "Choose a partnership model",
  models: [
    {
      title: "Student-paid referral",
      text: "Share our guide with admitted students. Students and families choose, book and pay T2S Premium directly.",
      icon: "people" as const,
      cta: { href: "/for-institutions/#partnership", label: "Start a referral" },
    },
    {
      title: "Co-branded pre-arrival",
      text: "Introduce our team through a shared guide, an online briefing or a welcome session tailored to your intake.",
      icon: "docs" as const,
      cta: { href: "/for-institutions/#partnership", label: "Discuss this model" },
    },
    {
      title: "Institutional cohort",
      text: "Agree the group, delivery dates, responsibilities and reporting in advance. We quote for the agreed scope separately.",
      icon: "campus" as const,
      cta: { href: "/for-institutions/#partnership", label: "Request a quote" },
      featured: true,
    },
  ] satisfies TextBlock[],
  help: {
    title: "What can we help with?",
    text: "Choose support with housing, arrival, paperwork and settling in. For students under 18, we can discuss academic guardianship in Barcelona and Madrid.",
  },
  next: {
    title: "What happens next?",
    text: "Tell us about your campus, intake and preferred model. We’ll suggest the right materials and a practical way for students to contact us.",
  },
};

export const partnershipCopy = {
  title: "Become a Partner",
  text: "Tell us about your organisation and the students you support. We’ll contact you to discuss the next intake.",
  required: "* Required field",
  submit: "Send Partnership Enquiry",
  success: "Thank you for your partnership enquiry. Our team will review your plans and contact you to discuss the next intake.",
  failure: "We couldn’t submit your enquiry. Please try again or contact us directly at office@t2spremium.eu.",
  messageHelp: "Please do not share individual student records here.",
  orgTypes: [
    { value: "", label: "Select your organisation type" },
    { value: "University or business school", label: "University or business school" },
    { value: "School", label: "School" },
    { value: "Education agency", label: "Education agency" },
    { value: "Programme organiser", label: "Programme organiser" },
    { value: "Other", label: "Other" },
  ],
  models: [
    { value: "", label: "Select a model" },
    { value: "Student-paid referral", label: "Student-paid referral" },
    { value: "Co-branded pre-arrival support", label: "Co-branded pre-arrival support" },
    { value: "Institutional cohort programme", label: "Institutional cohort programme" },
    { value: "Help me choose", label: "Help me choose" },
  ],
};

export const formNotice = {
  quote:
    "T2S Premium uses the details in this form to answer your enquiry and prepare a quote, as steps you have asked us to take before any contract.",
  partnership:
    "T2S Premium uses the details in this form to discuss a partnership with your organisation, based on our legitimate interest in responding to business enquiries.",
  shared:
    "Our form provider, Formspree, receives your submission in the United States and forwards it to us. You can ask to access, correct or delete your information at office@t2spremium.eu. Find out more in our",
};

const analyticsOn = Boolean(gaMeasurementId);

export const cookieCopy = {
  title: "Your cookie choices",
  settingsTitle: "Cookie settings",
  text: "With your permission, we use analytics cookies to understand how visitors use this website. You can change your choice at any time in Cookie settings at the bottom of the page.",
  more: "Cookie details",
  accept: "Accept",
  reject: "Reject",
  settings: "Settings",
  save: "Save my choice",
  close: "Close",
  alwaysOn: "Always on",
  necessary: {
    title: "Necessary",
    text: "Remembers your cookie choice and the options you select for our forms. These are needed for the website to work as expected.",
  },
  analytics: {
    title: "Analytics",
    text: "Google Analytics helps us see which pages are visited and how people find our website. It stays off unless you allow it.",
  },
};

type PrivacySection = {
  id?: string;
  title: string;
  paragraphs: string[];
  items?: string[];
  after?: string[];
  links?: Cta[];
};

export const privacyPage = {
  seo: {
    title: "Privacy Policy | T2S Premium",
    description:
      "How T2S Premium collects, uses and protects personal information when you visit this website or contact our Barcelona and Madrid team.",
    canonical: `${origin}/privacy-policy/`,
  } satisfies Seo,
  label: "Privacy Policy",
  title: "Privacy Policy",
  intro: "How we collect, use and protect personal information when you visit this website, contact T2S Premium or use our services.",
  updated: "30 December 2026",
  sections: [
    {
      title: "Who is responsible",
      paragraphs: [
        "T2S Premium is the data controller responsible for the personal information described in this policy. This policy covers t2spremium.eu, your enquiries and the support we provide to students, families and institutions.",
        "We process personal information under the EU General Data Protection Regulation (GDPR) and Spain’s Organic Law 3/2018 on the Protection of Personal Data and Guarantee of Digital Rights (LOPDGDD).",
        "You can contact us at office@t2spremium.eu, by WhatsApp on +34 663 44 32 43, or at our offices at Carrer de Rosselló 217, Barcelona (+34 936 459 817), and Calle José Ortega y Gasset 73, Madrid (+34 911 563 317).",
      ],
    },
    {
      title: "Information we collect",
      paragraphs: [
        "We collect information you choose to give us when you ask for a quote, discuss a partnership, or contact us by email, phone or WhatsApp.",
      ],
      items: [
        "Quote form: your name, email, phone or WhatsApp number, whether you are a student, parent or guardian, institution or agency, destination city, expected arrival date, the help you need, and any additional message.",
        "Partnership form: organisation name and type, contact name, work email, phone number, campus or destination, expected intake, estimated student numbers, partnership model, and your message.",
        "For both forms, we also record that you confirmed reading this policy and which version applied.",
        "Messages and details you share with us directly by email, phone, WhatsApp or social media.",
        "Technical information: when you visit this website, our hosting provider may record your IP address, browser type, the pages requested and the time of your visit in server logs.",
      ],
      after: [
        "Fields marked with an asterisk are required. Without them we cannot process your enquiry. All other fields are optional.",
        "Please leave passport numbers, medical details, student records and other sensitive information out of the website forms.",
      ],
    },
    {
      title: "Information we need for our services",
      paragraphs: [
        "If you go ahead with a service, we may ask for more information. We ask only for what the agreed service needs. Depending on that service, this can include:",
      ],
      items: [
        "Arrival and relocation: flight and arrival details, your address in Spain and key collection arrangements.",
        "Accommodation: campus address, timetable, budget, move-in dates, length of stay and the documents a landlord or residence asks for in a rental application.",
        "Immigration and documents: passport and identity details, date of birth, nationality, NIE or TIE details, proof of address, enrolment, insurance and financial means, and other documents required for a visa, registration or renewal.",
        "Academic recognition: certificates, transcripts and details of your previous studies.",
        "Bank and insurance setup: the identity and contact details the bank or insurer requires.",
        "Family support and guardianship: contact details of parents or legal guardians, emergency contacts, school details and the documents needed for local representation.",
        "Billing: the details needed to invoice and record payment for our services. This website does not take payments.",
      ],
      after: [
        "Some services, such as hospital assistance, guardianship or visa support, may involve health information. We handle it only when it is needed, with explicit consent or, in an emergency where consent cannot be given, to protect someone’s vital interests.",
      ],
    },
    {
      title: "Information about other people",
      paragraphs: [
        "Most of the information we hold comes from you. We may also receive information about a student from a parent or guardian, or from a school, university, education agency or programme organiser that refers the student to us.",
        "If you give us someone else’s details, please make sure you are allowed to share them and that the person knows about this policy. When we receive your information from someone else, we will tell you who we are and how we use it, unless you already have that information.",
      ],
    },
    {
      title: "How we use it",
      paragraphs: ["We use personal information to:"],
      items: [
        "reply to your enquiry and prepare a quote",
        "arrange and deliver a service you ask for",
        "keep parents or guardians informed where this has been agreed",
        "discuss and manage a partnership with an institution or agency",
        "keep records of the support we provide, invoice and manage payments",
        "keep this website and its forms secure and prevent spam",
        ...(analyticsOn ? ["understand how visitors use this website, if you allow analytics cookies"] : []),
        "meet legal obligations and handle complaints or legal claims",
      ],
      after: [
        "We do not sell personal information. We do not use website enquiries for unrelated marketing.",
        "Our team reviews every enquiry. We do not make decisions about you based solely on automated processing, including profiling.",
      ],
    },
    {
      title: "Legal bases",
      paragraphs: ["We rely on the following legal bases under the GDPR:"],
      items: [
        "Steps before a contract and performance of a contract: to prepare a quote you asked for and to deliver the service you book.",
        "Legitimate interests: to answer general and partnership enquiries, keep this website secure, prevent spam, show public reviews of our work and defend legal claims.",
        "Legal obligation: to keep the accounting and tax records the law requires and to respond to lawful requests from authorities.",
        `Consent: to share updates about an adult student with family members, to publish a student’s testimonial, ${analyticsOn ? "to use analytics cookies, " : ""}and in other cases where we ask for your permission.`,
        "Explicit consent or vital interests: for health information, as described above.",
      ],
      after: [
        "The privacy checkbox on our forms confirms that you have read this policy. It is not a request for marketing messages.",
      ],
    },
    {
      title: "How our forms are delivered",
      paragraphs: [
        "We use Formspree, a form-handling service provided by Formspree, Inc., to receive the quote and partnership forms on this website. When you submit a form, your answers go to Formspree, which stores a copy and forwards them to our team by email.",
        "Formspree may also collect technical information when you submit a form, such as your IP address, browser type, the time of submission and the website the form came from. This helps deliver the form and protect it from spam. Your browser contacts Formspree only when you submit a form.",
        "If you prefer not to use the form, you can email or call us directly.",
      ],
      links: [{ href: "https://formspree.io/legal/privacy-policy/", label: "Formspree Privacy Policy" }],
    },
    {
      title: "Who we share it with",
      paragraphs: ["We share information only when needed:"],
      items: [
        "with people at T2S Premium who handle your enquiry or service, including the local guardian appointed for a student",
        `with providers who work on our behalf: Formspree for website forms, Hostinger for website hosting, Google Workspace for email, ${analyticsOn ? "Google Analytics for website statistics, " : ""}and other providers we use to store documents and communicate with you`,
        "with landlords, student residences, housing agencies and transfer providers when we arrange accommodation or arrival for you",
        "with banks, insurers, notaries, translators and other professionals involved in a service you asked for",
        "with schools, universities and institutions when this is part of the agreed support",
        "with immigration offices, consulates, town halls, education authorities and other public bodies for the procedures you ask us to help with",
        "with hospitals and emergency services in an urgent situation",
        "with accountants and advisers, and with public authorities or courts when the law requires it",
      ],
      after: [
        "Authorities, banks, insurers and housing providers handle the information they receive under their own responsibility and privacy rules.",
      ],
    },
    {
      title: "International transfers",
      paragraphs: [
        "Some of our providers process information outside the European Economic Area. Formspree hosts its service in the United States and states that it relies on the European Commission’s Standard Contractual Clauses for these transfers. Other providers, such as Google, may also transfer information under an adequacy decision or Standard Contractual Clauses.",
        "Many of our clients live outside the European Economic Area. We may send information to a parent, guardian, school or consulate in another country when this is needed to provide the service you asked for.",
        "You can email us for more information about these transfers and the safeguards that apply.",
      ],
      links: [{ href: "https://formspree.io/security/", label: "Formspree security and GDPR information" }],
    },
    {
      title: "How long we keep it",
      paragraphs: ["We keep personal information only for as long as we need it:"],
      items: [
        "Enquiries that do not lead to a service are kept for as long as needed to respond and follow up, and are then deleted.",
        "Copies of form submissions held by Formspree remain there until they are deleted. Formspree may keep some technical records for longer under its own policy.",
        "Client records are kept while we provide the service and afterwards for the period in which legal claims can be made, which is generally five years under Spanish civil law.",
        "Invoices and accounting records are kept for the periods required by Spanish tax and commercial law, generally between four and six years.",
        "Information used on the basis of consent is kept until you withdraw consent or it is no longer needed.",
        "Server logs are kept for a limited period set by our hosting provider for security purposes.",
      ],
    },
    {
      title: "Students under 18",
      paragraphs: [
        "Academic guardianship, supervised handover and family support can involve a student under 18. Enquiries about a minor should be made by a parent or legal guardian.",
        "For an initial conversation, we ask only for general details such as the destination city, programme dates, the student’s age on arrival and what the school has requested. Please leave the student’s name out of the form. Identity documents and medical details should be shared later through a secure channel we agree with you.",
        "For guardianship, we use the date of birth on the student’s passport to confirm the period of cover. We handle the documents needed for the notarised guardianship letter and share information with the school, the relevant authorities and, in an urgent situation, medical staff, within the scope agreed with the family.",
        "In Spain, children under 14 cannot give valid consent to the processing of their personal information. In that case, consent must come from a parent or legal guardian.",
      ],
    },
    {
      title: "Family updates",
      paragraphs: [
        "When a family arranges support, we agree with the student which topics we will report on and who will receive updates. If the student is 18 or over, we share updates with parents or other family members only with the student’s permission, even when a family member pays for the service. The student can change or withdraw that permission at any time.",
        "For students under 18, we keep parents or legal guardians informed as agreed, including in urgent situations.",
      ],
    },
    {
      title: "Institutions and partners",
      paragraphs: [
        "We use the contact details of people who represent institutions and agencies to discuss and manage our working relationship.",
        "Under our referral model, students contact and book with us directly. If an institution or agency needs to share student information with us, for example for a cohort programme, we agree in advance what will be shared, each party’s responsibilities and what reporting the institution will receive. Please do not send individual student records through the partnership form.",
      ],
    },
    {
      title: "Reviews and testimonials",
      paragraphs: [
        "Our homepage shows a selection of public Google reviews, including the reviewer’s name and the text of the review, and previews of student testimonials from our Instagram account.",
        "These reviews and preview images are stored on our website, so displaying them does not load content from Google or Instagram. A testimonial opens on Instagram only if you select it.",
        "If your review or testimonial appears here and you would like it removed from this website, email office@t2spremium.eu and we will take it down.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and browser storage",
      paragraphs: [
        analyticsOn
          ? "This website uses necessary browser storage and, only with your consent, analytics cookies. We do not use advertising cookies. Our fonts and images are served from our own website, and we do not embed third-party videos, maps or social media feeds."
          : "This website does not currently use advertising or analytics cookies. Our fonts and images are served from our own website, and we do not embed third-party videos, maps or social media feeds.",
        "Your browser keeps the following necessary information:",
      ],
      items: [
        "t2s_consent remembers your cookie choice for up to 12 months.",
        "t2s_city remembers the destination you chose. It is cleared when you close the browser tab.",
        "t2s_org remembers that you are enquiring for an education agency when you move from the quote form to the partnership form. It is cleared once the partnership form opens.",
      ],
      after: [
        "This information stays in your browser and is used only to provide the features you asked for, so it does not require consent.",
        analyticsOn
          ? "If you accept analytics cookies, we use Google Analytics, provided by Google Ireland Limited, to measure visits to this website. It collects information such as the pages you view, how you reached the site, your device and browser, and your approximate location. Its cookies, _ga and _ga_<ID>, last up to two years. Google may process this information in the United States under the EU-US Data Privacy Framework or Standard Contractual Clauses."
          : "We are preparing to use Google Analytics to measure visits to this website. It is not active yet, so accepting analytics cookies in the banner has no effect for now. We will update this section and ask for your choice again before it is switched on.",
        "You can accept, reject or change your choice at any time using Cookie settings at the bottom of every page. You can also clear cookies and stored data in your browser settings.",
      ],
      links: analyticsOn
        ? [{ href: "https://policies.google.com/technologies/partner-sites", label: "How Google uses information from sites that use its services" }]
        : undefined,
    },
    {
      title: "Your rights",
      paragraphs: ["You have the right to:"],
      items: [
        "access the personal information we hold about you",
        "have inaccurate or incomplete information corrected",
        "have your information deleted",
        "restrict how we use your information",
        "object to processing based on our legitimate interests",
        "receive the information you gave us in a portable format",
        "withdraw your consent at any time, without affecting processing that took place before",
      ],
      after: [
        "To use these rights, email office@t2spremium.eu or write to either of our offices. This is free of charge. We may ask you to confirm your identity, and we will reply within one month. If a request is complex, the law allows us to extend this by up to two more months, and we will let you know.",
        "You can also complain to the Spanish Data Protection Agency or to the data protection authority in the EU country where you live or work.",
      ],
      links: [{ href: "https://www.aepd.es/", label: "Agencia Española de Protección de Datos" }],
    },
    {
      title: "Security",
      paragraphs: [
        "We take reasonable steps to protect personal information and limit access to the people who need it. Form submissions are sent over an encrypted connection. No website or email transmission is completely secure. If you need to send documents, contact us first so we can agree a suitable way to receive them.",
      ],
    },
    {
      title: "WhatsApp, social media and other websites",
      paragraphs: [
        "If you contact us on WhatsApp, Instagram or Facebook, we use your messages to reply to you. These services, provided by Meta, also process your information under their own privacy policies and may transfer it outside the European Economic Area. You can always contact us by email or phone instead.",
        "This website links to other sites, including official sources in the Student Hub. Their privacy practices are their own.",
      ],
      links: [
        { href: "https://www.whatsapp.com/legal/privacy-policy-eea", label: "WhatsApp Privacy Policy" },
        { href: "https://www.facebook.com/privacy/policy/", label: "Meta Privacy Policy (Instagram and Facebook)" },
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy when our services, providers or legal requirements change. The date at the top of this page shows when it was last changed.",
      ],
    },
  ] as PrivacySection[],
};

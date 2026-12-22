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
  title: "Let’s plan your move to Spain.",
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
  image: { src: "/images/barcelona-city.jpg", alt: "Barcelona rooftops in late-day light", slot: "barcelona-page" },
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
  image: { src: "/images/madrid-city.jpg", alt: "A leafy Madrid street in the evening", slot: "madrid-page" },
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
  title: "We remember our first days in Spain.",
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

export const privacyPage = {
  seo: {
    title: "Privacy Policy | T2S Premium",
    description:
      "How T2S Premium collects, uses and protects personal information when you visit this website or contact our Barcelona and Madrid team.",
    canonical: `${origin}/privacy-policy/`,
  } satisfies Seo,
  label: "Privacy Policy",
  title: "Privacy Policy",
  intro: "How we collect, use and protect personal information when you visit this website or contact T2S Premium.",
  updated: "22 December 2026",
  sections: [
    {
      title: "Who is responsible",
      paragraphs: [
        "T2S Premium is responsible for the personal information described in this policy. This website is t2spremium.eu.",
        "You can contact us at office@t2spremium.eu, by WhatsApp on +34 663 44 32 43, or at our offices at Carrer de Rosselló 217, Barcelona, and Calle José Ortega y Gasset 73, Madrid.",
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
        "Messages you send us directly by email, phone or WhatsApp.",
      ],
      after: [
        "During a visit, your browser may store a city or organisation choice for that session so the forms stay consistent. This website does not use advertising or analytics cookies.",
        "Please leave passport numbers, medical details, student records and other sensitive information out of the website forms.",
      ],
    },
    {
      title: "How we use it",
      paragraphs: ["We use personal information to:"],
      items: [
        "reply to your enquiry and prepare a quote",
        "arrange and deliver a service you ask for",
        "discuss a partnership with an institution or agency",
        "keep records of the support we provide",
        "meet legal obligations",
      ],
      after: [
        "We do not sell personal information. We do not use website enquiries for unrelated marketing.",
      ],
    },
    {
      title: "Legal bases",
      paragraphs: [
        "Under the GDPR and Spanish data protection law, we process personal information to take steps at your request before a contract, to perform a contract, because of our legitimate interest in answering enquiries and operating this website, to meet a legal obligation, or where we ask for your consent.",
        "The privacy checkbox on our forms confirms that you have read this policy. It is not a request for marketing messages.",
      ],
    },
    {
      title: "Who we share it with",
      paragraphs: ["We share information only when needed:"],
      items: [
        "with people at T2S Premium who handle your enquiry or service",
        "with providers who help us host the website, receive messages and communicate with you",
        "with a housing provider, school or other party when that sharing is needed for a service you asked us to arrange",
        "with public authorities when the law requires it",
      ],
      after: [
        "If you follow a link to WhatsApp, Instagram or Facebook, that service processes your information under its own privacy policy.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep enquiry information for as long as needed to respond and follow up. If you become a client, we keep the information needed for the service and for any period required by law, accounting rules, or the defence of legal claims.",
        "A city or organisation choice stored in your browser lasts only for the current browser session.",
      ],
    },
    {
      title: "Students under 18",
      paragraphs: [
        "Academic guardianship and family support can involve a student under 18. Enquiries about a minor should be made by a parent or legal guardian.",
        "For an initial conversation, we ask only for the information needed to understand the request. Identity documents and medical details should be shared later through a secure channel we agree with you, not through the public form.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can ask to access, correct or delete your information, restrict or object to certain processing, or receive a copy of information you provided. Where processing is based on consent, you can withdraw that consent.",
        "To use these rights, email office@t2spremium.eu. You can also complain to the Spanish Data Protection Agency.",
      ],
      links: [{ href: "https://www.aepd.es/", label: "Agencia Española de Protección de Datos" }],
    },
    {
      title: "Security",
      paragraphs: [
        "We take reasonable steps to protect personal information. No website or email transmission is completely secure. If you need to send documents, contact us first so we can agree a suitable way to receive them.",
      ],
    },
    {
      title: "Links to other websites",
      paragraphs: [
        "This website links to other sites, including official sources in the Student Hub. Their privacy practices are their own.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy. The date at the top of this page shows when it was last changed.",
      ],
    },
  ],
};

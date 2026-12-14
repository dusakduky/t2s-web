import type { Seo } from "../lib/seo";

const origin = "https://t2spremium.eu";

export type GuideLink = { href: string; title: string };
export type GuideSource = { href: string; label: string };
export type GuideTopic = { href: string; label: string };

export type Guide = {
  slug: string;
  seo: Seo;
  topics: GuideTopic[];
  topicKeys: readonly string[];
  title: string;
  intro: string;
  published: string;
  sections: readonly { title: string; text: string }[];
  sources: readonly GuideSource[];
  support: { href: string; label: string };
  cta: { href: string; label: string };
  related: readonly GuideLink[];
  body: string;
};

export const hubSeo: Seo = {
  title: "Student Hub for International Students in Spain | T2S Premium",
  description:
    "Read practical guides for moving to Barcelona or Madrid, finding student housing, preparing documents and arranging support for a student under 18.",
  canonical: `${origin}/student-hub/`,
};

export const hubCopy = {
  label: "THE T2S PREMIUM STUDENT HUB",
  title: "Your guide to studying and living in Spain.",
  text: "Expert advice, practical guides and everything you need to prepare for your next chapter.",
  searchLabel: "Search student guides",
  searchPlaceholder: "Search student guides…",
  search: "Search",
  featured: "Featured guides",
  all: "All guides",
  clear: "Clear filters",
  none: "No guides found. Try a different term or clear the filters.",
  closerTitle: "Need more than advice?",
  closerText: "Our local relocation experts are here to help.",
  closer: { href: "/get-a-quote/?service=relocation", label: "Get My Relocation Quote" },
};

export const hubTopicCards = [
  { key: "moving", href: "/student-hub/?topic=moving", title: "Moving to Spain", text: "Prepare for your arrival." },
  { key: "paperwork", href: "/student-hub/?topic=paperwork", title: "Paperwork & Immigration", text: "Understand your documents." },
  { key: "accommodation", href: "/student-hub/?topic=accommodation", title: "Accommodation", text: "Find your new home." },
  { key: "parents", href: "/student-hub/?topic=parents", title: "Parents & Guardianship", text: "Support your child abroad." },
  { key: "life", href: "/student-hub/?topic=life", title: "Student Life in Spain", text: "Discover your new city." },
] as const;

const paperwork = { href: "/student-hub/?topic=paperwork", label: "Paperwork & Immigration" };
const accommodation = { href: "/student-hub/?topic=accommodation", label: "Accommodation" };
const moving = { href: "/student-hub/?topic=moving", label: "Moving to Spain" };
const life = { href: "/student-hub/?topic=life", label: "Student Life in Spain" };
const parents = { href: "/student-hub/?topic=parents", label: "Parents & Guardianship" };

export const guides: readonly Guide[] = [
  {
    slug: "nie-vs-tie",
    seo: {
      title: "NIE vs TIE for Students in Spain | T2S Premium",
      description:
        "Find out what your NIE identifies, what the TIE shows and which questions to ask before booking a student paperwork appointment in Spain.",
      canonical: `${origin}/student-hub/nie-vs-tie/`,
    },
    topics: [paperwork],
    topicKeys: ["paperwork"],
    title: "NIE vs TIE: What International Students Need to Know",
    intro:
      "Your university asks for an NIE. A friend says you need an appointment for a TIE. Before you book anything, check the exact wording of the request and the documents you already have.",
    published: "2026-12-13",
    sections: [
      {
        title: "Where do I find my NIE?",
        text: "The Número de Identidad de Extranjero is your personal identification number in Spain. Look for the letters NIE on your visa, official decision or other Spanish immigration documents. If you find the number, save it securely. If the university only needs a number for enrolment, ask whether the document you already have is enough.",
      },
      {
        title: "What does the TIE show?",
        text: "The Tarjeta de Identidad de Extranjero is a physical card that records the holder’s immigration status. A printed NIE on a document tells you which number you have. To check whether a card application is part of your next steps, read the instructions for your specific authorisation.",
      },
      {
        title: "Which appointment should I look for?",
        text: "Write down your nationality, the dates on your authorisation, your entry date and the province where you live. Check the official instructions promptly for the applicable deadline. A first card, a renewal and EU citizen registration have different procedures. A classmate’s appointment may be for a different situation.",
      },
      {
        title: "What if I am still unsure?",
        text: "Send the office that requested the document a short question. “Do you need my identification number, evidence of my current status or a copy of a particular card?” When asking T2S Premium for initial help, describe the document and the deadline. Keep passport scans out of the enquiry form.",
      },
    ],
    sources: [
      {
        href: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/ciudadanos-de-la-union-europea/numero-de-Identidad-de-extranjero-nie/",
        label: "Spanish Ministry of the Interior • NIE",
      },
      {
        href: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/regimen-general/tarjeta-de-identidad-de-extranjero",
        label: "Spanish Ministry of the Interior • TIE",
      },
    ],
    support: { href: "/services/immigration-and-documents/", label: "Explore support" },
    cta: { href: "/get-a-quote/?service=documents", label: "Get Help With My Documents" },
    related: [
      { href: "/student-hub/student-accommodation-spain/", title: "How to Find Student Accommodation in Spain Safely" },
      { href: "/student-hub/empadronamiento/", title: "Empadronamiento Explained for International Students" },
    ],
    body: "Where do I find my NIE? The Número de Identidad de Extranjero is your personal identification number in Spain. Look for the letters NIE on your visa, official decision or other Spanish immigration documents. If you find the number, save it securely. If the university only needs a number for enrolment, ask whether the document you already have is enough. What does the TIE show? The Tarjeta de Identidad de Extranjero is a physical card that records the holder’s immigration status. A printed NIE on a document tells you which number you have. To check whether a card application is part of your next steps, read the instructions for your specific authorisation. Which appointment should I look for? Write down your nationality, the dates on your authorisation, your entry date and the province where you live. Check the official instructions promptly for the applicable deadline. A first card, a renewal and EU citizen registration have different procedures. A classmate’s appointment may be for a different situation. What if I am still unsure? Send the office that requested the document a short question. “Do you need my identification number, evidence of my current status or a copy of a particular card?” When asking T2S Premium for initial help, describe the document and the deadline. Keep passport scans out of the enquiry form.",
  },
  {
    slug: "student-accommodation-spain",
    seo: {
      title: "Finding Student Accommodation in Spain | T2S Premium",
      description:
        "Compare rooms and residences, check a listing from abroad and find out what to confirm in writing before paying a student housing deposit in Spain.",
      canonical: `${origin}/student-hub/student-accommodation-spain/`,
    },
    topics: [accommodation],
    topicKeys: ["accommodation"],
    title: "How to Find Student Accommodation in Spain Safely",
    intro:
      "You have found a bright room near campus and the advertiser wants a deposit today. Before paying, make sure you can answer three questions. Which room are you booking? Who can rent it to you? What happens if your plans change?",
    published: "2026-12-08",
    sections: [
      {
        title: "Calculate the full cost",
        text: "Compare a residence, a room in a shared flat and a private apartment over the same dates. List the first payment, refundable deposit, monthly rent, bills, cleaning and any fees separately. Ask about minimum stays and whether the room is available during holidays. Include the cost of getting to your actual campus.",
      },
      {
        title: "Check the listing independently",
        text: "Search the photos online and compare the address, price and contact details across listings. Contact a residence through its official website. For a private room, arrange a viewing or ask someone you trust to visit. If a video tour is your only option, ask to see the particular bedroom, shared spaces and building entrance in one continuous call.",
      },
      {
        title: "Confirm what you are paying for",
        text: "Ask for the written terms, including the room identifier, dates, cancellation rules and deposit return process. Confirm who has authority to rent the room and check the payment recipient. A sudden change of bank account or pressure to leave a booking platform is a reason to pause and verify independently.",
      },
      {
        title: "Prepare for key collection",
        text: "Get the handover address, contact number and late arrival arrangements in writing. Save your confirmation and receipts. When you collect the keys, photograph existing damage and send the dated record to the provider. Keep a copy of their reply.",
      },
    ],
    sources: [
      {
        href: "https://www.incibe.es/sites/default/files/docs/guia_fraudes/guia-fraudes-online.pdf#page=7",
        label: "INCIBE • False rental listings, page 7",
      },
    ],
    support: { href: "/services/student-accommodation/", label: "Explore support" },
    cta: { href: "/get-a-quote/?service=housing", label: "Get Accommodation Support" },
    related: [
      { href: "/student-hub/empadronamiento/", title: "Empadronamiento Explained for International Students" },
      { href: "/student-hub/moving-to-barcelona/", title: "Moving to Barcelona: Your Pre-Arrival Checklist" },
    ],
    body: "Calculate the full cost Compare a residence, a room in a shared flat and a private apartment over the same dates. List the first payment, refundable deposit, monthly rent, bills, cleaning and any fees separately. Ask about minimum stays and whether the room is available during holidays. Include the cost of getting to your actual campus. Check the listing independently Search the photos online and compare the address, price and contact details across listings. Contact a residence through its official website. For a private room, arrange a viewing or ask someone you trust to visit. If a video tour is your only option, ask to see the particular bedroom, shared spaces and building entrance in one continuous call. Confirm what you are paying for Ask for the written terms, including the room identifier, dates, cancellation rules and deposit return process. Confirm who has authority to rent the room and check the payment recipient. A sudden change of bank account or pressure to leave a booking platform is a reason to pause and verify independently. Prepare for key collection Get the handover address, contact number and late arrival arrangements in writing. Save your confirmation and receipts. When you collect the keys, photograph existing damage and send the dated record to the provider. Keep a copy of their reply.",
  },
  {
    slug: "empadronamiento",
    seo: {
      title: "Student Empadronamiento in Spain | T2S Premium",
      description:
        "Prepare for address registration in Barcelona or Madrid. See what to ask about a room contract, a shared flat or a student residence.",
      canonical: `${origin}/student-hub/empadronamiento/`,
    },
    topics: [paperwork],
    topicKeys: ["paperwork"],
    title: "Empadronamiento Explained for International Students",
    intro:
      "Empadronamiento is the process of registering where you usually live on the local municipal register, the padrón. Your starting point is the town hall for your home address, even if your classes are in a different municipality.",
    published: "2026-12-01",
    sections: [
      {
        title: "Start with your address",
        text: "Check the municipality, street name, building number, floor and door on your agreement. Compare them with the details your housing provider uses. If you already live in the city and have moved flats, look for the change of address procedure, called cambio de domicilio.",
      },
      {
        title: "What if I rent one room?",
        text: "Find the page of the agreement naming you, the property and the rental dates. Madrid’s guidance includes room rental contracts and lists extra evidence for some arrangements. If the contract is in a flatmate’s name, check which person can authorise registration and what documents they must supply.",
      },
      {
        title: "What if I live in a residence?",
        text: "Ask reception how it handles empadronamiento and who signs the relevant paperwork. Barcelona lists a specific authorisation for collective accommodation. Ask whether that category applies to your building. Allow time for the residence team to prepare the paperwork before choosing an appointment.",
      },
      {
        title: "Before you apply",
        text: "Open the current municipal checklist and check which identity document, proof of address, signatures and submission method apply to you. Keep your submission receipt. If another office asks for proof of registration, request the exact name of the document it accepts and check how recently it must have been issued.",
      },
    ],
    sources: [
      {
        href: "https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/es/ciudadano/descripcio/T135i/PTCIU.html",
        label: "Barcelona City Council • Municipal registration",
      },
      {
        href: "https://sede.madrid.es/portal/site/tramites/menuitem.62876cb64654a55e2dbd7003a8a409a0/?vgnextchannel=39947baa51d49610VgnVCM1000008a4a900aRCRD&vgnextoid=3e3debb41f6e2410VgnVCM2000000c205a0aRCRD",
        label: "Madrid City Council • Municipal registration",
      },
    ],
    support: { href: "/services/immigration-and-documents/", label: "Explore support" },
    cta: { href: "/get-a-quote/?service=padron", label: "Get Registration Support" },
    related: [
      { href: "/student-hub/moving-to-barcelona/", title: "Moving to Barcelona: Your Pre-Arrival Checklist" },
      { href: "/student-hub/moving-to-madrid/", title: "Moving to Madrid: Your Pre-Arrival Checklist" },
    ],
    body: "Start with your address Check the municipality, street name, building number, floor and door on your agreement. Compare them with the details your housing provider uses. If you already live in the city and have moved flats, look for the change of address procedure, called cambio de domicilio. What if I rent one room? Find the page of the agreement naming you, the property and the rental dates. Madrid’s guidance includes room rental contracts and lists extra evidence for some arrangements. If the contract is in a flatmate’s name, check which person can authorise registration and what documents they must supply. What if I live in a residence? Ask reception how it handles empadronamiento and who signs the relevant paperwork. Barcelona lists a specific authorisation for collective accommodation. Ask whether that category applies to your building. Allow time for the residence team to prepare the paperwork before choosing an appointment. Before you apply Open the current municipal checklist and check which identity document, proof of address, signatures and submission method apply to you. Keep your submission receipt. If another office asks for proof of registration, request the exact name of the document it accepts and check how recently it must have been issued.",
  },
  {
    slug: "moving-to-barcelona",
    seo: {
      title: "Moving to Barcelona as a Student | T2S Premium",
      description:
        "Plan your trip from Barcelona airport, check the commute to your faculty and arrange key collection before your first week as a student.",
      canonical: `${origin}/student-hub/moving-to-barcelona/`,
    },
    topics: [moving, life],
    topicKeys: ["moving", "life"],
    title: "Moving to Barcelona: Your Pre-Arrival Checklist",
    intro:
      "Plan two journeys before you fly to Barcelona. The first takes you from your arrival terminal to the person with your keys. The second takes you from your front door to your first class.",
    published: "2026-11-24",
    sections: [
      {
        title: "Check your arrival terminal",
        text: "If you are flying into Barcelona El Prat, look up the terminal on your booking. The L9 Sud metro serves both T1 and T2. Check which tickets cover the airport stations before buying one. Save your route offline, including the station where you change lines and the nearest exit to your destination.",
      },
      {
        title: "Confirm the key handover",
        text: "Ask for the collection address and the building address separately. They may be different. Confirm the entry buzzer, floor, door and lift access if you are travelling with luggage. Send your host your expected arrival time at the property, allowing for baggage collection and travel. Agree on a backup plan for a delayed flight.",
      },
      {
        title: "Test the journey to your faculty",
        text: "Enter your exact teaching building into the TMB journey planner. Compare the route with the fewest transfers against the one with the shortest walk. If you are looking at a room near Zona Universitària, check whether your timetable actually puts you on that campus. Repeat the search for the trip home after your latest class.",
      },
      {
        title: "Set aside your first morning",
        text: "Walk the route to the nearest stop and find your faculty entrance. Ask the housing provider which address documents it can supply for registration. Put enrolment appointments and any personal paperwork deadlines in one calendar, together with the address for each appointment.",
      },
    ],
    sources: [
      { href: "https://www.tmb.cat/en/visit-barcelona/public-transport/metro-airport", label: "TMB • Barcelona airport by metro" },
      { href: "https://www.tmb.cat/en/barcelona/journey-planner", label: "TMB • Journey planner" },
    ],
    support: { href: "/barcelona/", label: "Explore support" },
    cta: { href: "/get-a-quote/?city=bcn", label: "Get My Barcelona Quote" },
    related: [
      { href: "/student-hub/moving-to-madrid/", title: "Moving to Madrid: Your Pre-Arrival Checklist" },
      { href: "/student-hub/guardianship-for-parents/", title: "Academic Guardianship in Spain: A Guide for Parents" },
    ],
    body: "Check your arrival terminal If you are flying into Barcelona El Prat, look up the terminal on your booking. The L9 Sud metro serves both T1 and T2. Check which tickets cover the airport stations before buying one. Save your route offline, including the station where you change lines and the nearest exit to your destination. Confirm the key handover Ask for the collection address and the building address separately. They may be different. Confirm the entry buzzer, floor, door and lift access if you are travelling with luggage. Send your host your expected arrival time at the property, allowing for baggage collection and travel. Agree on a backup plan for a delayed flight. Test the journey to your faculty Enter your exact teaching building into the TMB journey planner. Compare the route with the fewest transfers against the one with the shortest walk. If you are looking at a room near Zona Universitària, check whether your timetable actually puts you on that campus. Repeat the search for the trip home after your latest class. Set aside your first morning Walk the route to the nearest stop and find your faculty entrance. Ask the housing provider which address documents it can supply for registration. Put enrolment appointments and any personal paperwork deadlines in one calendar, together with the address for each appointment.",
  },
  {
    slug: "moving-to-madrid",
    seo: {
      title: "Moving to Madrid as a Student | T2S Premium",
      description:
        "Choose a Madrid address around your timetable, compare Metro, Cercanías and bus connections, and organise your first week on campus.",
      canonical: `${origin}/student-hub/moving-to-madrid/`,
    },
    topics: [moving, life],
    topicKeys: ["moving", "life"],
    title: "Moving to Madrid: Your Pre-Arrival Checklist",
    intro:
      "Before you shortlist rooms in Madrid, ask your course coordinator where your classes will take place. A university can have several campuses. A room close to the admissions office could leave you with a long journey to lectures.",
    published: "2026-11-17",
    sections: [
      {
        title: "Mark your weekly destinations",
        text: "Put your teaching building, library and any placement location on the same map. Ask which days you need to be at each address. If your course uses two campuses, plan the trip between them as well as the journey from home.",
      },
      {
        title: "Compare the return journey",
        text: "Use the Madrid regional transport authority’s network maps and timetables. Depending on the campus, compare Metro, Cercanías commuter rail and interurban buses. Check the last stretch on foot and the frequency of your connection after an evening seminar. Look up the fare zones you will cross before choosing a pass.",
      },
      {
        title: "Compare two rooms over a full week",
        text: "A room that saves 20 minutes each way gives you back three hours and 20 minutes over five campus days. Compare that time with the rent difference, travel costs and the number of changes. Write down one alternative route in case you miss your usual connection.",
      },
      {
        title: "Organise your first appointments",
        text: "Confirm when you can collect the keys and whether the office closes before you arrive. Check the municipality on your rental agreement before arranging local registration. Save your course induction details and plan a practice journey to campus at the time you will normally leave home.",
      },
    ],
    sources: [
      { href: "https://www.crtm.es/tu-transporte-publico/", label: "CRTM • Madrid regional transport network" },
      {
        href: "https://sede.madrid.es/portal/site/tramites/menuitem.62876cb64654a55e2dbd7003a8a409a0/?vgnextchannel=39947baa51d49610VgnVCM1000008a4a900aRCRD&vgnextoid=3e3debb41f6e2410VgnVCM2000000c205a0aRCRD",
        label: "Madrid City Council • Municipal registration",
      },
    ],
    support: { href: "/madrid/", label: "Explore support" },
    cta: { href: "/get-a-quote/?city=mad", label: "Get My Madrid Quote" },
    related: [
      { href: "/student-hub/guardianship-for-parents/", title: "Academic Guardianship in Spain: A Guide for Parents" },
      { href: "/student-hub/nie-vs-tie/", title: "NIE vs TIE: What International Students Need to Know" },
    ],
    body: "Mark your weekly destinations Put your teaching building, library and any placement location on the same map. Ask which days you need to be at each address. If your course uses two campuses, plan the trip between them as well as the journey from home. Compare the return journey Use the Madrid regional transport authority’s network maps and timetables. Depending on the campus, compare Metro, Cercanías commuter rail and interurban buses. Check the last stretch on foot and the frequency of your connection after an evening seminar. Look up the fare zones you will cross before choosing a pass. Compare two rooms over a full week A room that saves 20 minutes each way gives you back three hours and 20 minutes over five campus days. Compare that time with the rent difference, travel costs and the number of changes. Write down one alternative route in case you miss your usual connection. Organise your first appointments Confirm when you can collect the keys and whether the office closes before you arrive. Check the municipality on your rental agreement before arranging local registration. Save your course induction details and plan a practice journey to campus at the time you will normally leave home.",
  },
  {
    slug: "guardianship-for-parents",
    seo: {
      title: "Academic Guardianship in Spain for Parents | T2S Premium",
      description:
        "Planning a move to Spain for a student under 18? Check the school’s request, local representation, dates and family contact arrangements before booking.",
      canonical: `${origin}/student-hub/guardianship-for-parents/`,
    },
    topics: [parents],
    topicKeys: ["parents"],
    title: "Academic Guardianship in Spain: A Guide for Parents",
    intro:
      "If your child will arrive in Spain before turning 18, start with the exact wording of the school’s request. A local emergency contact, an adult authorised to act for your child and a person providing daily supervision can have very different responsibilities.",
    published: "2026-11-10",
    sections: [
      {
        title: "Ask the school for its requirements",
        text: "Request the relevant form, submission deadline and the dates it needs covered. Ask whether the school has its own requirements for the person it will accept. If your child is applying for a visa, check the instructions from the Spanish consulate handling the application separately.",
      },
      {
        title: "Map the dates",
        text: "Write down your child’s arrival, the first day of classes, planned trips home, the programme end date and when they turn 18. If your child arrives early or has a gap between programmes, ask who will be available during those days. Request written confirmation of the start and end of any service.",
      },
      {
        title: "Agree who does what",
        text: "Ask which meetings or appointments a representative can attend, how parents will be contacted and which decisions stay with the family. Confirm arrangements for evenings, weekends, accommodation and supervision separately. Walk through a realistic example together. If the school calls during an exam, who answers and who informs you?",
      },
      {
        title: "Request a written proposal",
        text: "For an initial conversation, share the destination city, programme dates, your child’s age on arrival and the school’s request in general terms. Keep names, passport copies and medical details out of the public form. Ask for the scope, exclusions, fee and any separate costs in writing before committing.",
      },
    ],
    sources: [
      {
        href: "https://inclusion.gob.es/web/migraciones/w/estancia-por-estudios",
        label: "Spanish Ministry of Migration • Higher education and post-compulsory secondary study",
      },
      {
        href: "https://www.exteriores.gob.es/es/EmbajadasConsulados/Paginas/index.aspx",
        label: "Spanish Ministry of Foreign Affairs • Embassy and consulate directory",
      },
    ],
    support: { href: "/services/academic-guardianship/", label: "Explore support" },
    cta: { href: "/get-a-quote/?service=guardian", label: "Request a Guardianship Quote" },
    related: [
      { href: "/student-hub/nie-vs-tie/", title: "NIE vs TIE: What International Students Need to Know" },
      { href: "/student-hub/student-accommodation-spain/", title: "How to Find Student Accommodation in Spain Safely" },
    ],
    body: "Ask the school for its requirements Request the relevant form, submission deadline and the dates it needs covered. Ask whether the school has its own requirements for the person it will accept. If your child is applying for a visa, check the instructions from the Spanish consulate handling the application separately. Map the dates Write down your child’s arrival, the first day of classes, planned trips home, the programme end date and when they turn 18. If your child arrives early or has a gap between programmes, ask who will be available during those days. Request written confirmation of the start and end of any service. Agree who does what Ask which meetings or appointments a representative can attend, how parents will be contacted and which decisions stay with the family. Confirm arrangements for evenings, weekends, accommodation and supervision separately. Walk through a realistic example together. If the school calls during an exam, who answers and who informs you? Request a written proposal For an initial conversation, share the destination city, programme dates, your child’s age on arrival and the school’s request in general terms. Keep names, passport copies and medical details out of the public form. Ask for the scope, exclusions, fee and any separate costs in writing before committing.",
  },
];

export const featuredGuides = guides.slice(0, 3);

export function guideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}

export function formatGuideDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

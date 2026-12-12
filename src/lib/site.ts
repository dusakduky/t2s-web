export const serviceLinks = [
  { href: "/services/student-relocation/", label: "Relocation & Arrival" },
  { href: "/services/student-accommodation/", label: "Accommodation" },
  { href: "/services/immigration-and-documents/", label: "Immigration & Documents" },
  { href: "/services/family-support/", label: "Family Support" },
  { href: "/services/remote-relocation/", label: "Remote Relocation" },
] as const;

export const hubTopics = [
  { href: "/student-hub/?topic=moving", label: "Moving to Spain" },
  { href: "/student-hub/?topic=paperwork", label: "Paperwork & Immigration" },
  { href: "/student-hub/?topic=accommodation", label: "Accommodation" },
  { href: "/student-hub/?topic=parents", label: "Parents & Guardianship" },
  { href: "/student-hub/?topic=life", label: "Student Life in Spain" },
] as const;

export const exploreLinks = [
  { href: "/services/", label: "Services" },
  { href: "/packages/", label: "Packages" },
  { href: "/services/academic-guardianship/", label: "Guardianship" },
  { href: "/for-institutions/", label: "For Institutions" },
  { href: "/student-hub/", label: "Student Hub" },
  { href: "/about-us/", label: "About Us" },
  { href: "/barcelona/", label: "Barcelona" },
  { href: "/madrid/", label: "Madrid" },
  { href: "/contact/", label: "Contact" },
] as const;

export const contacts = {
  email: "office@t2spremium.eu",
  mailto: "mailto:office@t2spremium.eu",
  whatsapp: "https://wa.me/34663443243",
  whatsappLabel: "WhatsApp · +34 663 44 32 43",
  instagram: "https://www.instagram.com/t2spremium/",
  facebook: "https://www.facebook.com/t2spremium",
  barcelona: {
    label: "Barcelona",
    address: "Carrer de Rosselló 217, Barcelona",
    phone: "+34 936 459 817",
    tel: "tel:+34936459817",
  },
  madrid: {
    label: "Madrid",
    address: "Calle José Ortega y Gasset 73, Madrid",
    phone: "+34 911 563 317",
    tel: "tel:+34911563317",
  },
} as const;

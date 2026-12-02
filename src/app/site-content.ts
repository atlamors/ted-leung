export const navigationLinks = [
  { label: "About me", href: "/about-me" },
  { label: "My work", href: "/my-work" },
  { label: "Connections", href: "/connections" },
  { label: "Let’s connect", href: "/contact" },
];

export const contactDetails = {
  email: "ted@g7ins.ca",
  emailHref: "mailto:ted@g7ins.ca",
  phone: "604 418 1746",
  phoneHref: "tel:+16044181746",
};

export const profile = {
  role: "Principal Partner & Owner",
  division: "Life & Wealth Division",
  qualifications: "BA · CAIB",
  licences: [
    { label: "Agent Level 2", number: "LIC-180413C126884R1" },
    { label: "Life", number: "LIC-180413C126181R1" },
  ],
};

export type BrandImage = {
  src: string;
  width: number;
  height: number;
  name: string;
};

export const group7 = {
  name: "Group\u00a07 Insurance Brokers",
  legalName: "Group\u00a07 Insurance Brokers Inc.",
  href: "https://www.group7insurance.ca/",
  logo: { src: "/images/logos/group-7.png", width: 300, height: 107, name: "Group 7 Insurance" },
  pillars: [
    { title: "Relationships", copy: "People come before policies, with time taken to understand each client’s life, family, business, and goals." },
    { title: "Trust", copy: "Honesty, transparency, and consistency build trust without pressure or unnecessary jargon." },
    { title: "Protection", copy: "Every recommendation starts with protecting what matters most to the client." },
    { title: "Expertise", copy: "Clear explanations help clients understand complex coverage and the fine print." },
    { title: "Service", copy: "Personal, attentive service is part of the brokerage’s everyday work." },
    { title: "Advocacy", copy: "The team stands beside clients when they need help with a claim." },
    { title: "Community", copy: "Local roots and a commitment to the communities it serves guide the brokerage." },
  ],
};

// Higher-quality insurer artwork, in Ted's email attachment order.
// Provenance and preparation are recorded in docs/logo-sources.md.
export const insuranceCompanyLogos: readonly (BrandImage & { href: string })[] = [
  { src: "/images/logos/optimum.svg", width: 3293, height: 800, name: "Optimum West Insurance Company Inc.", href: "https://www.optimum-general.com/en/british-columbia" },
  { src: "/images/logos/peace-hills-hq.png", width: 450, height: 200, name: "Peace Hills Insurance", href: "https://www.peacehillsinsurance.com/" },
  { src: "/images/logos/wawanesa.svg", width: 6687, height: 1314, name: "Wawanesa Insurance", href: "https://www.wawanesa.com/canada/" },
  { src: "/images/logos/aviva.svg", width: 130, height: 24, name: "Aviva", href: "https://www.aviva.ca/en/" },
  { src: "/images/logos/family.svg", width: 136, height: 42, name: "Family Insurance", href: "https://www.familyins.com/" },
  { src: "/images/logos/gore-mutual.svg", width: 744, height: 328, name: "Gore Mutual", href: "https://www.goremutual.ca/" },
  { src: "/images/logos/intact.svg", width: 160, height: 69, name: "Intact", href: "https://www.intact.ca/en/personal-insurance" },
  { src: "/images/logos/economical.svg", width: 570, height: 140, name: "Economical Insurance", href: "https://www.economical.com/en/" },
  { src: "/images/logos/icbc-autoplan.svg", width: 226, height: 56, name: "ICBC Autoplan", href: "https://www.icbc.com/insurance" },
];

// Single source of truth for contact details and the three core services,
// so every page shows the exact same (trustworthy) information.

export const site = {
  name: "Horizon Group",
  tagline: "Study Services",
  address: "Meşrutiyet Cad. 10/59, Çankaya – Ankara, Turkey",
  addressShort: "Çankaya, Ankara",
  phones: [
    { display: "0534 215 46 51", tel: "+905342154651" },
    { display: "0539 887 08 30", tel: "+905398870830" },
  ],
  whatsapp: "https://wa.me/905342154651",
  email: "info@horizonstudy.org",
  website: { display: "www.horizonstudy.org", href: "https://www.horizonstudy.org" },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Me%C5%9Frutiyet+Cad.+10%2F59+%C3%87ankaya+Ankara",
};

export const services = [
  {
    icon: "translate",
    title: "Certified Translation",
    slug: "certified-translation",
    short: "Sworn translations accepted by all official institutions",
    desc: "We provide sworn and certified translation services to and from all languages, accepted by official authorities and institutions across Turkey and abroad.",
  },
  {
    icon: "graduation",
    title: "University Admissions",
    slug: "university-admissions",
    short: "Full application support to private universities",
    desc: "We assist students in securing admissions to private universities, including application preparation, document submission, and follow-up until acceptance.",
  },
  {
    icon: "stamp",
    title: "Document Legalization",
    slug: "document-legalization",
    short: "Ministry of Foreign Affairs & embassy legalization",
    desc: "We manage the legalization of certificates and official documents through the Turkish Ministry of Foreign Affairs and relevant embassies.",
  },
] as const;

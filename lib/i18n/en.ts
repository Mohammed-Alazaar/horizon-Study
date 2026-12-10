import { privacyEnSections, privacyEnIntro, termsEnSections, termsEnIntro } from "./legal-en";

const en = {
  meta: {
    title: "Horizon Group – Study & Document Services in Ankara",
    description:
      "Certified translation, university admissions, and document legalization in Ankara, Turkey. Trusted by 500+ students.",
  },
  common: {
    home: "Home",
    tagline: "Study Services",
    freeConsultation: "Free Consultation",
    getFreeConsultation: "Get Free Consultation",
    bookFreeConsultation: "Book Free Consultation",
    contactUs: "Contact Us",
    learnMore: "Learn more",
    minRead: "min read",
    turkey: "Turkey",
    listSep: ", ",
    address: "Address",
    phone: "Phone",
    email: "Email",
    website: "Website",
    whatsappAria: "Chat on WhatsApp",
    toggleMenu: "Toggle menu",
    lightMode: "Switch to light mode",
    darkMode: "Switch to dark mode",
    switchLanguage: "العربية",
    switchLanguageAria: "Switch to Arabic",
    officeIn: "Office in Çankaya, Ankara, Turkey",
    address_full: "Meşrutiyet Cad. 10/59, Çankaya – Ankara, Turkey",
    address_short: "Meşrutiyet Cad. 10/59, Çankaya – Ankara",
  },
  nav: {
    services: "Services",
    universities: "Universities",
    blog: "Blog",
    about: "About",
    contact: "Contact",
  },
  services: [
    {
      slug: "certified-translation",
      icon: "translate",
      title: "Certified Translation",
      short: "Sworn translations accepted by all official institutions",
      desc: "We provide sworn and certified translation services to and from all languages, accepted by official authorities and institutions across Turkey and abroad.",
      metaDesc: "Sworn and certified translation services accepted by all official institutions in Turkey.",
      details: [
        "Certified (sworn) translations for all official languages",
        "Academic transcripts, diplomas, and certificates",
        "Birth, marriage, and civil status documents",
        "Legal contracts and court documents",
        "Fast turnaround — same-day service available",
      ],
      content: `<h2>What is a Certified Translation?</h2>
<p>A certified translation is a translation accompanied by a signed statement from the translator attesting to the accuracy and completeness of the translation. In Turkey, this is known as a <strong>sworn translation</strong> (yeminli tercüme).</p>
<h2>What Documents Can We Translate?</h2>
<ul>
<li>Academic diplomas, transcripts, and certificates</li>
<li>Birth, death, and marriage certificates</li>
<li>National identity documents and passports</li>
<li>Legal contracts and agreements</li>
<li>Court orders and legal judgments</li>
<li>Medical records and reports</li>
</ul>
<h2>Why Choose Horizon Group?</h2>
<p>Our translators are certified by Turkish notaries and officially registered as sworn translators. Every translation we deliver is accepted by universities, government offices, notaries, and courts across Turkey.</p>`,
    },
    {
      slug: "university-admissions",
      icon: "graduation",
      title: "University Admissions",
      short: "Full application support to private universities",
      desc: "We assist students in securing admissions to private universities, including application preparation, document submission, and follow-up until acceptance.",
      metaDesc: "Full application support to Ankara's leading private universities.",
      details: [
        "Full admission guidance for 5 partner universities",
        "Application form preparation and submission",
        "Document collection and certification",
        "Scholarship and discount negotiation",
        "Follow-up with university admissions offices",
      ],
      content: `<h2>How We Help</h2>
<p>Navigating university admissions in Turkey as an international student can be complex. Our team handles the entire process — from choosing the right program to receiving your acceptance letter.</p>
<h2>Our Process</h2>
<ul>
<li><strong>Free Consultation:</strong> We assess your documents and recommend the best universities for your profile.</li>
<li><strong>Application Preparation:</strong> We complete and review your application forms.</li>
<li><strong>Document Submission:</strong> We submit certified copies of all required documents.</li>
<li><strong>Follow-Up:</strong> We liaise with university admissions offices on your behalf.</li>
<li><strong>Acceptance:</strong> We guide you through enrollment and registration.</li>
</ul>
<h2>Partner Universities</h2>
<p>We work with leading private universities across Turkey. Browse our <a href="/universities">partner universities</a> to see programs, languages, and tuition fees.</p>`,
    },
    {
      slug: "document-legalization",
      icon: "stamp",
      title: "Document Legalization",
      short: "Ministry of Foreign Affairs & embassy legalization",
      desc: "We manage the legalization of certificates and official documents through the Turkish Ministry of Foreign Affairs and relevant embassies.",
      metaDesc: "Ministry of Foreign Affairs and embassy legalization for all official documents.",
      details: [
        "Ministry of Foreign Affairs legalization",
        "Embassy and consulate attestation",
        "Apostille certification",
        "Notarial services",
        "End-to-end document handling",
      ],
      content: `<h2>What is Document Legalization?</h2>
<p>Document legalization is the process of authenticating official documents so they are recognized as valid in Turkey or abroad. This includes apostille certification and embassy/consulate attestation.</p>
<h2>Services We Provide</h2>
<ul>
<li>Turkish Ministry of Foreign Affairs legalization</li>
<li>Embassy and consulate attestation for all countries</li>
<li>Apostille certification (Hague Convention)</li>
<li>Notarial authentication</li>
<li>End-to-end document tracking and delivery</li>
</ul>
<h2>Processing Time</h2>
<p>Standard processing takes 3–5 business days. Express service is available for urgent cases. Contact us for more details.</p>`,
    },
  ],
  hero: {
    titleStart: "Your gateway to",
    titleHighlight: "study & documents",
    titleEnd: "in Turkey",
    subtitle: "Certified translation, university admissions, and document legalization — all handled by experts in Ankara.",
    ourServices: "Our Services",
    stats: [
      { num: "500+", label: "Students helped" },
      { num: "10+", label: "Years of experience" },
      { num: "All", label: "Languages translated" },
    ],
    cardTitle: "What we handle",
    cardBadge: "Official & certified",
    visitOffice: "Visit our office",
  },
  servicesSection: {
    eyebrow: "What we do",
    title: "Our core services",
    description: "Everything you need to study in Turkey or legalize your documents — under one roof.",
  },
  universitiesSection: {
    eyebrow: "Partner universities",
    title: "Universities across Turkey",
    description: "We help you apply to leading private universities across Turkey with special offers and discounts.",
    viewAll: "View all universities",
  },
  whyUs: {
    eyebrow: "Why choose us",
    title: "Trusted by hundreds of students",
    description:
      "We've helped students from Palestine, Jordan, Sudan, Saudi Arabia, Lebanon and beyond navigate Turkey's academic and document landscape.",
    reasons: [
      { icon: "users", num: "500+", title: "Students enrolled", desc: "Successfully enrolled students across all partner universities in Ankara." },
      { icon: "translate", num: "All", title: "Languages covered", desc: "Certified sworn translation in any language accepted by official institutions." },
      { icon: "clock", num: "Fast", title: "Document processing", desc: "Quick turnaround on legalization through MFA and all embassies in Ankara." },
      { icon: "message", num: "Free", title: "Initial consultation", desc: "Book a free consultation in person or by phone — no commitment required." },
    ],
  },
  blogSection: {
    eyebrow: "Latest articles",
    title: "From our blog",
    description: "Tips, guides, and news about studying and living in Turkey.",
    viewAll: "View all posts",
    fallback: [
      { title: "How to Legalize Your Documents Through the Turkish Ministry of Foreign Affairs", slug: "how-to-legalize-documents-turkey", excerpt: "A step-by-step guide to getting your certificates officially legalized in Ankara, including apostille certification.", category: "Document Legalization", readTime: 5 },
      { title: "Top Private Universities in Ankara for International Students", slug: "private-universities-ankara-guide", excerpt: "Compare programs, tuition fees, and language options at Ankara's leading private universities.", category: "University Admissions", readTime: 7 },
      { title: "What Is a Certified Translation and Why Do You Need One in Turkey?", slug: "certified-translation-turkey", excerpt: "Everything you need to know about sworn and certified translations accepted by Turkish authorities.", category: "Translation Tips", readTime: 4 },
    ],
  },
  cta: {
    title: "Ready to start your journey?",
    description: "Visit our office in Çankaya, Ankara or reach us by phone — we're here to help.",
  },
  footer: {
    description: "Your trusted partner for certified translation, university admissions, and document legalization in Ankara, Turkey.",
    services: "Services",
    universities: "Universities",
    allUniversities: "All partner universities",
    company: "Company",
    aboutUs: "About Us",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    rights: "Horizon Group Study Services. All rights reserved.",
    kvkk: "Personal data processed in line with KVKK (Law No. 6698)",
  },
  about: {
    metaTitle: "About Us",
    metaDesc: "Learn about Horizon Group — Ankara's trusted partner for study services and document legalization.",
    eyebrow: "About us",
    title: "Who we are",
    description:
      "Horizon Group is Ankara's leading provider of certified translation, university admissions guidance, and document legalization services.",
    storyEyebrow: "Our story",
    storyTitle: "Bridging international students and Turkish higher education",
    story: [
      "Founded in Ankara with a mission to bridge the gap between international students and Turkish higher education, Horizon Group has grown into a trusted name for students from across the Arab world and beyond.",
      "We understand the challenges of studying abroad — the paperwork, the language barriers, the unfamiliar systems. Our team of certified translators, admissions specialists, and document experts handles all of it, so you can focus on your studies.",
      "With over 10 years of experience and 500+ students successfully enrolled, we've built direct partnerships with leading private universities in Ankara.",
    ],
    stats: [
      { num: "500+", label: "Students enrolled" },
      { num: "10+", label: "Years of experience" },
      { num: "5", label: "Partner universities" },
      { num: "All", label: "Languages" },
    ],
    locationEyebrow: "Our location",
    locationTitle: "Visit us in central Ankara",
    locationDesc: "Book a free consultation in person at our office or by phone — no commitment required.",
  },
  blog: {
    metaTitle: "Blog",
    metaDesc: "Tips, guides, and news about studying and living in Turkey from Horizon Group.",
    eyebrow: "Our blog",
    title: "Latest articles",
    description: "Tips, guides, and news about studying and living in Turkey.",
    emptyTitle: "No articles yet",
    emptyDesc: "Check back soon!",
    back: "Back to blog",
    ctaTitle: "Have a question about your case?",
    ctaDesc: "Book a free consultation with our team in Ankara.",
  },
  contact: {
    metaTitle: "Contact Us",
    metaDesc: "Contact Horizon Group in Çankaya, Ankara by phone, WhatsApp, or email.",
    eyebrow: "Get in touch",
    title: "Contact us",
    description: "Book a free consultation or ask us anything — we'll respond within hours.",
    officeTitle: "Our office",
    officeDesc: "Free consultations in person or by phone.",
    fastestTitle: "Fastest response",
    fastestDesc: "Message us directly on WhatsApp for the fastest reply.",
    whatsappButton: "Chat on WhatsApp",
    formTitle: "Send a message",
    requiredNote: "Fields marked * are required.",
    success: "Message sent! We'll get back to you shortly.",
    error: "Something went wrong. Please try again.",
    name: "Full name *",
    emailField: "Email address *",
    phoneField: "Phone / WhatsApp",
    service: "Service",
    selectService: "Select a service (optional)",
    other: "Other",
    message: "Your message *",
    send: "Send Message",
    sending: "Sending...",
    privacyNoteStart: "Your details are only used to answer your enquiry. See our",
    privacyNoteLink: "Privacy Policy",
    waGreeting: "Hello Horizon Group,",
    waName: "Name",
    waEmail: "Email",
    waPhone: "Phone",
    waService: "Service",
    waMessage: "Message",
  },
  servicesPage: {
    metaTitle: "Our Services",
    metaDesc: "Certified translation, university admissions, and document legalization services in Ankara, Turkey.",
    eyebrow: "What we do",
    title: "Our services",
    description: "Everything you need to study in Turkey or legalize your documents, handled by certified professionals in Ankara.",
    included: "What's included",
    detailEyebrow: "Service",
    otherServices: "Other services",
    talkTitle: "Talk to an expert",
    talkDesc: "Free consultation in person at our Çankaya office or by phone.",
  },
  universitiesPage: {
    metaTitle: "Partner Universities",
    metaDesc: "Apply to leading private universities across Turkey with Horizon Group's expert admission guidance.",
    eyebrow: "Partner universities",
    title: "Universities across Turkey",
    description: "We work directly with leading private universities across Turkey to help you secure admission with special offers.",
    allCities: "All cities",
    showing: "Showing {from}–{to} of {total} universities",
    none: "No universities found in {city}.",
    prev: "← Prev",
    next: "Next →",
    apply: "Apply — Free Consultation",
    applyNow: "Apply Now — Free Consultation",
    all: "All universities",
    city: "City",
    established: "Established",
    rank: "Local rank",
    languages: "Teaching languages",
    fields: "Fields",
    about: "About the university",
    bachelor: "Bachelor's programs",
    master: "Master's programs",
    phd: "PhD programs",
    department: "Department",
    language: "Language",
    tuition: "Tuition fee",
    descriptionCol: "Description",
    studyAt: "Study at {name} in {city}, Turkey.",
    filters: "Filters",
    showFilters: "Show filters",
    clearAll: "Clear all",
    search: "Search universities",
    searchPlaceholder: "University name…",
    type: "University type",
    public: "Public",
    private: "Private",
    major: "Program / major",
    majorSearch: "Search programs…",
    noMajors: "No programs match",
    showMore: "Show all ({n})",
    showLess: "Show less",
    degree: "Degree level",
    bachelorShort: "Bachelor's",
    masterShort: "Master's",
    phdShort: "PhD",
    results: "{total} universities",
    noResults: "No universities match these filters.",
    matchingPrograms: "Matching programs: {n}",
  },
  legal: {
    eyebrow: "Legal",
    onThisPage: "On this page",
    effective: "Effective date: 18 April 2025",
    privacy: {
      title: "Privacy Policy",
      metaDesc: "Horizon Group Privacy Policy — how we collect, process, and protect your personal data in accordance with Turkish Law No. 6698 (KVKK).",
      subtitle: "In accordance with Turkish Law No. 6698 on the Protection of Personal Data (KVKK)",
      intro: privacyEnIntro,
      sections: privacyEnSections,
    },
    terms: {
      title: "Terms of Service",
      metaDesc: "Horizon Group Terms of Service — the agreement governing our university admissions, certified translation, and document-processing services under Turkish law.",
      subtitle: "The agreement governing our services under the laws of the Republic of Turkey",
      intro: termsEnIntro,
      sections: termsEnSections,
    },
  },
};

export type Dict = typeof en;
export default en;

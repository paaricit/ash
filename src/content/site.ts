export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const audienceLinks = [
  { label: "Child & Adolescent Therapy", href: "/who-i-work-with/children-and-adolescents" },
  { label: "Adult Counselling & Psychotherapy", href: "/who-i-work-with/adults" },
  { label: "Couples Counselling", href: "/who-i-work-with/couples" },
  { label: "Family Therapy", href: "/who-i-work-with/families" },
  { label: "ADHD & Autism Therapy Support", href: "/who-i-work-with/adhd-and-autism" },
];

export const site = {
  practice: {
    name: "Inner Voice Therapy",
    logo: "Inner Voice",
    professionalEyebrow: "Psychotherapy & Counselling",
    tagline: "Understanding what lies beneath.",
    domain: "[TODO] Domain name",
  },
  therapist: {
    firstName: "Ash",
    fullName: "[TODO] Therapist's full name",
    title: "[TODO] Professional title (exact, as registered)",
    titleDisplay: "Psychotherapist & Counsellor",
    qualifications: [
      "[TODO] Master of Psychotherapy & Counselling — University, Year",
      "[TODO] Bachelor’s Degree — University, Year",
      "[TODO] Additional qualification — University, Year",
    ] satisfies string[],
    registration:
      "[TODO] Professional registration / membership / accreditation number",
    additionalTraining: "[TODO] Additional clinical training & certifications",
    portraitSrc: "/portrait.png",
    portraitAlt: "Placeholder for a professional portrait of Ash",
  },
  jurisdiction: {
    country: "[TODO] Jurisdiction country",
    region: "[TODO] Jurisdiction state/region",
  },
  contact: {
    email: "[TODO] Enquiry destination inbox",
    location: "[TODO] Practice address, or online only",
    onlineSessions: "[TODO] Online sessions",
    sessionLength: "[TODO] Session length",
    fees: "[TODO] Fees",
    availability: "[TODO] Availability",
    cancellationPolicy: "[TODO] Cancellation policy",
    confidentiality:
      "[TODO] Jurisdiction-specific privacy, confidentiality, record-keeping and limits-of-confidentiality information.",
  },
  crisis: {
    emergency: "[TODO] Local emergency service",
    crisisLine: "[TODO] Local crisis line",
    number: "[TODO] Local urgent support number",
    notice:
      "Psychotherapy is not an emergency service. If you are in immediate danger or need urgent mental-health support, contact",
    /** Used until both local services above are filled in. */
    genericServices: "your local emergency or crisis service",
    numberLabel: "Urgent support:",
  },
  cta: {
    book: "Book a free consultation",
  },
  nav: [
    { label: "Who I work with", href: "/who-i-work-with", children: audienceLinks },
    { label: "Trauma-informed therapy", href: "/trauma-informed-therapy" },
    { label: "How I work", href: "/therapy" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footer: {
    legal: [{ label: "Privacy policy", href: "/privacy" }],
    copyright: "All rights reserved.",
  },
  form: {
    emailHonesty:
      "This form sends your message to me by email. Please share only what you’re comfortable sending that way — we can talk through the rest in person.",
    success:
      "Thank you. I’ll reply within one working day. If you need urgent help before then, see the information below.",
    failure: "Something went wrong sending the form.",
    failureEmail: "You can email me directly at",
    send: "Send Enquiry",
    sending: "Sending…",
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone (optional)",
      brings: "What brings you here? (optional)",
      about: "I’m enquiring about",
      format: "In person or online",
    },
    aboutOptions: [
      { value: "child", label: "Child or teenager" },
      { value: "adult", label: "Adult" },
      { value: "couple", label: "Couple" },
      { value: "family", label: "Family" },
      { value: "adhd-autism", label: "ADHD or autism support" },
    ],
    formatOptions: [
      { value: "in-person", label: "In person" },
      { value: "online", label: "Online" },
    ],
  },
  legal: {
    privacy: {
      title: "Privacy",
      body: "[TODO] Jurisdiction-specific privacy notice. Do not publish until confirmed by the therapist or their lawyer.",
    },
    terms: {
      title: "Terms",
      body: "[TODO] Practice terms of use. Do not publish until confirmed by the therapist or their lawyer.",
    },
  },
  notFound: {
    heading: "This page isn’t here.",
    body: "The address may have changed, or the page may not exist. If you were looking for a way to get in touch, you can book a free consultation.",
  },
} as const;

/** The value, or null while it is still a [TODO] placeholder. Never print placeholders to visitors. */
export function filled(value: string): string | null {
  return value.startsWith("[TODO]") ? null : value;
}

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

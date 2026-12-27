import { filled, site, siteUrl } from "@/content/site";

// Unfilled [TODO] values are left out: structured data is public.
const { therapist, jurisdiction, contact, practice } = site;

function person() {
  return {
    "@type": "Person",
    name: filled(therapist.fullName) ?? therapist.firstName,
    jobTitle: filled(therapist.title) ?? therapist.titleDisplay,
  };
}

export function professionalServiceJsonLd() {
  const area = [jurisdiction.region, jurisdiction.country].filter(filled).join(", ");
  const fees = filled(contact.fees);
  const location = filled(contact.location);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: practice.name,
    description: practice.tagline,
    url: siteUrl(),
    ...(fees && { priceRange: fees }),
    ...(area && { areaServed: { "@type": "AdministrativeArea", name: area } }),
    ...(location && {
      address: { "@type": "PostalAddress", streetAddress: location },
    }),
  };
}

export function personJsonLd() {
  const schools = therapist.qualifications.filter(filled);
  const registration = filled(therapist.registration);

  return {
    "@context": "https://schema.org",
    ...person(),
    ...(schools.length > 0 && {
      alumniOf: schools.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    }),
    ...(registration && { hasCredential: registration }),
    worksFor: { "@type": "ProfessionalService", name: practice.name },
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedAt,
  updatedAt,
}: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: updatedAt,
    url: `${siteUrl()}${path}`,
    author: person(),
    publisher: { "@type": "ProfessionalService", name: practice.name },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl()}${item.path}`,
    })),
  };
}

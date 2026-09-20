import { site, siteUrl } from "@/content/site";

export function professionalServiceJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.practice.name,
    description: site.practice.tagline,
    url,
    priceRange: site.contact.fees,
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${site.jurisdiction.region}, ${site.jurisdiction.country}`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.location,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.therapist.fullName,
    jobTitle: site.therapist.title,
    alumniOf: site.therapist.qualifications.map((label) => ({
      "@type": "CollegeOrUniversity",
      name: label,
    })),
    hasCredential: site.therapist.registration,
    worksFor: {
      "@type": "ProfessionalService",
      name: site.practice.name,
    },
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
    author: {
      "@type": "Person",
      name: site.therapist.fullName,
      jobTitle: site.therapist.title,
    },
    publisher: {
      "@type": "ProfessionalService",
      name: site.practice.name,
    },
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

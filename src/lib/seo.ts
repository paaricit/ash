import type { Metadata } from "next";
import { site, siteUrl } from "@/content/site";

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${siteUrl()}${path}`;
  const fullTitle =
    title === site.practice.name ? title : undefined;

  return {
    title: fullTitle ?? title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: title === site.practice.name ? title : `${title} | ${site.practice.name}`,
      description,
      url,
      siteName: site.practice.name,
      type: "website",
      locale: "en",
    },
    twitter: {
      card: "summary_large_image",
      title: title === site.practice.name ? title : `${title} | ${site.practice.name}`,
      description,
    },
  };
}

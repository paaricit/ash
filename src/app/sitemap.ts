import type { MetadataRoute } from "next";
import { audienceLinks, siteUrl } from "@/content/site";
import { getInsights } from "@/lib/mdx";

const routes = [
  "/",
  "/who-i-work-with",
  ...audienceLinks.map((item) => item.href),
  "/trauma-informed-therapy",
  "/therapy",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  const pages = routes.map((path) => ({
    url: `${origin}${path}`,
    lastModified: new Date(),
  }));
  const articles = getInsights(false).map((post) => ({
    url: `${origin}/insights/${post.slug}`,
    lastModified: new Date(post.updatedAt),
  }));
  const insightsIndex = articles.length
    ? [{ url: `${origin}/insights`, lastModified: new Date() }]
    : [];
  return [...pages, ...insightsIndex, ...articles];
}

import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { getInsights } from "@/lib/mdx";

const routes = [
  "/",
  "/about",
  "/therapy",
  "/therapy/what-to-expect",
  "/who-i-work-with",
  "/who-i-work-with/children-and-adolescents",
  "/who-i-work-with/couples-and-families",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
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
  return [...pages, ...articles];
}

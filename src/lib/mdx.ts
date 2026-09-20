import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";

const insightsDir = path.join(process.cwd(), "src/content/insights");

export const insightFrontmatterSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  publishedAt: z.string().min(1),
  updatedAt: z.string().min(1),
  readingTime: z.number().int().positive(),
  tags: z.array(z.string()),
  draft: z.boolean(),
});

export type InsightFrontmatter = z.infer<typeof insightFrontmatterSchema>;

export type InsightMeta = InsightFrontmatter & {
  slug: string;
};

export type InsightPost = InsightMeta & {
  content: string;
};

function readAll(): InsightPost[] {
  if (!fs.existsSync(insightsDir)) return [];

  return fs
    .readdirSync(insightsDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(insightsDir, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = insightFrontmatterSchema.safeParse(data);
      if (!parsed.success) {
        throw new Error(
          `Invalid frontmatter in ${file}: ${parsed.error.message}`,
        );
      }
      return {
        ...parsed.data,
        slug: file.replace(/\.mdx$/, ""),
        content,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getInsights(includeDrafts = process.env.NODE_ENV !== "production") {
  return readAll().filter((post) => includeDrafts || !post.draft);
}

export function getInsight(slug: string, includeDrafts = process.env.NODE_ENV !== "production") {
  return getInsights(includeDrafts).find((post) => post.slug === slug);
}

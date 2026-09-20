import Link from "next/link";
import type { InsightMeta } from "@/lib/mdx";

export function InsightCard({
  post,
  headingAs: Tag = "h2",
}: {
  post: InsightMeta;
  headingAs?: "h2" | "h3";
}) {
  const date = new Date(post.publishedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="border-b border-rule pb-8">
      <Link href={`/insights/${post.slug}`} className="block no-underline text-inherit">
        <Tag
          className="font-display m-0 text-ink font-normal"
          style={{ fontSize: "var(--text-h2)", maxWidth: "var(--measure-lede)" }}
        >
          {post.title}
        </Tag>
        <p className="m-0 mt-3 text-ink-soft" style={{ maxWidth: "var(--measure-body)" }}>
          {post.excerpt}
        </p>
        <p className="m-0 mt-4 text-ink-muted" style={{ fontSize: "var(--text-small)" }}>
          {date} · {post.readingTime} min
        </p>
      </Link>
    </article>
  );
}

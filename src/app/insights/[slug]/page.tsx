import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { insights } from "@/content/pages/insights";
import { getInsight, getInsights } from "@/lib/mdx";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getInsights().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const posts = getInsights();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];
  const date = new Date(post.publishedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/insights/${post.slug}`,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: insights.title, path: "/insights" },
          { name: post.title, path: `/insights/${post.slug}` },
        ])}
      />
      <Section tone="paper">
        <Container prose>
          <p className="m-0 text-ink-muted" style={{ fontSize: "var(--text-small)" }}>
            {date} · {post.readingTime} min
          </p>
          <DisplayHeading as="h1" size="h1" className="mt-4 !max-w-[var(--measure-lede)]">
            {post.title}
          </DisplayHeading>
          <Prose className="mt-10">
            <MDXRemote source={post.content} />
          </Prose>
          <nav className="mt-16 flex flex-wrap gap-4" aria-label="Adjacent articles">
            {previous ? (
              <PillButton href={`/insights/${previous.slug}`} variant="outline">
                {previous.title}
              </PillButton>
            ) : null}
            {next ? (
              <PillButton href={`/insights/${next.slug}`} variant="outline">
                {next.title}
              </PillButton>
            ) : null}
          </nav>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

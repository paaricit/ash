import { ClosingCta } from "@/components/blocks/ClosingCta";
import { InsightCard } from "@/components/blocks/InsightCard";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages } from "@/content/site";
import { getInsights } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.insights.title,
  description: pages.insights.description,
  path: "/insights",
});

export default function InsightsPage() {
  const posts = getInsights();

  return (
    <>
      <PageIntro eyebrow={pages.insights.title} heading={pages.insights.heading}>
        <Prose>
          <p>{pages.insights.lede}</p>
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-10">
              {posts.map((post) => (
                <InsightCard key={post.slug} post={post} />
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

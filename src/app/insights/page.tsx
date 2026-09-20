import { ClosingCta } from "@/components/blocks/ClosingCta";
import { InsightCard } from "@/components/blocks/InsightCard";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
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
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h1" size="h1">
              {pages.insights.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              <p>{pages.insights.lede}</p>
            </Prose>
            <div className="mt-12 flex flex-col gap-10">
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

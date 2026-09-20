import { ApproachGrid } from "@/components/blocks/ApproachGrid";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { ConcernGrid } from "@/components/blocks/ConcernGrid";
import { InsightCard } from "@/components/blocks/InsightCard";
import { SplitHero } from "@/components/blocks/SplitHero";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Stanza } from "@/components/ui/Stanza";
import { pages, site } from "@/content/site";
import { getInsights } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: site.practice.name,
  description: pages.home.description,
  path: "/",
});

export default function HomePage() {
  const insights = getInsights().slice(0, 3);

  return (
    <>
      <SplitHero
        headingBefore={pages.home.hero.headingBefore}
        headingEmphasis={pages.home.hero.headingEmphasis}
        headingAfter={pages.home.hero.headingAfter}
        stanza={pages.home.hero.stanza}
        paragraphs={pages.home.hero.paragraphs}
        imageSrc={site.therapist.portraitSrc}
        imageAlt={site.therapist.portraitAlt}
        primaryHref="/therapy"
        primaryLabel={site.cta.exploreTherapy}
        secondaryHref="/about"
        secondaryLabel={site.cta.meet}
      />
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.home.beneath.eyebrow}
            </DisplayHeading>
            <Prose className="mt-6">
              {pages.home.beneath.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-8">
              <Stanza lines={pages.home.beneath.stanza} />
            </div>
            <Prose className="mt-8">
              <p>{pages.home.beneath.closing}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.home.change.eyebrow}
            </DisplayHeading>
            <div className="mt-6">
              <Stanza lines={pages.home.change.stanza} />
            </div>
            <Stanza className="mt-8" lines={pages.home.change.emphasis} />
            <Prose className="mt-8">
              {pages.home.change.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.home.approachTeaserEyebrow}
            </DisplayHeading>
            <div className="mt-8">
              <ApproachGrid limit={4} />
            </div>
            <div className="mt-10">
              <PillButton href="/therapy" variant="outline">
                {site.cta.exploreTherapy}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.home.concernTeaserEyebrow}
            </DisplayHeading>
            <div className="mt-8">
              <ConcernGrid limit={4} />
            </div>
            <div className="mt-10">
              <PillButton href="/who-i-work-with" variant="outline">
                {pages.who.title}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      {insights.length > 0 ? (
        <Section tone="paper">
          <Container>
            <Reveal>
              <DisplayHeading as="h2" size="h2">
                {pages.home.insightsEyebrow}
              </DisplayHeading>
              <div className="mt-8 flex flex-col gap-8">
                {insights.map((post) => (
                  <InsightCard key={post.slug} post={post} headingAs="h3" />
                ))}
              </div>
              <div className="mt-10">
                <PillButton href="/insights" variant="outline">
                  {site.cta.exploreInsights}
                </PillButton>
              </div>
            </Reveal>
          </Container>
        </Section>
      ) : null}
      <ClosingCta />
    </>
  );
}

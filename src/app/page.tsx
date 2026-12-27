import { ApproachGrid } from "@/components/blocks/ApproachGrid";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { ConcernGrid } from "@/components/blocks/ConcernGrid";
import { InsightCard } from "@/components/blocks/InsightCard";
import { SplitHero } from "@/components/blocks/SplitHero";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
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
  const [beneathHeading, ...beneathRest] = pages.home.beneath.paragraphs;

  return (
    <>
      <SplitHero
        eyebrow={site.practice.professionalEyebrow}
        headingBefore={pages.home.hero.headingBefore}
        headingEmphasis={pages.home.hero.headingEmphasis}
        headingAfter={pages.home.hero.headingAfter}
        stanza={pages.home.hero.stanza}
        imageSrc={site.therapist.portraitSrc}
        imageAlt={site.therapist.portraitAlt}
        primaryHref="/contact"
        primaryLabel={site.cta.enquiry}
        tagline={site.practice.tagline}
      />
      <Section tone="paper">
        <Container>
          <Reveal>
            <SectionLabel align="center">{pages.home.beneath.eyebrow}</SectionLabel>
            <DisplayHeading
              as="h2"
              size="h1"
              className="mt-5 mx-auto text-center"
              measure="lede"
            >
              {beneathHeading}
            </DisplayHeading>
            <Prose className="mt-8 mx-auto">
              {pages.home.hero.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {beneathRest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-8 mx-auto" style={{ maxWidth: "var(--measure-body)" }}>
              <Stanza lines={pages.home.beneath.stanza} />
            </div>
            <Prose className="mt-8 mx-auto">
              <p>{pages.home.beneath.closing}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <SectionLabel align="center">{pages.home.change.eyebrow}</SectionLabel>
            <DisplayHeading
              as="h2"
              size="h1"
              className="mt-5 mx-auto text-center"
              measure="lede"
            >
              {pages.home.change.emphasis[0]}
            </DisplayHeading>
            <div className="mt-8 mx-auto" style={{ maxWidth: "var(--measure-body)" }}>
              <Stanza lines={pages.home.change.stanza} />
            </div>
            <Stanza
              className="mt-8 mx-auto"
              lines={pages.home.change.emphasis.slice(1)}
            />
            <Prose className="mt-8 mx-auto">
              {pages.home.change.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="tint">
        <Container>
          <Reveal>
            <SectionLabel align="center" onTint>
              {pages.home.approachTeaserEyebrow}
            </SectionLabel>
            <div className="mt-8">
              <ApproachGrid limit={3} />
            </div>
            <div className="mt-10 text-center">
              <PillButton href="/therapy" variant="outline">
                {site.cta.exploreTherapy}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Reveal>
            <SectionLabel align="center">{pages.home.concernTeaserEyebrow}</SectionLabel>
            <div className="mt-8">
              <ConcernGrid limit={3} />
            </div>
            <div className="mt-10 text-center">
              <PillButton href="/who-i-work-with" variant="outline">
                {pages.who.title}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      {insights.length > 0 ? (
        <Section tone="deep">
          <Container>
            <Reveal>
              <SectionLabel align="center">{pages.home.insightsEyebrow}</SectionLabel>
              <div className="mt-8 flex flex-col gap-8">
                {insights.map((post) => (
                  <InsightCard key={post.slug} post={post} headingAs="h3" />
                ))}
              </div>
              <div className="mt-10 text-center">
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

import { ApproachGrid } from "@/components/blocks/ApproachGrid";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pages } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.therapy.title,
  description: pages.therapy.description,
  path: "/therapy",
});

export default function TherapyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pages.therapy.title, path: "/therapy" },
        ])}
      />
      <PageIntro eyebrow={pages.therapy.title} heading={pages.therapy.heading}>
        <Prose>
          {pages.therapy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container>
          <Reveal>
            <SectionLabel>{pages.therapy.integrativeEyebrow}</SectionLabel>
            <p className="mt-6 mb-8 text-ink-soft" style={{ maxWidth: "var(--measure-body)" }}>
              {pages.therapy.integrativeLede}
            </p>
            <ApproachGrid />
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Reveal>
            <Eyebrow>{pages.therapy.closingEyebrow}</Eyebrow>
            <Prose className="mt-6">
              {pages.therapy.closingParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{pages.therapy.questionOld}</p>
              <p>{pages.therapy.questionBridge}</p>
              <p>{pages.therapy.questionNew}</p>
            </Prose>
            <DisplayHeading as="h2" size="h1" measure="none" className="mt-12">
              {pages.therapy.displayLine}
            </DisplayHeading>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

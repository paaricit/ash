import { ApproachGrid } from "@/components/blocks/ApproachGrid";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h1" size="h1">
              {pages.therapy.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              {pages.therapy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.therapy.integrativeEyebrow}
            </DisplayHeading>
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
            <DisplayHeading as="h2" size="h1" className="mt-12 !max-w-none">
              {pages.therapy.displayLine}
            </DisplayHeading>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

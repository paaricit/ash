import { ClosingCta } from "@/components/blocks/ClosingCta";
import { NumberedSteps } from "@/components/blocks/NumberedSteps";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.expect.title,
  description: pages.expect.description,
  path: "/therapy/what-to-expect",
});

export default function WhatToExpectPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pages.therapy.title, path: "/therapy" },
          { name: pages.expect.title, path: "/therapy/what-to-expect" },
        ])}
      />
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h1" size="h1">
              {pages.expect.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              {pages.expect.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <NumberedSteps steps={pages.expect.steps} />
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.expect.challenging.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              {pages.expect.challenging.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.expect.duration.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              {pages.expect.duration.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

import { BulletList } from "@/components/blocks/BulletList";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { NumberedSteps } from "@/components/blocks/NumberedSteps";
import { PageIntro } from "@/components/blocks/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { trauma } from "@/content/pages/trauma";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: trauma.title,
  description: trauma.headline,
  path: "/trauma-informed-therapy",
});

export default function TraumaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: trauma.title, path: "/trauma-informed-therapy" },
        ])}
      />
      <PageIntro eyebrow={trauma.title} heading={trauma.headline}>
        <Prose>
          {trauma.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {trauma.signs.heading}
            </DisplayHeading>
            <BulletList items={trauma.signs.items} className="mt-8" />
            <Prose className="mt-8">
              <p>{trauma.signs.after}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {trauma.practice.heading}
            </DisplayHeading>
            <BulletList items={trauma.practice.items} className="mt-8" />
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {trauma.unfolds.heading}
            </DisplayHeading>
            <div className="mt-8">
              <NumberedSteps steps={trauma.unfolds.steps} headingAs="h3" />
            </div>
            <Prose className="mt-8">
              <p>{trauma.unfolds.after}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {trauma.online.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{trauma.online.text}</p>
            </Prose>
            <DisplayHeading as="h2" size="h2" className="mt-[var(--space-block)]">
              {trauma.who.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{trauma.who.text}</p>
              <p>{trauma.who.after}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

import { BulletList } from "@/components/blocks/BulletList";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { PageIntro } from "@/components/blocks/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SubHeading } from "@/components/ui/SubHeading";
import { how } from "@/content/pages/how";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How I work",
  description: how.description,
  path: "/therapy",
});

export default function HowIWorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How I work", path: "/therapy" },
        ])}
      />
      <PageIntro eyebrow={how.eyebrow} heading={how.headline}>
        <Prose>
          {how.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2" measure="none">
              {how.approachesHeading}
            </DisplayHeading>
            <div className="mt-8 grid gap-[var(--space-block)] md:grid-cols-2">
              {how.groups.map((group) => (
                <div key={group.heading} className="border-t border-rule pt-6">
                  <SubHeading>{group.heading}</SubHeading>
                  <BulletList
                    items={group.items.map(({ term, text }) => ({ term: `${term}:`, text }))}
                    className="mt-4"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {how.decide.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{how.decide.text}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

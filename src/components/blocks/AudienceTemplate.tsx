import { BulletList } from "@/components/blocks/BulletList";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { PageIntro } from "@/components/blocks/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { audienceHub, type AudiencePage } from "@/content/pages/audiences";
import { breadcrumbJsonLd } from "@/lib/schema";

export function AudienceTemplate({ page }: { page: AudiencePage }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: audienceHub.eyebrow, path: "/who-i-work-with" },
          { name: page.title, path: page.href },
        ])}
      />
      <PageIntro eyebrow={page.title} heading={page.headline}>
        <Prose>
          {page.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {page.list.heading}
            </DisplayHeading>
            <BulletList items={page.list.items} className="mt-8" />
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            {page.how ? (
              <>
                <DisplayHeading as="h2" size="h2">
                  {page.how.heading}
                </DisplayHeading>
                <Prose className="mt-6">
                  {page.how.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Prose>
                {page.how.items ? (
                  <BulletList items={page.how.items} className="mt-6" />
                ) : null}
              </>
            ) : null}
            <Prose className="mt-[var(--space-block)] border-t border-rule pt-[var(--space-block)]">
              {page.notes.map((note) => (
                <p key={note.term}>
                  <strong>{note.term}</strong> {note.text}
                </p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta label={page.cta} />
    </>
  );
}

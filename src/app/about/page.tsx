import { BulletList } from "@/components/blocks/BulletList";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/pages/about";
import { filled, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: about.title,
  description: about.lede,
  path: "/about",
});

export default function AboutPage() {
  const credentials = [
    ...site.therapist.qualifications,
    site.therapist.registration,
    site.therapist.additionalTraining,
  ].filter(filled);

  return (
    <>
      <Section tone="paper">
        <Container>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <ArchFrame
                  src={site.therapist.portraitSrc}
                  alt={site.therapist.portraitAlt}
                  priority
                />
              </div>
              <div className="lg:col-span-7">
                <Eyebrow>{about.eyebrow}</Eyebrow>
                <DisplayHeading as="h1" size="h1" className="mt-4">
                  {about.heading.before}
                  <em>{about.heading.emphasis}</em>
                </DisplayHeading>
                <p
                  className="m-0 mt-6 font-display italic text-ink"
                  style={{ fontSize: "var(--text-lede)" }}
                >
                  {about.lede}
                </p>
                <Prose className="mt-6">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Prose>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {about.expectHeading}
            </DisplayHeading>
            <BulletList items={about.expect} className="mt-8" />
          </Reveal>
        </Container>
      </Section>
      {credentials.length > 0 ? (
        <Section tone="paper">
          <Container prose>
            <DisplayHeading as="h2" size="h2">
              {about.qualificationsHeading}
            </DisplayHeading>
            <BulletList items={credentials} className="mt-6" />
          </Container>
        </Section>
      ) : null}
      <ClosingCta />
    </>
  );
}

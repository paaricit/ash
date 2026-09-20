import { ClosingCta } from "@/components/blocks/ClosingCta";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Prose } from "@/components/ui/Prose";
import { PullQuote } from "@/components/ui/PullQuote";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.about.title,
  description: pages.about.description,
  path: "/about",
});

export default function AboutPage() {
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
                <Eyebrow>{site.therapist.titleDisplay}</Eyebrow>
                <DisplayHeading as="h1" size="h1" className="mt-4">
                  {pages.about.heading}
                </DisplayHeading>
                <Prose className="mt-8">
                  {pages.about.paragraphs.map((paragraph) => (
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
              {pages.about.qualificationsHeading}
            </DisplayHeading>
            <ul className="mt-6 list-none p-0 flex flex-col gap-3">
              {site.therapist.qualifications.map((item) => (
                <li key={item} className="text-ink-soft">
                  {item}
                </li>
              ))}
              <li className="text-ink-soft">{site.therapist.registration}</li>
              <li className="text-ink-soft">{site.therapist.additionalTraining}</li>
            </ul>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.about.qualitiesHeading}
            </DisplayHeading>
            <ul className="mt-8 m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {pages.about.qualities.map((quality) => (
                <li key={quality.name} className="border border-rule bg-paper-deep p-6 rounded-card">
                  <h3
                    className="font-display m-0 text-ink font-normal"
                    style={{ fontSize: "var(--text-h3)" }}
                  >
                    {quality.name}
                  </h3>
                  <p className="m-0 mt-3 text-ink-soft">{quality.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <PullQuote
              text={site.quotes.rogers.text}
              attribution={site.quotes.rogers.attribution}
            />
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

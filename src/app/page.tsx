import { AudienceCards } from "@/components/blocks/AudienceCards";
import { BulletList } from "@/components/blocks/BulletList";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { SplitHero } from "@/components/blocks/SplitHero";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SubHeading } from "@/components/ui/SubHeading";
import { audienceHub } from "@/content/pages/audiences";
import { home } from "@/content/pages/home";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: site.practice.name,
  description: home.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SplitHero
        eyebrow={site.practice.professionalEyebrow}
        heading={home.hero.heading}
        paragraphs={home.hero.paragraphs}
        imageSrc={site.therapist.portraitSrc}
        imageAlt={site.therapist.portraitAlt}
        primary={{ href: "/contact", label: site.cta.book }}
        secondary={{ href: "#who-is-therapy-for", label: home.hero.supportLabel }}
      />
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {home.trauma.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              {home.trauma.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-8">
              <PillButton href="/trauma-informed-therapy" variant="outline">
                {home.trauma.button}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper" id="concerns">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {home.concerns.heading}
            </DisplayHeading>
            <BulletList
              items={home.concerns.items.map(({ term, text }) => ({ term: `${term}:`, text }))}
              className="mt-8"
            />
          </Reveal>
        </Container>
      </Section>
      <Section tone="tint" id="who-is-therapy-for">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {audienceHub.heading}
            </DisplayHeading>
            <div className="mt-8">
              <AudienceCards />
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h2" size="h2" measure="none">
              {home.why.heading}
            </DisplayHeading>
            <ul className="m-0 mt-8 grid list-none gap-6 p-0 lg:grid-cols-3">
              {home.why.items.map((item) => (
                <li key={item.term} className="border-t border-rule pt-6">
                  <SubHeading>{item.term}</SubHeading>
                  <p className="m-0 mt-3 text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <p
              className="mx-auto m-0 text-center font-display italic text-ink"
              style={{
                fontSize: "var(--text-h2)",
                lineHeight: "var(--leading-heading)",
                maxWidth: "var(--measure-lede)",
              }}
            >
              {home.statement}
            </p>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {home.online.heading}
            </DisplayHeading>
            <Prose className="mt-6">
              {home.online.paragraphs.map((paragraph) => (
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

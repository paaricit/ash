import { ClosingCta } from "@/components/blocks/ClosingCta";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { PullQuote } from "@/components/ui/PullQuote";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Stanza } from "@/components/ui/Stanza";
import { pages, site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.couples.title,
  description: pages.couples.description,
  path: "/who-i-work-with/couples-and-families",
});

export default function CouplesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pages.who.title, path: "/who-i-work-with" },
          { name: pages.couples.title, path: "/who-i-work-with/couples-and-families" },
        ])}
      />
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h1" size="h1">
              {pages.couples.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              <p>{pages.couples.intro}</p>
            </Prose>
            <div className="mt-8">
              <Stanza lines={pages.couples.stanza} />
            </div>
            <Prose className="mt-8">
              {pages.couples.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <PullQuote
              text={site.quotes.yalom.text}
              attribution={site.quotes.yalom.attribution}
            />
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.couples.familyHeading}
            </DisplayHeading>
            <Prose className="mt-6">
              {pages.couples.familyParagraphs.map((paragraph) => (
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

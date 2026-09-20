import { ClosingCta } from "@/components/blocks/ClosingCta";
import { ConcernGrid } from "@/components/blocks/ConcernGrid";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.who.title,
  description: pages.who.description,
  path: "/who-i-work-with",
});

export default function WhoIWorkWithPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pages.who.title, path: "/who-i-work-with" },
        ])}
      />
      <Section tone="paper">
        <Container>
          <Reveal>
            <DisplayHeading as="h1" size="h1" className="!max-w-[var(--measure-lede)]">
              {pages.who.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              <p>{pages.who.lede}</p>
            </Prose>
            <div className="mt-10">
              <ConcernGrid headingAs="h2" />
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Reveal>
            <Prose>
              <p>{pages.who.closing}</p>
            </Prose>
            <DisplayHeading as="h2" size="h1" className="mt-8 !max-w-none">
              {pages.who.displayLine}
            </DisplayHeading>
            <div className="mt-10 flex flex-wrap gap-4">
              <PillButton href="/who-i-work-with/children-and-adolescents" variant="outline">
                {pages.who.childLink}
              </PillButton>
              <PillButton href="/who-i-work-with/couples-and-families" variant="outline">
                {pages.who.couplesLink}
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

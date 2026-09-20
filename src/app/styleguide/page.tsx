import { ArchFrame } from "@/components/ui/ArchFrame";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { PullQuote } from "@/components/ui/PullQuote";
import { Section } from "@/components/ui/Section";
import { Stanza } from "@/components/ui/Stanza";
import { Swash } from "@/components/ui/Swash";
import { site } from "@/content/site";

export const metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return (
    <>
      <Section tone="paper">
        <Container>
          <Eyebrow>Design system</Eyebrow>
          <DisplayHeading as="h1" size="display" swash>
            Inner Voice <em>primitives</em>
          </DisplayHeading>
          <div className="mt-10 flex flex-wrap gap-4">
            <PillButton href="/contact">Solid pill</PillButton>
            <PillButton href="/contact" variant="outline">
              Outline pill
            </PillButton>
          </div>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <Eyebrow>Stanza</Eyebrow>
          <Stanza
            className="mt-6"
            lines={[
              "You may know what is troubling you.",
              "You may even understand why.",
            ]}
          />
        </Container>
      </Section>
      <Section tone="tint">
        <Container>
          <Eyebrow>Prose</Eyebrow>
          <Prose className="mt-6">
            <p>Body measure is capped. Emphasis uses italic, not bold headings.</p>
          </Prose>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <Eyebrow>Arch frame</Eyebrow>
          <div className="mt-6 max-w-xs">
            <ArchFrame src={site.therapist.portraitSrc} alt={site.therapist.portraitAlt} />
          </div>
          <div className="mt-8">
            <Swash />
          </div>
        </Container>
      </Section>
      <Section tone="deep">
        <Container>
          <PullQuote
            text={site.quotes.rogers.text}
            attribution={site.quotes.rogers.attribution}
          />
        </Container>
      </Section>
      <Section tone="accent">
        <Container>
          <DisplayHeading as="h2" size="h1" invert>
            Accent section
          </DisplayHeading>
          <div className="mt-8">
            <PillButton href="/contact" invert>
              Invert pill
            </PillButton>
          </div>
        </Container>
      </Section>
    </>
  );
}

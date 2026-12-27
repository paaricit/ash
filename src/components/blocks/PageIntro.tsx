import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section, type SectionTone } from "@/components/ui/Section";

type PageIntroProps = {
  eyebrow: string;
  heading: string;
  swash?: boolean;
  tone?: SectionTone;
  children?: React.ReactNode;
};

export function PageIntro({
  eyebrow,
  heading,
  swash = true,
  tone = "paper",
  children,
}: PageIntroProps) {
  return (
    <Section tone={tone}>
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <DisplayHeading as="h1" size="h1" swash={swash} measure="lede" className="mt-4">
          {heading}
        </DisplayHeading>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </Section>
  );
}

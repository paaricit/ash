import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <Section tone="paper">
      <Container prose>
        <DisplayHeading as="h1" size="h1">
          {site.notFound.heading}
        </DisplayHeading>
        <Prose className="mt-8">
          <p>{site.notFound.body}</p>
        </Prose>
        <div className="mt-8">
          <PillButton href="/contact">{site.notFound.cta}</PillButton>
        </div>
      </Container>
    </Section>
  );
}

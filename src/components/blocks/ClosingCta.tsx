import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { pages, site } from "@/content/site";

export function ClosingCta() {
  return (
    <Section tone="accent">
      <Container className="text-center">
        <DisplayHeading
          as="h2"
          size="h1"
          invert
          measure="lede"
          className="mx-auto"
        >
          {pages.contact.heading}
        </DisplayHeading>
        <p
          className="mt-6 m-0 text-paper mx-auto"
          style={{ maxWidth: "var(--measure-lede)", fontSize: "var(--text-lede)" }}
        >
          {pages.contact.lede[0]}
        </p>
        <div className="mt-8">
          <PillButton href="/contact" invert>
            {site.cta.enquiry}
          </PillButton>
        </div>
      </Container>
    </Section>
  );
}

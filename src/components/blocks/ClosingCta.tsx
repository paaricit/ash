import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { contact } from "@/content/pages/contact";
import { site } from "@/content/site";

export function ClosingCta({ label = site.cta.book }: { label?: string }) {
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
          {contact.heading}
        </DisplayHeading>
        <p
          className="mt-6 m-0 text-paper mx-auto"
          style={{ maxWidth: "var(--measure-lede)", fontSize: "var(--text-lede)" }}
        >
          {contact.lede}
        </p>
        <div className="mt-8">
          <PillButton href="/contact" invert>
            {label}
          </PillButton>
        </div>
      </Container>
    </Section>
  );
}

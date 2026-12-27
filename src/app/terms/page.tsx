import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = {
  robots: { index: false },
  ...buildMetadata({
    title: site.legal.terms.title,
    description: site.practice.tagline,
    path: "/terms",
  }),
};

export default function TermsPage() {
  return (
    <Section tone="paper">
      <Container prose>
        <DisplayHeading as="h1" size="h1">
          {site.legal.terms.title}
        </DisplayHeading>
        <Prose className="mt-8">
          <p>{site.legal.terms.body}</p>
        </Prose>
      </Container>
    </Section>
  );
}

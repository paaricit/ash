import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: site.legal.privacy.title,
  description: site.legal.privacy.body,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Section tone="paper">
      <Container prose>
        <DisplayHeading as="h1" size="h1">
          {site.legal.privacy.title}
        </DisplayHeading>
        <Prose className="mt-8">
          <p>{site.legal.privacy.body}</p>
        </Prose>
      </Container>
    </Section>
  );
}

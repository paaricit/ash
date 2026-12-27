import { AudienceCards } from "@/components/blocks/AudienceCards";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { PageIntro } from "@/components/blocks/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { audienceHub } from "@/content/pages/audiences";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: audienceHub.eyebrow,
  description: audienceHub.lede,
  path: "/who-i-work-with",
});

export default function WhoIWorkWithPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: audienceHub.eyebrow, path: "/who-i-work-with" },
        ])}
      />
      <PageIntro eyebrow={audienceHub.eyebrow} heading={audienceHub.heading}>
        <Prose>
          <p>{audienceHub.lede}</p>
        </Prose>
      </PageIntro>
      <Section tone="deep">
        <Container>
          <h2 className="sr-only">{audienceHub.eyebrow}</h2>
          <AudienceCards />
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

import { ClosingCta } from "@/components/blocks/ClosingCta";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.children.title,
  description: pages.children.description,
  path: "/who-i-work-with/children-and-adolescents",
});

export default function ChildrenPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pages.who.title, path: "/who-i-work-with" },
          { name: pages.children.title, path: "/who-i-work-with/children-and-adolescents" },
        ])}
      />
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h1" size="h1">
              {pages.children.heading}
            </DisplayHeading>
            <Prose className="mt-8">
              {pages.children.paragraphs.map((paragraph) => (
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

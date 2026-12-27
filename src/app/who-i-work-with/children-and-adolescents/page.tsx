import { ClosingCta } from "@/components/blocks/ClosingCta";
import { PageIntro } from "@/components/blocks/PageIntro";
import { Prose } from "@/components/ui/Prose";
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
      <PageIntro eyebrow={pages.children.title} heading={pages.children.heading}>
        <Prose>
          {pages.children.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Prose>
      </PageIntro>
      <ClosingCta />
    </>
  );
}

import Link from "next/link";
import { ClosingCta } from "@/components/blocks/ClosingCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Section } from "@/components/ui/Section";
import { SubHeading } from "@/components/ui/SubHeading";
import { faq } from "@/content/pages/faq";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: faq.title,
  description: faq.description,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: faq.title, path: "/faq" },
        ])}
      />
      <Section tone="paper">
        <Container prose>
          <DisplayHeading as="h1" size="h1" swash>
            {faq.title}
          </DisplayHeading>
          <div className="mt-[var(--space-block)] flex flex-col gap-8">
            {faq.questions.map((item) => (
              <div key={item.question} className="border-t border-rule pt-6">
                <SubHeading as="h2">{item.question}</SubHeading>
                <p className="m-0 mt-3 text-ink-soft" style={{ maxWidth: "var(--measure-body)" }}>
                  {item.answer.map((part) =>
                    typeof part === "string" ? (
                      part
                    ) : (
                      <Link key={part.href} href={part.href} className="text-accent underline underline-offset-4">
                        {part.text}
                      </Link>
                    ),
                  )}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[var(--space-block)]">
            <PillButton href="/contact">{faq.closing}</PillButton>
          </div>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}

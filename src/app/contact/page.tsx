import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { pages, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: pages.contact.title,
  description: pages.contact.description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Section tone="paper">
        <Container>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>{pages.contact.title}</Eyebrow>
                <DisplayHeading as="h1" size="h1" swash measure="lede" className="mt-4">
                  {pages.contact.heading}
                </DisplayHeading>
                <Prose className="mt-8">
                  {pages.contact.lede.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Prose>
              </div>
              <div className="lg:col-span-7">
                <Eyebrow>{pages.contact.enquireHeading}</Eyebrow>
                <div className="mt-6">
                  <EnquiryForm />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.contact.practicalHeading}
            </DisplayHeading>
            <dl className="mt-8 grid gap-6">
              {pages.contact.practical.map((item) => (
                <div key={item.key}>
                  <dt className="font-sans font-medium uppercase text-ink-muted" style={{ fontSize: "var(--text-eyebrow)", letterSpacing: "var(--tracking-eyebrow)" }}>
                    {item.label}
                  </dt>
                  <dd className="m-0 mt-2 text-ink-soft">{site.contact[item.key]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </Section>
      <Section tone="paper">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.contact.confidentialityHeading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{site.contact.confidentiality}</p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
      <Section tone="deep">
        <Container prose>
          <Reveal>
            <DisplayHeading as="h2" size="h2">
              {pages.contact.urgentHeading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{pages.contact.urgentLead}</p>
              <p>
                {site.crisis.contactPageLead} {site.crisis.emergency}. {site.crisis.crisisLine}.
              </p>
            </Prose>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

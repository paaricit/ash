import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { contact } from "@/content/pages/contact";
import { filled, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: contact.title,
  description: contact.lede,
  path: "/contact",
});

export default function ContactPage() {
  const practical = contact.practical.filter((item) => filled(site.contact[item.key]));
  const confidentiality = filled(site.contact.confidentiality);
  const services = [site.crisis.emergency, site.crisis.crisisLine].filter(filled);

  return (
    <>
      <Section tone="paper">
        <Container>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow>{contact.title}</Eyebrow>
                <DisplayHeading as="h1" size="h1" swash measure="lede" className="mt-4">
                  {contact.heading}
                </DisplayHeading>
                <Prose className="mt-8">
                  <p>{contact.lede}</p>
                </Prose>
              </div>
              <div className="lg:col-span-7">
                <Eyebrow>{contact.enquireHeading}</Eyebrow>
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
          <DisplayHeading as="h2" size="h2">
            {contact.urgent.heading}
          </DisplayHeading>
          <Prose className="mt-6">
            <p>{contact.urgent.text}</p>
            {services.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </Prose>
        </Container>
      </Section>
      {practical.length > 0 ? (
        <Section tone="paper">
          <Container prose>
            <DisplayHeading as="h2" size="h2">
              {contact.practicalHeading}
            </DisplayHeading>
            <dl className="mt-8 grid gap-6">
              {practical.map((item) => (
                <div key={item.key}>
                  <dt
                    className="font-sans font-medium uppercase text-ink-muted"
                    style={{ fontSize: "var(--text-eyebrow)", letterSpacing: "var(--tracking-eyebrow)" }}
                  >
                    {item.label}
                  </dt>
                  <dd className="m-0 mt-2 text-ink-soft">{site.contact[item.key]}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>
      ) : null}
      {confidentiality ? (
        <Section tone="paper">
          <Container prose>
            <DisplayHeading as="h2" size="h2">
              {contact.confidentialityHeading}
            </DisplayHeading>
            <Prose className="mt-6">
              <p>{confidentiality}</p>
            </Prose>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

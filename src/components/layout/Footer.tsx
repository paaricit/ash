import Link from "next/link";
import { filled, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { CrisisNotice } from "./CrisisNotice";

const linkClass = "text-paper no-underline hover:underline";
const linkStyle = { fontSize: "var(--text-small)" } as const;

export function Footer() {
  const registration = filled(site.therapist.registration);

  return (
    <footer className="bg-accent text-paper">
      <Container className="py-[var(--space-section)]">
        <div className="grid gap-[var(--space-block)] md:grid-cols-12">
          <div className="md:col-span-6">
            <p
              className="font-display m-0 text-paper"
              style={{
                fontSize: "clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)",
                letterSpacing: "0.01em",
                lineHeight: 1,
              }}
            >
              {site.practice.name}
            </p>
            <p className="mt-3 m-0" style={linkStyle}>
              {site.practice.professionalEyebrow}
            </p>
            <p
              className="mt-3 m-0 font-display italic"
              style={{ fontSize: "var(--text-lede)" }}
            >
              {site.practice.tagline}
            </p>
            <div className="mt-8">
              <PillButton href="/contact" invert>
                {site.cta.book}
              </PillButton>
            </div>
          </div>
          <nav className="md:col-span-3" aria-label="Footer">
            <ul className="m-0 list-none p-0 flex flex-col gap-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass} style={linkStyle}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="md:col-span-3" aria-label="Legal">
            <ul className="m-0 list-none p-0 flex flex-col gap-3">
              {site.footer.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass} style={linkStyle}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {registration ? (
          <p className="mt-[var(--space-block)] m-0 text-paper" style={linkStyle}>
            {registration}
          </p>
        ) : null}
        <div className="mt-[var(--space-block)] [&_p]:text-paper [&_.border-rule]:border-paper/25">
          <CrisisNotice />
        </div>
        <p
          className="mt-[var(--space-block)] m-0 border-t border-paper/25 pt-6 text-paper"
          style={linkStyle}
        >
          © {new Date().getFullYear()} {site.practice.name}. {site.footer.copyright}
        </p>
      </Container>
    </footer>
  );
}

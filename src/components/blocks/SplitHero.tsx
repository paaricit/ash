import { ArchFrame } from "@/components/ui/ArchFrame";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";

type Action = { href: string; label: string };

type SplitHeroProps = {
  heading: string;
  paragraphs: readonly string[];
  imageSrc: string;
  imageAlt: string;
  primary: Action;
  secondary: Action;
  eyebrow: string;
};

export function SplitHero({
  heading,
  paragraphs,
  imageSrc,
  imageAlt,
  primary,
  secondary,
  eyebrow,
}: SplitHeroProps) {
  return (
    <section>
      <div className="grid lg:grid-cols-2 lg:min-h-[calc(100svh-5.5rem)]">
        <div className="bg-paper flex items-end justify-center px-[var(--space-gutter)] pt-4 pb-0 lg:items-center lg:py-16">
          <div className="w-[min(18.5rem,78%)] lg:w-[min(34rem,78%)]">
            <ArchFrame src={imageSrc} alt={imageAlt} priority />
          </div>
        </div>
        <div className="hero-wash flex items-center px-[var(--space-gutter)] py-12 lg:px-[10%] lg:py-20">
          <div className="w-full max-w-[36rem]">
            <Eyebrow onTint>{eyebrow}</Eyebrow>
            <DisplayHeading
              as="h1"
              size="display"
              swash
              swashLight
              className="mt-5"
              measure="none"
            >
              {heading}
            </DisplayHeading>
            <Prose className="mt-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-10 flex flex-wrap gap-4">
              <PillButton href={primary.href}>{primary.label}</PillButton>
              <PillButton href={secondary.href} variant="outline">
                {secondary.label}
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

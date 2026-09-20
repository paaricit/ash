import { ArchFrame } from "@/components/ui/ArchFrame";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Prose } from "@/components/ui/Prose";
import { Stanza } from "@/components/ui/Stanza";
import { site } from "@/content/site";

type SplitHeroProps = {
  eyebrow?: string;
  headingBefore: string;
  headingEmphasis: string;
  headingAfter: string;
  stanza: readonly string[];
  paragraphs: readonly string[];
  imageSrc: string;
  imageAlt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export function SplitHero({
  eyebrow,
  headingBefore,
  headingEmphasis,
  headingAfter,
  stanza,
  paragraphs,
  imageSrc,
  imageAlt,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: SplitHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[80vh]">
        <div className="bg-paper relative flex items-end justify-center px-[var(--space-gutter)] pt-16 pb-8 lg:py-[var(--space-section)]">
          <div className="w-full max-w-[28rem] lg:translate-x-[18%]">
            <ArchFrame src={imageSrc} alt={imageAlt} priority />
          </div>
        </div>
        <div className="bg-paper-tint flex items-center px-[var(--space-gutter)] py-[var(--space-section)]">
          <div className="max-w-[36rem] lg:pl-8">
            <Eyebrow onTint>{eyebrow ?? site.practice.professionalEyebrow}</Eyebrow>
            <DisplayHeading as="h1" size="display" swash className="mt-5">
              {headingBefore}
              <em className="italic font-normal">{headingEmphasis}</em>
              {headingAfter}
            </DisplayHeading>
            <div className="mt-[var(--space-block)]">
              <Stanza lines={stanza} />
            </div>
            <Prose className="mt-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-10 flex flex-wrap gap-4">
              <PillButton href={primaryHref}>{primaryLabel}</PillButton>
              <PillButton href={secondaryHref} variant="outline">
                {secondaryLabel}
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

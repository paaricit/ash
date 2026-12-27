import { ArchFrame } from "@/components/ui/ArchFrame";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Stanza } from "@/components/ui/Stanza";

type SplitHeroProps = {
  headingBefore: string;
  headingEmphasis: string;
  headingAfter: string;
  stanza: readonly string[];
  imageSrc: string;
  imageAlt: string;
  primaryHref: string;
  primaryLabel: string;
  eyebrow: string;
  tagline: string;
};

export function SplitHero({
  headingBefore,
  headingEmphasis,
  headingAfter,
  stanza,
  imageSrc,
  imageAlt,
  primaryHref,
  primaryLabel,
  eyebrow,
  tagline,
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
              {headingBefore}
              <em className="italic font-normal">{headingEmphasis}</em>
              {headingAfter}
            </DisplayHeading>
            <Stanza className="mt-8" lines={stanza} />
            <div className="mt-10">
              <PillButton href={primaryHref}>{primaryLabel}</PillButton>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-accent text-paper text-center px-[var(--space-gutter)] py-8">
        <p
          className="m-0 font-display italic"
          style={{ fontSize: "var(--text-lede)" }}
        >
          {tagline}
        </p>
      </div>
    </section>
  );
}

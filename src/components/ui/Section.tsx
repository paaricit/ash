import { cn } from "@/lib/cn";

export type SectionTone = "paper" | "deep" | "tint" | "accent";

const toneClass: Record<SectionTone, string> = {
  paper: "bg-paper text-ink",
  deep: "bg-paper-deep text-ink",
  tint: "bg-paper-tint text-ink",
  accent: "bg-accent text-paper",
};

type SectionProps = {
  children: React.ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
};

export function Section({
  children,
  tone = "paper",
  id,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(toneClass[tone], className)}
      style={{ paddingBlock: "var(--space-section)" }}
    >
      {children}
    </section>
  );
}

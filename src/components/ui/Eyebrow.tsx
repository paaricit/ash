import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
  invert?: boolean;
  onTint?: boolean;
  "aria-hidden"?: boolean;
};

export function Eyebrow({
  children,
  className,
  invert = false,
  onTint = false,
  "aria-hidden": ariaHidden,
}: EyebrowProps) {
  return (
    <p
      aria-hidden={ariaHidden}
      className={cn(
        "font-sans font-medium uppercase",
        invert ? "text-paper" : onTint ? "text-ink-soft" : "text-ink-muted",
        className,
      )}
      style={{
        fontSize: "var(--text-eyebrow)",
        letterSpacing: "var(--tracking-eyebrow)",
      }}
    >
      {children}
    </p>
  );
}

import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
  invert?: boolean;
  onTint?: boolean;
};

export function Eyebrow({
  children,
  className,
  invert = false,
  onTint = false,
}: EyebrowProps) {
  return (
    <p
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

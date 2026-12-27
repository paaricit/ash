import Link from "next/link";
import { cn } from "@/lib/cn";

type PillButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  invert?: boolean;
};

export function PillButton({
  href,
  children,
  variant = "solid",
  type = "button",
  disabled,
  className,
  invert = false,
}: PillButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center text-center rounded-pill font-sans font-medium uppercase no-underline transition-colors",
    variant === "solid" &&
      (invert
        ? "bg-paper text-accent hover:bg-paper-deep"
        : "bg-accent text-paper hover:bg-accent-hover"),
    variant === "outline" &&
      (invert
        ? "border border-paper text-paper hover:bg-paper hover:text-accent"
        : "border border-accent text-accent hover:bg-accent hover:text-paper"),
    disabled && "pointer-events-none opacity-60",
    className,
  );

  const style = {
    letterSpacing: "var(--tracking-button)",
    fontSize: "var(--text-eyebrow)",
    padding: "0.95rem 1.85rem",
    transitionDuration: "var(--duration-fast)",
    transitionTimingFunction: "var(--ease)",
  } as const;

  if (href) {
    return (
      <Link href={href} className={classes} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} style={style}>
      {children}
    </button>
  );
}

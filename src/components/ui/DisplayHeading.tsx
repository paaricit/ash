import { cn } from "@/lib/cn";
import { Swash } from "./Swash";

type DisplayHeadingProps = {
  as: "h1" | "h2";
  size?: "display" | "h1" | "h2";
  swash?: boolean;
  swashLight?: boolean;
  invert?: boolean;
  measure?: "display" | "lede" | "none";
  children: React.ReactNode;
  className?: string;
};

const sizeVar: Record<NonNullable<DisplayHeadingProps["size"]>, string> = {
  display: "var(--text-display)",
  h1: "var(--text-h1)",
  h2: "var(--text-h2)",
};

const measureVar: Record<NonNullable<DisplayHeadingProps["measure"]>, string | undefined> = {
  display: "var(--measure-display)",
  lede: "var(--measure-lede)",
  none: undefined,
};

export function DisplayHeading({
  as: Tag,
  size = "h1",
  swash = false,
  swashLight = false,
  invert = false,
  measure = "display",
  children,
  className,
}: DisplayHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display font-normal",
        invert ? "text-paper" : "text-ink",
        className,
      )}
      style={{
        fontSize: sizeVar[size],
        lineHeight:
          size === "display" ? "var(--leading-display)" : "var(--leading-heading)",
        letterSpacing: "var(--tracking-display)",
        maxWidth: measureVar[measure],
        fontWeight: 400,
      }}
    >
      {children}
      {swash ? (
        <span className="mt-[0.2em] block">
          <Swash light={swashLight} />
        </span>
      ) : null}
    </Tag>
  );
}

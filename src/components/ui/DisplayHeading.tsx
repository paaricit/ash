import { cn } from "@/lib/cn";
import { Swash } from "./Swash";

type DisplayHeadingProps = {
  as: "h1" | "h2";
  size?: "display" | "h1" | "h2";
  swash?: boolean;
  invert?: boolean;
  children: React.ReactNode;
  className?: string;
};

const sizeVar: Record<NonNullable<DisplayHeadingProps["size"]>, string> = {
  display: "var(--text-display)",
  h1: "var(--text-h1)",
  h2: "var(--text-h2)",
};

export function DisplayHeading({
  as: Tag,
  size = "h1",
  swash = false,
  invert = false,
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
        maxWidth: "var(--measure-display)",
        fontWeight: 400,
      }}
    >
      {children}
      {swash ? (
        <span className="mt-[0.35em] block">
          <Swash />
        </span>
      ) : null}
    </Tag>
  );
}

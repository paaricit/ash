import { cn } from "@/lib/cn";

/** Sub-heading in the display face: never bold, never uppercase. */
export function SubHeading({
  as: Tag = "h3",
  children,
  className,
}: {
  as?: "h2" | "h3";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag
      className={cn("font-display m-0 text-ink font-normal", className)}
      style={{ fontSize: "var(--text-h3)", lineHeight: "var(--leading-heading)" }}
    >
      {children}
    </Tag>
  );
}

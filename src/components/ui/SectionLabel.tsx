import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

export function SectionLabel({
  children,
  onTint = false,
  align = "left",
}: {
  children: string;
  onTint?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center")}>
      <h2 className="sr-only">{children}</h2>
      <Eyebrow onTint={onTint} aria-hidden>
        {children}
      </Eyebrow>
    </div>
  );
}

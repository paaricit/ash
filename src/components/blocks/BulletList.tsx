import type { TermItem } from "@/content/pages/audiences";
import { cn } from "@/lib/cn";

/** A real list from the copy. Stanzas are not lists and use `Stanza` instead. */
export function BulletList({
  items,
  className,
}: {
  items: readonly (string | TermItem)[];
  className?: string;
}) {
  return (
    <ul
      className={cn("m-0 flex list-disc flex-col gap-3 pl-5 text-ink-soft", className)}
      style={{ maxWidth: "var(--measure-body)" }}
    >
      {items.map((item) =>
        typeof item === "string" ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.term}>
            <strong className="font-medium text-ink">{item.term}</strong> {item.text}
          </li>
        ),
      )}
    </ul>
  );
}

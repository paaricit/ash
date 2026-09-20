import { cn } from "@/lib/cn";

type StanzaProps = {
  lines: readonly string[];
  className?: string;
};

export function Stanza({ lines, className }: StanzaProps) {
  return (
    <div
      className={cn("text-ink-soft", className)}
      style={{
        fontSize: "var(--text-lede)",
        lineHeight: "var(--leading-stanza)",
        maxWidth: "var(--measure-lede)",
      }}
    >
      {lines.map((line, index) => (
        <p key={index} className="m-0">
          {line}
        </p>
      ))}
    </div>
  );
}

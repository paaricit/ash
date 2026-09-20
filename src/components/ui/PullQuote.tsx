import { Eyebrow } from "./Eyebrow";

type PullQuoteProps = {
  text: string;
  attribution: string;
};

export function PullQuote({ text, attribution }: PullQuoteProps) {
  return (
    <figure
      className="border-rule mx-auto max-w-[var(--measure-lede)] border-y py-[var(--space-block)]"
    >
      <blockquote
        className="font-display italic text-ink m-0"
        style={{
          fontSize: "var(--text-h2)",
          lineHeight: "var(--leading-lede)",
          fontWeight: 400,
        }}
      >
        {text}
      </blockquote>
      <figcaption className="mt-[1.25rem]">
        <Eyebrow>{attribution}</Eyebrow>
      </figcaption>
    </figure>
  );
}

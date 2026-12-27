import { Stanza } from "@/components/ui/Stanza";
import { Prose } from "@/components/ui/Prose";

type Step = {
  number: string;
  title: string;
  body: readonly string[];
  questions?: readonly string[];
};

export function NumberedSteps({
  steps,
  headingAs: Tag = "h2",
}: {
  steps: readonly Step[];
  headingAs?: "h2" | "h3";
}) {
  return (
    <ol className="m-0 list-none p-0 flex flex-col gap-[var(--space-block)]">
      {steps.map((step) => (
        <li key={step.number} className="grid gap-4 md:grid-cols-[5rem_1fr] items-start">
            <p
            className="font-display m-0 text-rule leading-none select-none"
            style={{ fontSize: "clamp(3.5rem, 8vw, 6.5rem)", letterSpacing: "-0.04em" }}
          >
            {step.number}
          </p>
          <div>
            <Tag
              className="font-display m-0 text-ink font-normal"
              style={{ fontSize: "var(--text-h2)" }}
            >
              {step.title}
            </Tag>
            <Prose className="mt-4">
              {step.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            {step.questions && step.questions.length > 0 ? (
              <div className="mt-5">
                <Stanza lines={step.questions} />
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

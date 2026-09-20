import { site } from "@/content/site";

export function CrisisNotice() {
  return (
    <div className="border-t border-rule pt-[var(--space-block)]">
      <p
        className="m-0 text-ink-soft"
        style={{
          fontSize: "var(--text-small)",
          maxWidth: "var(--measure-body)",
          lineHeight: "var(--leading-body)",
        }}
      >
        {site.crisis.notice} {site.crisis.emergency} or {site.crisis.crisisLine}.
      </p>
    </div>
  );
}

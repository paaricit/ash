import { filled, site } from "@/content/site";

export function CrisisNotice() {
  const services = [site.crisis.emergency, site.crisis.crisisLine].filter(filled);
  const number = filled(site.crisis.number);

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
        {number ? `${site.crisis.numberLabel} ${number}. ` : null}
        {site.crisis.notice}{" "}
        {services.length === 2 ? services.join(" or ") : site.crisis.genericServices}.
      </p>
    </div>
  );
}

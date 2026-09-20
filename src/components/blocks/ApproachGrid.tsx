import { site } from "@/content/site";

export function ApproachGrid({
  limit,
  headingAs: Tag = "h3",
}: {
  limit?: number;
  headingAs?: "h2" | "h3";
}) {
  const items = limit ? site.modalities.slice(0, limit) : site.modalities;

  return (
    <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="bg-paper-deep rounded-card p-6 border border-rule">
          <Tag
            className="font-display m-0 text-ink font-normal"
            style={{ fontSize: "var(--text-h3)", lineHeight: "var(--leading-heading)" }}
          >
            {item.name}
          </Tag>
          <p className="m-0 mt-3 text-ink-soft" style={{ fontSize: "var(--text-body)" }}>
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

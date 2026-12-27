import Link from "next/link";
import { SubHeading } from "@/components/ui/SubHeading";
import { audienceCards, audienceHub } from "@/content/pages/audiences";

export function AudienceCards() {
  return (
    <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {audienceCards.map((card) => (
        <li key={card.href} className="flex flex-col items-start border-t border-rule pt-6">
          <SubHeading>{card.title}</SubHeading>
          <p className="m-0 mt-3 font-display italic text-ink-soft">“{card.quote}”</p>
          <Link
            href={card.href}
            className="mt-auto pt-4 text-accent underline underline-offset-4"
            style={{ fontSize: "var(--text-small)" }}
          >
            {audienceHub.more}
            <span className="sr-only">: {card.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

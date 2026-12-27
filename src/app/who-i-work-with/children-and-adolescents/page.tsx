import { AudienceTemplate } from "@/components/blocks/AudienceTemplate";
import { audiences } from "@/content/pages/audiences";
import { buildMetadata } from "@/lib/seo";

const page = audiences.children;

export const metadata = buildMetadata({
  title: page.title,
  description: page.headline,
  path: page.href,
});

export default function ChildrenPage() {
  return <AudienceTemplate page={page} />;
}

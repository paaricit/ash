import { cn } from "@/lib/cn";

type ProseProps = {
  children: React.ReactNode;
  className?: string;
};

export function Prose({ children, className }: ProseProps) {
  return <div className={cn("prose-ivt", className)}>{children}</div>;
}

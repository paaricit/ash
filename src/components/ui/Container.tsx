import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  prose?: boolean;
};

export function Container({ children, className, prose = false }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full", className)}
      style={{
        maxWidth: prose ? "var(--container-prose)" : "var(--container-max)",
        paddingInline: "var(--space-gutter)",
      }}
    >
      {children}
    </div>
  );
}

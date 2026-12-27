export function Swash({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      style={{
        width: "min(16rem, 72%)",
        height: "auto",
        color: light ? "var(--color-paper)" : "var(--color-accent)",
      }}
    >
      <path
        className="swash-draw"
        d="M3 9.2 C 28 12.4, 54 4.1, 82 7.6 S 138 12.8, 168 6.8 S 204 9.5, 217 7.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

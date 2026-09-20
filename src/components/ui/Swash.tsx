export function Swash({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 14"
      fill="none"
      aria-hidden="true"
      style={{ width: "min(14rem, 70%)", height: "auto", color: "var(--color-accent)" }}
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

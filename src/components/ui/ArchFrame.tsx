import Image from "next/image";

type ArchFrameProps = {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  className?: string;
};

export function ArchFrame({
  src,
  alt,
  ratio = "3 / 4",
  priority = false,
  className,
}: ArchFrameProps) {
  if (!alt.trim()) {
    throw new Error("ArchFrame requires a non-empty alt attribute.");
  }

  return (
    <div
      className={`arch-frame relative w-full ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 80vw, 36vw"
      />
    </div>
  );
}

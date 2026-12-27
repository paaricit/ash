import Image from "next/image";
import { cn } from "@/lib/cn";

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
      className={cn("arch-frame relative w-full bg-paper-tint", className)}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized
        className="object-cover"
        sizes="(max-width: 768px) 78vw, 28rem"
      />
    </div>
  );
}

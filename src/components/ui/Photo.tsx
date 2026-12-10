import Image from "next/image";
import type { CSSProperties } from "react";

/** A cropped, consistently graded photograph. The wrapper decides the size. */
export function Photo({ src, alt, sizes, className = "", preload = false, style, position }: {
  src?: string | null; alt: string; sizes: string; className?: string; preload?: boolean; style?: CSSProperties; position?: string;
}) {
  return (
    <div className={`photo ${className}`} style={style}>
      {src ? <Image src={src} alt={alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} quality={60} style={{ objectPosition: position }} /> : null}
    </div>
  );
}

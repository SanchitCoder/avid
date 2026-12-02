import Image from "next/image";
import type { CSSProperties } from "react";
import { images } from "@/content/images";
import type { ImageKey } from "@/content/image-manifest";
import type { Locale } from "@/i18n/routing";

/** A cropped, consistently graded photograph. The wrapper decides the size. */
export function Photo({ name, locale, sizes, className = "", preload = false, style, position, decorative = false }: {
  name: ImageKey; locale: Locale; sizes: string; className?: string; preload?: boolean; style?: CSSProperties; position?: string; decorative?: boolean;
}) {
  const img = images[name];
  return (
    <div className={`photo ${className}`} style={style}>
      <Image
        src={img.src}
        alt={decorative ? "" : img.alt[locale]}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={img.blurDataURL}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        quality={60}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

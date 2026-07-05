import Image from "next/image";

import { getImageUrl } from "@/lib/content";
import type { SanityImage } from "@/types/content";

export function SanityImageFigure({ value, priority = false }: Readonly<{ value?: SanityImage; priority?: boolean }>) {
  const imageUrl = getImageUrl(value, { width: 1200, quality: 90 });
  const width = value?.asset?.metadata?.dimensions?.width ?? 1200;
  const height = value?.asset?.metadata?.dimensions?.height ?? 800;

  if (!imageUrl) {
    return null;
  }

  return (
    <figure className="my-8 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <Image
        src={imageUrl}
        alt={value?.alt ?? ""}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full object-cover"
        sizes="(min-width: 1024px) 768px, 100vw"
      />
      {value?.caption ? (
        <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm leading-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
          {value.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

import { siteConfig } from "@/config/site";
import { urlForImage } from "@/sanity/image";
import type { PortableTextBlock, SanityImage } from "@/types/content";

const WORDS_PER_MINUTE = 220;

export type TableOfContentsItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export function formatDate(value?: string | null, locale = "en-US") {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function calculateReadingTime(blocks?: PortableTextBlock[] | null) {
  const text = blocksToPlainText(blocks);

  if (!text) {
    return 1;
  }

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function createCanonicalUrl(path = "") {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function getImageUrl(
  image?: SanityImage | null,
  options: { width?: number; height?: number; quality?: number } = {},
) {
  if (!image?.asset) {
    return null;
  }

  const builder = urlForImage(image);

  if (!builder) {
    return image.asset.url ?? null;
  }

  const { width, height, quality = 85 } = options;
  let nextBuilder = builder.quality(quality);

  if (width) {
    nextBuilder = nextBuilder.width(width);
  }

  if (height) {
    nextBuilder = nextBuilder.height(height);
  }

  return nextBuilder.url();
}

export function extractTableOfContents(blocks?: PortableTextBlock[] | null): TableOfContentsItem[] {
  if (!blocks?.length) {
    return [];
  }

  return blocks
    .filter((block) => block._type === "block" && (block.style === "h2" || block.style === "h3"))
    .map((block) => {
      const text = blockToPlainText(block);

      return {
        id: slugify(text),
        text,
        level: (block.style === "h3" ? 3 : 2) as 2 | 3,
      };
    })
    .filter((item) => item.text.length > 0);
}

export function blocksToPlainText(blocks?: PortableTextBlock[] | null) {
  if (!blocks?.length) {
    return "";
  }

  return blocks.map(blockToPlainText).filter(Boolean).join("\n\n");
}

function blockToPlainText(block: PortableTextBlock) {
  if (block._type !== "block" || !block.children?.length) {
    return "";
  }

  return block.children.map((child) => child.text ?? "").join("");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}


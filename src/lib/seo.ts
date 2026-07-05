import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { createCanonicalUrl } from "@/lib/content";

export type SeoOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

export function createPageMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: SeoOptions): Metadata {
  const canonical = createCanonicalUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type,
      publishedTime,
      modifiedTime,
      authors,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function absoluteUrl(pathOrUrl?: string | null) {
  if (!pathOrUrl) {
    return null;
  }

  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  return `${siteConfig.url.replace(/\/$/, "")}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function jsonLdScript(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    },
  };
}

export const staticPageMetadata = {
  home: createPageMetadata({
    title: "Home",
    description: "Fahmi's personal website for projects, writing, resume, and current work.",
    path: "/",
  }),
  about: createPageMetadata({
    title: "About",
    description: "About Fahmi, software engineer based in Indonesia.",
    path: "/about",
  }),
  resume: createPageMetadata({
    title: "Resume",
    description: "Resume and experience for Fahmi.",
    path: "/resume",
  }),
  projects: createPageMetadata({
    title: "Projects",
    description: "Selected engineering projects by Fahmi.",
    path: "/projects",
  }),
  blog: createPageMetadata({
    title: "Blog",
    description: "Engineering notes, debugging stories, and reflections by Fahmi.",
    path: "/blog",
  }),
  bookNotes: createPageMetadata({
    title: "Book Notes",
    description: "Book notes and reading highlights by Fahmi.",
    path: "/book-notes",
  }),
  now: createPageMetadata({
    title: "Now",
    description: "What Fahmi is focused on now.",
    path: "/now",
  }),
  uses: createPageMetadata({
    title: "Uses",
    description: "Tools, software, and setup used by Fahmi.",
    path: "/uses",
  }),
  contact: createPageMetadata({
    title: "Contact",
    description: "Contact Fahmi for engineering roles and collaboration.",
    path: "/contact",
  }),
} satisfies Record<string, Metadata>;


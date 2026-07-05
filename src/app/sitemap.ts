import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllPublishedPosts } from "@/features/blog/queries";
import { getAllProjects } from "@/features/projects/queries";
import { createCanonicalUrl } from "@/lib/content";

const staticRoutes = [
  "/",
  "/about",
  "/resume",
  "/projects",
  "/blog",
  "/book-notes",
  "/now",
  "/uses",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getAllPublishedPosts(), getAllProjects()]);

  const staticEntries = staticRoutes.map((route) => ({
    url: createCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" as const : "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const postEntries = posts.map((post) => ({
    url: createCanonicalUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt ?? post.publishedAt ?? Date.now()),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectEntries = projects.map((project) => ({
    url: createCanonicalUrl(`/projects/${project.slug}`),
    lastModified: new Date(project.publishedAt ?? Date.now()),
    changeFrequency: "monthly" as const,
    priority: project.featured ? 0.8 : 0.6,
  }));

  return [...staticEntries, ...postEntries, ...projectEntries];
}

export const dynamic = "force-dynamic";

void siteConfig;

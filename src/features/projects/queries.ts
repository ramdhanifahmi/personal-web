import { sanityFetch } from "@/sanity/client";
import type { Project, ProjectListItem } from "@/types/content";

const publicProjectFilter = `_type == "project" && defined(slug.current) && !(_id in path("drafts.**"))`;

const imageProjection = `{
  ...,
  asset->{url, metadata{dimensions, lqip}}
}`;

const seoProjection = `seo{
  title,
  description,
  image${imageProjection}
}`;

const linkProjection = `links[]{label, url, description}`;

const projectListProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage${imageProjection},
  status,
  techStack,
  ${linkProjection},
  featured,
  publishedAt,
  ${seoProjection}
}`;

const projectDetailProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage${imageProjection},
  problem,
  solution,
  architecture,
  challenges,
  lessonsLearned,
  futureImprovements,
  body,
  status,
  techStack,
  ${linkProjection},
  screenshots[]${imageProjection},
  featured,
  publishedAt,
  ${seoProjection}
}`;

export const allProjectsQuery = `*[${publicProjectFilter}] | order(publishedAt desc, title asc) ${projectListProjection}`;
export const featuredProjectsQuery = `*[${publicProjectFilter} && featured == true] | order(publishedAt desc, title asc)[0...$limit] ${projectListProjection}`;
export const projectBySlugQuery = `*[${publicProjectFilter} && slug.current == $slug][0] ${projectDetailProjection}`;
export const projectSlugsQuery = `*[${publicProjectFilter}]{ "slug": slug.current }`;

export async function getAllProjects() {
  return (await sanityFetch<ProjectListItem[]>({ query: allProjectsQuery })) ?? [];
}

export async function getFeaturedProjects(limit = 3) {
  return (await sanityFetch<ProjectListItem[]>({ query: featuredProjectsQuery, params: { limit } })) ?? [];
}

export async function getProjectBySlug(slug: string) {
  return await sanityFetch<Project>({ query: projectBySlugQuery, params: { slug } });
}

export async function getProjectSlugs() {
  return (await sanityFetch<Array<{ slug: string }>>({ query: projectSlugsQuery })) ?? [];
}


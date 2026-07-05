import { sanityFetch } from "@/sanity/client";
import type { Author, HomepageContent, NowPage, UsesPage } from "@/types/content";

const imageProjection = `{
  ...,
  asset->{url, metadata{dimensions, lqip}}
}`;

const seoProjection = `seo{
  title,
  description,
  image${imageProjection}
}`;

const authorProjection = `{
  _id,
  name,
  "slug": slug.current,
  role,
  location,
  image${imageProjection},
  bio,
  links[]{label, url, description}
}`;

const taxonomyProjection = `{
  _id,
  title,
  "slug": slug.current,
  description
}`;

const postListProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage${imageProjection},
  publishedAt,
  updatedAt,
  featured,
  author->${authorProjection},
  categories[]->${taxonomyProjection},
  tags[]->${taxonomyProjection},
  ${seoProjection}
}`;

const projectListProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage${imageProjection},
  techStack,
  links[]{label, url, description},
  featured,
  publishedAt,
  ${seoProjection}
}`;

const publicPostFilter = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now() && !(_id in path("drafts.**"))`;
const publicProjectFilter = `_type == "project" && defined(slug.current) && !(_id in path("drafts.**"))`;

export const authorQuery = `*[_type == "author" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] ${authorProjection}`;
export const nowPageQuery = `*[_type == "nowPage" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0]{
  _id,
  title,
  updatedAt,
  intro,
  focusAreas[]{title, description},
  body,
  ${seoProjection}
}`;
export const usesPageQuery = `*[_type == "usesPage" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0]{
  _id,
  title,
  intro,
  groups[]{
    title,
    items[]{name, description, link}
  },
  ${seoProjection}
}`;
export const homepageContentQuery = `{
  "featuredPosts": *[${publicPostFilter} && featured == true] | order(publishedAt desc)[0...3] ${postListProjection},
  "latestPosts": *[${publicPostFilter}] | order(publishedAt desc)[0...3] ${postListProjection},
  "featuredProjects": *[${publicProjectFilter} && featured == true] | order(publishedAt desc, title asc)[0...3] ${projectListProjection},
  "author": *[_type == "author" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] ${authorProjection},
  "nowPage": *[_type == "nowPage" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0]{
    _id,
    title,
    updatedAt,
    intro,
    focusAreas[]{title, description},
    body,
    ${seoProjection}
  }
}`;

export async function getAuthor() {
  return await sanityFetch<Author>({ query: authorQuery });
}

export async function getNowPage() {
  return await sanityFetch<NowPage>({ query: nowPageQuery });
}

export async function getUsesPage() {
  return await sanityFetch<UsesPage>({ query: usesPageQuery });
}

export async function getHomepageContent(): Promise<HomepageContent> {
  return (
    (await sanityFetch<HomepageContent>({ query: homepageContentQuery })) ?? {
      featuredPosts: [],
      featuredProjects: [],
      latestPosts: [],
      author: null,
      nowPage: null,
    }
  );
}

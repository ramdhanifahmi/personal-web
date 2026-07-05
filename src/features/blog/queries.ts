import { sanityFetch } from "@/sanity/client";
import type { BlogPost, BlogPostListItem } from "@/types/content";

const publicPostFilter = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now() && !(_id in path("drafts.**"))`;

const imageProjection = `{
  ...,
  asset->{url, metadata{dimensions, lqip}}
}`;

const authorProjection = `author->{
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

const seoProjection = `seo{
  title,
  description,
  image${imageProjection}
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
  ${authorProjection},
  categories[]->${taxonomyProjection},
  tags[]->${taxonomyProjection},
  ${seoProjection}
}`;

const postDetailProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage${imageProjection},
  publishedAt,
  updatedAt,
  featured,
  ${authorProjection},
  categories[]->${taxonomyProjection},
  tags[]->${taxonomyProjection},
  body,
  ${seoProjection}
}`;

export const allPublishedPostsQuery = `*[${publicPostFilter}] | order(publishedAt desc) ${postListProjection}`;
export const featuredPostsQuery = `*[${publicPostFilter} && featured == true] | order(publishedAt desc)[0...$limit] ${postListProjection}`;
export const postBySlugQuery = `*[${publicPostFilter} && slug.current == $slug][0] ${postDetailProjection}`;
export const relatedPostsQuery = `*[
  ${publicPostFilter}
  && _id != $postId
  && (
    count(categories[]._ref[@ in $categoryIds]) > 0
    || count(tags[]._ref[@ in $tagIds]) > 0
  )
] | order(publishedAt desc)[0...$limit] ${postListProjection}`;
export const postSlugsQuery = `*[${publicPostFilter}]{ "slug": slug.current }`;

export async function getAllPublishedPosts() {
  return (await sanityFetch<BlogPostListItem[]>({ query: allPublishedPostsQuery })) ?? [];
}

export async function getFeaturedPosts(limit = 3) {
  return (await sanityFetch<BlogPostListItem[]>({ query: featuredPostsQuery, params: { limit } })) ?? [];
}

export async function getPostBySlug(slug: string) {
  return await sanityFetch<BlogPost>({ query: postBySlugQuery, params: { slug } });
}

export async function getRelatedPosts({
  postId,
  categoryIds = [],
  tagIds = [],
  limit = 3,
}: {
  postId: string;
  categoryIds?: string[];
  tagIds?: string[];
  limit?: number;
}) {
  if (!categoryIds.length && !tagIds.length) {
    return [];
  }

  return (
    (await sanityFetch<BlogPostListItem[]>({
      query: relatedPostsQuery,
      params: { postId, categoryIds, tagIds, limit },
    })) ?? []
  );
}

export async function getPostSlugs() {
  return (await sanityFetch<Array<{ slug: string }>>({ query: postSlugsQuery })) ?? [];
}


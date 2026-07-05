import { sanityFetch } from "@/sanity/client";
import type { BookNote } from "@/types/content";

const publicBookNoteFilter = `_type == "bookNote" && defined(slug.current) && !(_id in path("drafts.**"))`;

const imageProjection = `{
  ...,
  asset->{url, metadata{dimensions, lqip}}
}`;

const tagProjection = `{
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

const bookNoteProjection = `{
  _id,
  title,
  "slug": slug.current,
  bookAuthor,
  excerpt,
  coverImage${imageProjection},
  status,
  rating,
  publishedAt,
  tags[]->${tagProjection},
  body,
  ${seoProjection}
}`;

export const allBookNotesQuery = `*[${publicBookNoteFilter}] | order(publishedAt desc, title asc) ${bookNoteProjection}`;
export const bookNoteBySlugQuery = `*[${publicBookNoteFilter} && slug.current == $slug][0] ${bookNoteProjection}`;
export const bookNoteSlugsQuery = `*[${publicBookNoteFilter}]{ "slug": slug.current }`;

export async function getAllBookNotes() {
  return (await sanityFetch<BookNote[]>({ query: allBookNotesQuery })) ?? [];
}

export async function getBookNoteBySlug(slug: string) {
  return await sanityFetch<BookNote>({ query: bookNoteBySlugQuery, params: { slug } });
}

export async function getBookNoteSlugs() {
  return (await sanityFetch<Array<{ slug: string }>>({ query: bookNoteSlugsQuery })) ?? [];
}

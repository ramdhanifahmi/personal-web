export const revalidate = 60;
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { ContentCard, ContentGrid } from "@/components/layout/content-card";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { DisqusComments } from "@/features/blog/components/disqus-comments";
import { BlogPortableText } from "@/features/blog/components/portable-text";
import { MobileTableOfContents, TableOfContents } from "@/features/blog/components/table-of-contents";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/features/blog/queries";
import { calculateReadingTime, createCanonicalUrl, extractTableOfContents, formatDate, getImageUrl } from "@/lib/content";
import { createPageMetadata, jsonLdScript } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();

  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  const imageUrl = getImageUrl(post.seo?.image ?? post.coverImage, { width: 1200, height: 630 });
  const title = post.seo?.title ?? post.title;
  const description = post.seo?.description ?? post.excerpt ?? "Engineering writing by Fahmi.";

  return createPageMetadata({
    title,
    description,
    path: `/blog/${post.slug}`,
    image: imageUrl,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: post.author?.name ? [post.author.name] : undefined,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const categoryIds = post.categories?.map((category) => category._id) ?? [];
  const tagIds = post.tags?.map((tag) => tag._id) ?? [];
  const [relatedPosts] = await Promise.all([
    getRelatedPosts({ postId: post._id, categoryIds, tagIds, limit: 3 }),
  ]);

  const canonical = createCanonicalUrl(`/blog/${post.slug}`);
  const readingTime = calculateReadingTime(post.body);
  const tocItems = extractTableOfContents(post.body);
  const coverImageUrl = getImageUrl(post.coverImage, { width: 1400, quality: 90 });
  const coverWidth = post.coverImage?.asset?.metadata?.dimensions?.width ?? 1400;
  const coverHeight = post.coverImage?.asset?.metadata?.dimensions?.height ?? 900;
  const taxonomy = [...(post.categories ?? []), ...(post.tags ?? [])];
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: canonical,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author?.name ?? "Fahmi",
    },
    image: coverImageUrl ? [coverImageUrl] : undefined,
    keywords: taxonomy.map((item) => item.title).join(", "),
  };

  return (
    <>
      <script {...jsonLdScript(blogPostingJsonLd)} />
      <Container>
      <Section className="min-w-0 space-y-8">
        <Button asChild variant="ghost" className="-ml-4">
          <Link href="/blog">← Back to blog</Link>
        </Button>

        <article className="min-w-0 space-y-8">
          <header className="min-w-0 max-w-3xl space-y-5">
            <div className="flex flex-wrap gap-2">
              {taxonomy.slice(0, 8).map((item) => (
                <span key={item._id} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                  {item.title}
                </span>
              ))}
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl dark:text-neutral-50">
              {post.title}
            </h1>
            {post.excerpt ? <p className="text-pretty text-lg leading-8 text-neutral-600 dark:text-neutral-300">{post.excerpt}</p> : null}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
              {post.author?.name ? <span>{post.author.name}</span> : null}
              {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
              {post.updatedAt ? <span>Updated {formatDate(post.updatedAt)}</span> : null}
              <span>{readingTime} min read</span>
            </div>
          </header>

          {coverImageUrl ? (
            <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
              <Image
                src={coverImageUrl}
                alt={post.coverImage?.alt ?? post.title}
                width={coverWidth}
                height={coverHeight}
                priority
                className="h-auto w-full object-cover"
                sizes="(min-width: 1024px) 1024px, 100vw"
              />
              {post.coverImage?.caption ? (
                <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm leading-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                  {post.coverImage.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          <MobileTableOfContents items={tocItems} />

          <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
            <div className="min-w-0">
              <BlogPortableText value={post.body} />
              <DisqusComments identifier={post._id} title={post.title} url={canonical} />
            </div>
            <TableOfContents items={tocItems} />
          </div>
        </article>

        <section className="space-y-5" aria-labelledby="related-posts">
          <h2 id="related-posts" className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Related posts
          </h2>
          <ContentGrid
            items={relatedPosts}
            emptyTitle="No related posts yet"
            emptyDescription="Related posts will appear when other published articles share categories or tags."
          >
            {(relatedPost) => (
              <ContentCard
                key={relatedPost._id}
                title={relatedPost.title}
                description={relatedPost.excerpt}
                meta={relatedPost.publishedAt ? formatDate(relatedPost.publishedAt) : "Post"}
                href={`/blog/${relatedPost.slug}`}
                cta="Read post"
              />
            )}
          </ContentGrid>
        </section>
      </Section>
      </Container>
    </>
  );
}

type PageProps = {
  params: Promise<{ slug: string }>;
};





import { staticPageMetadata } from "@/lib/seo";

import { Container } from "@/components/layout/container";
import { ContentCard, ContentGrid } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getAllPublishedPosts } from "@/features/blog/queries";
import { formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.blog;

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getAllPublishedPosts();

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Blog"
          title="Things I'm learning and thinking about"
          description="Thoughts on software engineering, AI, books, productivity, and lifelong learning."
        />
        <ContentGrid
          items={posts}
          emptyTitle="No posts published yet"
          emptyDescription=""
        >
          {(post) => (
            <ContentCard
              key={post._id}
              title={post.title}
              description={post.excerpt}
              meta={post.publishedAt ? formatDate(post.publishedAt) : "Post"}
              tags={[...(post.categories?.map((category) => category.title) ?? []), ...(post.tags?.map((tag) => tag.title) ?? [])].slice(0, 5)}
              href={`/blog/${post.slug}`}
              cta="Read post"
            />
          )}
        </ContentGrid>
      </Section>
    </Container>
  );
}




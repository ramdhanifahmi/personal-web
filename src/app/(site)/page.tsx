import { jsonLdScript, staticPageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ContentCard, ContentGrid, SectionHeader } from "@/components/layout/content-card";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getHomepageContent } from "@/features/site/queries";
import { formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.home;

export const revalidate = 60;

const focusAreas = [
  {
    title: "Backend & APIs",
    description: "Designing reliable services, integrations, and data flows that are easy to operate.",
  },
  {
    title: "Full-stack product work",
    description: "Turning product needs into usable interfaces, clear workflows, and maintainable code.",
  },
  {
    title: "Systems that stay maintainable",
    description: "Keeping implementation choices practical, documented, and ready for future change.",
  },
];

export default async function HomePage() {
  const content = await getHomepageContent();
  const author = content.author;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author?.name ?? siteConfig.author.name,
    jobTitle: author?.role ?? siteConfig.author.role,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
      addressLocality: author?.location ?? siteConfig.author.location,
    },
    sameAs: siteConfig.socials.filter((item) => item.href.startsWith("http")).map((item) => item.href),
  };

  return (
    <>
      <script {...jsonLdScript(personJsonLd)} />
      <Container>
      <Section className="space-y-12">
        <div className="max-w-3xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            {author?.role ?? siteConfig.author.role} · {author?.location ?? siteConfig.author.location}
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl dark:text-neutral-50">
            Fahmi Ramdhani builds practical software for real product needs.
          </h1>
          <p className="text-pretty text-base leading-7 text-neutral-600 sm:text-lg dark:text-neutral-300">
            {author?.bio ?? "I work across backend systems, product engineering, and developer-focused interfaces, with an emphasis on clarity, reliability, and maintainable execution."}
          </p>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <Button asChild variant="secondary">
              <Link href="/resume">View Resume</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/blog">Read Blog</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {focusAreas.map((item) => (
            <div key={item.title} className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
              <h2 className="font-medium text-neutral-950 dark:text-neutral-50">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <section className="space-y-5" aria-labelledby="featured-projects">
          <SectionHeader title="Featured projects" description="Selected work with outcomes, constraints, and implementation tradeoffs." href="/projects" linkLabel="View all projects" />
          <h2 id="featured-projects" className="sr-only">Featured projects</h2>
          <ContentGrid
            items={content.featuredProjects}
            emptyTitle="No featured projects yet"
            emptyDescription=""
          >
            {(project) => (
              <ContentCard
                key={project._id}
                title={project.title}
                description={project.excerpt}
                meta={project.publishedAt ? formatDate(project.publishedAt) : "Project"}
                tags={project.techStack?.slice(0, 4) ?? []}
              />
            )}
          </ContentGrid>
        </section>

        <section className="space-y-5" aria-labelledby="latest-writing">
          <SectionHeader title="Latest writing" description="Engineering notes designed to be readable on a phone." href="/blog" linkLabel="View all posts" />
          <h2 id="latest-writing" className="sr-only">Latest writing</h2>
          <ContentGrid
            items={content.latestPosts}
            emptyTitle="No writing published yet"
            emptyDescription=""
          >
            {(post) => (
              <ContentCard
                key={post._id}
                title={post.title}
                description={post.excerpt}
                meta={post.publishedAt ? formatDate(post.publishedAt) : "Post"}
                tags={[...(post.categories?.map((category) => category.title) ?? []), ...(post.tags?.map((tag) => tag.title) ?? [])].slice(0, 4)}
              />
            )}
          </ContentGrid>
        </section>
      </Section>
      </Container>
    </>
  );
}









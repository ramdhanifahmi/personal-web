export const revalidate = 60;
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { BlogPortableText } from "@/features/blog/components/portable-text";
import { getProjectBySlug, getProjectSlugs } from "@/features/projects/queries";
import { createCanonicalUrl, formatDate, getImageUrl } from "@/lib/content";
import { createPageMetadata, jsonLdScript } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.excerpt ?? "Project case study by Fahmi.";
  const imageUrl = getImageUrl(project.seo?.image ?? project.coverImage, { width: 1200, height: 630 });
  return createPageMetadata({
    title,
    description,
    path: `/projects/${project.slug}`,
    image: imageUrl,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const coverImageUrl = getImageUrl(project.coverImage, { width: 1400, quality: 90 });
  const coverWidth = project.coverImage?.asset?.metadata?.dimensions?.width ?? 1400;
  const coverHeight = project.coverImage?.asset?.metadata?.dimensions?.height ?? 900;
  const demoLink = findProjectLink(project.links, ["demo", "live", "site", "app"]);
  const githubLink = findProjectLink(project.links, ["github", "repo", "source"]);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": githubLink ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.excerpt,
    url: createCanonicalUrl(`/projects/${project.slug}`),
    image: coverImageUrl,
    datePublished: project.publishedAt,
    keywords: project.techStack?.join(", "),
    codeRepository: githubLink?.url,
    programmingLanguage: project.techStack,
  };

  return (
    <>
      <script {...jsonLdScript(projectJsonLd)} />
      <Container>
      <Section className="min-w-0 space-y-8">
        <Button asChild variant="ghost" className="-ml-4">
          <Link href="/projects">← Back to projects</Link>
        </Button>

        <article className="min-w-0 space-y-8">
          <header className="min-w-0 max-w-3xl space-y-5">
            <div className="flex flex-wrap gap-2">
              {project.status ? <StatusBadge status={project.status} /> : null}
              {project.featured ? <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950">Featured</span> : null}
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl dark:text-neutral-50">{project.title}</h1>
            {project.excerpt ? <p className="text-pretty text-lg leading-8 text-neutral-600 dark:text-neutral-300">{project.excerpt}</p> : null}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400">
              {project.publishedAt ? <time dateTime={project.publishedAt}>{formatDate(project.publishedAt)}</time> : null}
              {project.techStack?.slice(0, 8).map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap">
              {demoLink ? <Button asChild><Link href={demoLink.url}>Open demo</Link></Button> : null}
              {githubLink ? <Button asChild variant="secondary"><Link href={githubLink.url}>View GitHub</Link></Button> : null}
            </div>
          </header>

          {coverImageUrl ? (
            <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
              <Image src={coverImageUrl} alt={project.coverImage?.alt ?? project.title} width={coverWidth} height={coverHeight} priority className="h-auto w-full object-cover" sizes="(min-width: 1024px) 1024px, 100vw" />
              {project.coverImage?.caption ? <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm leading-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">{project.coverImage.caption}</figcaption> : null}
            </figure>
          ) : null}

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0 space-y-6">
              <ProjectTextSection title="Problem" body={project.problem} />
              <ProjectTextSection title="Solution" body={project.solution} />
              <ProjectTextSection title="Architecture" body={project.architecture} />
              <ProjectListSection title="Challenges" items={project.challenges} />
              <ProjectListSection title="Lessons learned" items={project.lessonsLearned} />
              <ProjectListSection title="Future improvements" items={project.futureImprovements} />
              {project.body?.length ? <BlogPortableText value={project.body} /> : null}
            </div>

            <aside className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
              <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">Tech stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack?.length ? project.techStack.map((tech) => <span key={tech} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">{tech}</span>) : <p className="text-sm text-neutral-600 dark:text-neutral-400">Tech stack pending.</p>}
              </div>
            </aside>
          </div>

          {project.screenshots?.length ? (
            <section className="space-y-4" aria-labelledby="screenshots">
              <h2 id="screenshots" className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Screenshots</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {project.screenshots.map((image, index) => {
                  const imageUrl = getImageUrl(image, { width: 1000, quality: 90 });
                  if (!imageUrl) return null;
                  return (
                    <figure key={`${image.asset?._ref}-${index}`} className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
                      <Image src={imageUrl} alt={image.alt ?? `${project.title} screenshot ${index + 1}`} width={image.asset?.metadata?.dimensions?.width ?? 1000} height={image.asset?.metadata?.dimensions?.height ?? 700} className="h-auto w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                      {image.caption ? <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm leading-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">{image.caption}</figcaption> : null}
                    </figure>
                  );
                })}
              </div>
            </section>
          ) : null}
        </article>
      </Section>
      </Container>
    </>
  );
}

function ProjectTextSection({ title, body }: Readonly<{ title: string; body?: string }>) {
  if (!body) return null;
  return <section className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800"><h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{title}</h2><p className="mt-3 text-base leading-8 text-neutral-700 dark:text-neutral-300">{body}</p></section>;
}

function ProjectListSection({ title, items }: Readonly<{ title: string; items?: string[] }>) {
  if (!items?.length) return null;
  return <section className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800"><h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{title}</h2><ul className="mt-3 space-y-2 text-base leading-7 text-neutral-700 dark:text-neutral-300">{items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-neutral-400" /><span>{item}</span></li>)}</ul></section>;
}

function StatusBadge({ status }: Readonly<{ status: string }>) {
  return <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium capitalize text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">{status.replace("-", " ")}</span>;
}

function findProjectLink(links: { label: string; url: string }[] | undefined, keywords: string[]) {
  return links?.find((link) => keywords.some((keyword) => `${link.label} ${link.url}`.toLowerCase().includes(keyword)));
}

type PageProps = { params: Promise<{ slug: string }> };





export const revalidate = 60;
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { BlogPortableText } from "@/features/blog/components/portable-text";
import { getBookNoteBySlug, getBookNoteSlugs } from "@/features/book-notes/queries";
import { createCanonicalUrl, formatDate, getImageUrl } from "@/lib/content";

export async function generateStaticParams() {
  const slugs = await getBookNoteSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getBookNoteBySlug(slug);

  if (!note) {
    return { title: "Book note not found" };
  }

  const title = note.seo?.title ?? note.title;
  const description = note.seo?.description ?? note.excerpt ?? "Book note by Fahmi.";
  const imageUrl = getImageUrl(note.seo?.image ?? note.coverImage, { width: 1200, height: 630 });

  return {
    title,
    description,
    alternates: { canonical: createCanonicalUrl(`/book-notes/${note.slug}`) },
    openGraph: {
      title,
      description,
      images: imageUrl ? [{ url: imageUrl, alt: note.seo?.image?.alt ?? note.coverImage?.alt ?? note.title }] : undefined,
    },
  };
}

export default async function BookNoteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const note = await getBookNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const imageUrl = getImageUrl(note.coverImage, { width: 1000, quality: 90 });

  return (
    <Container>
      <Section className="min-w-0 space-y-8">
        <Button asChild variant="ghost" className="-ml-4">
          <Link href="/book-notes">← Back to book notes</Link>
        </Button>
        <article className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0 space-y-8">
            <header className="min-w-0 max-w-3xl space-y-5">
              <div className="flex flex-wrap gap-2">
                {note.status ? <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium capitalize text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">{note.status}</span> : null}
                {note.rating ? <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium text-neutral-50 dark:bg-neutral-50 dark:text-neutral-950">{note.rating}/5</span> : null}
              </div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl dark:text-neutral-50">{note.title}</h1>
              {note.bookAuthor ? <p className="text-lg text-neutral-600 dark:text-neutral-300">By {note.bookAuthor}</p> : null}
              {note.excerpt ? <p className="text-pretty text-lg leading-8 text-neutral-600 dark:text-neutral-300">{note.excerpt}</p> : null}
              {note.publishedAt ? <time className="block text-sm text-neutral-500 dark:text-neutral-400" dateTime={note.publishedAt}>{formatDate(note.publishedAt)}</time> : null}
            </header>

            {imageUrl ? (
              <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
                <Image src={imageUrl} alt={note.coverImage?.alt ?? note.title} width={note.coverImage?.asset?.metadata?.dimensions?.width ?? 1000} height={note.coverImage?.asset?.metadata?.dimensions?.height ?? 700} priority className="h-auto w-full object-cover" sizes="(min-width: 1024px) 768px, 100vw" />
                {note.coverImage?.caption ? <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm leading-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">{note.coverImage.caption}</figcaption> : null}
              </figure>
            ) : null}

            <BlogPortableText value={note.body} />
          </div>

          <aside className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">Tags</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {note.tags?.length ? note.tags.map((tag) => <span key={tag._id} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">{tag.title}</span>) : <p className="text-sm text-neutral-600 dark:text-neutral-400">No tags yet.</p>}
            </div>
          </aside>
        </article>
      </Section>
    </Container>
  );
}

type PageProps = { params: Promise<{ slug: string }> };



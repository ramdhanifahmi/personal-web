import { staticPageMetadata } from "@/lib/seo";

import { Container } from "@/components/layout/container";
import { ContentCard, ContentGrid } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getAllBookNotes } from "@/features/book-notes/queries";
import { formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.bookNotes;

export const revalidate = 60;

export default async function BookNotesPage() {
  const notes = await getAllBookNotes();

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Book Notes"
          title="Compact notes from books, essays, and useful references."
          description="Readable book cards with status, rating, author, and practical takeaways."
        />
        <ContentGrid
          items={notes}
          emptyTitle="Book notes are coming soon"
          emptyDescription="Add book note documents in Sanity Studio to publish reading highlights here."
        >
          {(note) => (
            <ContentCard
              key={note._id}
              title={note.title}
              description={note.excerpt ?? (note.bookAuthor ? `By ${note.bookAuthor}` : undefined)}
              meta={[note.bookAuthor ? `By ${note.bookAuthor}` : undefined, note.status, note.rating ? `${note.rating}/5` : undefined, note.publishedAt ? formatDate(note.publishedAt) : undefined].filter(Boolean).join(" · ") || "Book note"}
              tags={note.tags?.map((tag) => tag.title).slice(0, 5) ?? []}
              href={`/book-notes/${note.slug}`}
              cta="Read note"
            />
          )}
        </ContentGrid>
      </Section>
    </Container>
  );
}



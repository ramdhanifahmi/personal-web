import { staticPageMetadata } from "@/lib/seo";

import { Container } from "@/components/layout/container";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/layout/prose";
import { Section } from "@/components/layout/section";
import { getNowPage } from "@/features/site/queries";
import { blocksToPlainText, formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.now;

export const revalidate = 60;

export default async function NowPage() {
  const nowPage = await getNowPage();

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Now"
          title={nowPage?.title ?? "Current focus, projects, and learning priorities."}
          description={nowPage?.intro ?? "A lightweight page designed to be easy to update from a phone through Sanity Studio."}
        />
        {!nowPage ? (
          <EmptyState title="Current focus is coming soon" description="Create a Now Page document in Sanity Studio to publish current priorities here." />
        ) : (
          <div className="space-y-6">
            {nowPage.updatedAt ? <p className="text-sm text-neutral-500 dark:text-neutral-400">Updated {formatDate(nowPage.updatedAt)}</p> : null}
            {nowPage.focusAreas?.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {nowPage.focusAreas.map((area, index) => (
                  <article key={`${area.title}-${index}`} className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
                    <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">{area.title}</h2>
                    {area.description ? <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{area.description}</p> : null}
                  </article>
                ))}
              </div>
            ) : null}
            {nowPage.body?.length ? (
              <Prose className="max-w-3xl rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
                <p>{blocksToPlainText(nowPage.body)}</p>
              </Prose>
            ) : null}
          </div>
        )}
      </Section>
    </Container>
  );
}



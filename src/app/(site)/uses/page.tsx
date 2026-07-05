import { staticPageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getUsesPage } from "@/features/site/queries";

export const metadata = staticPageMetadata.uses;

export const revalidate = 60;

export default async function UsesPage() {
  const usesPage = await getUsesPage();

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Uses"
          title={usesPage?.title ?? "Tools and setup behind the work."}
          description={usesPage?.intro ?? "Hardware, software, workflows, and everyday tools will be editable from Sanity."}
        />
        {!usesPage ? (
          <EmptyState title="Uses content is coming soon" description="Create a Uses Page document in Sanity Studio to publish tools and setup here." />
        ) : usesPage.groups?.length ? (
          <div className="space-y-6">
            {usesPage.groups.map((group, index) => (
              <section key={`${group.title}-${index}`} className="space-y-4" aria-labelledby={`uses-${index}`}>
                <h2 id={`uses-${index}`} className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{group.title}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {group.items?.map((item) => (
                    <article key={`${group.title}-${item.name}`} className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
                      <h3 className="font-semibold text-neutral-950 dark:text-neutral-50">{item.name}</h3>
                      {item.description ? <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{item.description}</p> : null}
                      {item.link ? (
                        <Link href={item.link} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-neutral-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-50 dark:focus-visible:ring-neutral-50">
                          Open link
                        </Link>
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState title="No tools listed yet" description="Add tool groups in Sanity Studio to fill this page." />
        )}
      </Section>
    </Container>
  );
}



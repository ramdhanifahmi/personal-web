import { staticPageMetadata } from "@/lib/seo";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Prose } from "@/components/layout/prose";
import { Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import { getAuthor } from "@/features/site/queries";

export const metadata = staticPageMetadata.about;

export const revalidate = 60;

export default async function AboutPage() {
  const author = await getAuthor();

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="About"
          title={`${author?.name ?? siteConfig.author.name} builds practical software with product context.`}
          description={author?.bio ?? "A concise overview for recruiters, engineering managers, founders, and developer peers."}
        />
        <div className="grid gap-4 md:grid-cols-[1.4fr_0.8fr]">
          <Prose className="max-w-3xl rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <p>
              {author?.bio ??
                "Fahmi is a software engineer based in Indonesia. This site collects selected projects, engineering writing, resume highlights, book notes, and current focus areas."}
            </p>
            <p>
              The site is designed for quick scanning on mobile while still giving enough context for recruiters, engineering managers, founders, and developer peers.
            </p>
          </Prose>
          <aside className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">Profile</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400">Role</dt>
                <dd className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{author?.role ?? siteConfig.author.role}</dd>
              </div>
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400">Location</dt>
                <dd className="mt-1 font-medium text-neutral-950 dark:text-neutral-50">{author?.location ?? siteConfig.author.location}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </Container>
  );
}



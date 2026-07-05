import { staticPageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { getResume } from "@/features/resume/queries";
import { formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.resume;

export const revalidate = 60;

const fallbackCvUrl = "/Fahmi-Ramdhani-Resume.pdf";

export default async function ResumePage() {
  const resume = await getResume();
  const cvUrl = resume?.cvFile?.asset?.url ?? fallbackCvUrl;

  return (
    <Container>
      <Section className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <PageHeader
            eyebrow="Resume"
            title="Experience designed for quick mobile scanning."
            description={resume?.summary ?? "Roles, impact, skills, education, and highlights structured for recruiter review on phone."}
          />
          <aside className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">Recruiter shortcuts</h2>
            <div className="mt-4 grid gap-3">
              <Button asChild>
                <Link href={cvUrl}>Download CV</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/contact">Contact Fahmi</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
              CV uses Sanity when uploaded, with a local PDF fallback.
            </p>
          </aside>
        </div>

        {!resume ? (
          <EmptyState
            title="Resume content is coming soon"
            description="Create a Resume document in Sanity Studio to publish experience, skills, languages, and education here."
          />
        ) : (
          <div className="space-y-8">
            <section className="space-y-4" aria-labelledby="experience-heading">
              <h2 id="experience-heading" className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Experience</h2>
              {resume.experience?.length ? (
                <div className="relative space-y-4 before:absolute before:left-4 before:top-2 before:hidden before:h-full before:w-px before:bg-neutral-200 sm:pl-10 sm:before:block dark:before:bg-neutral-800">
                  {resume.experience.map((item, index) => (
                    <article key={`${item.company}-${item.role}-${index}`} className="relative rounded-3xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
                      <span aria-hidden="true" className="absolute -left-[2.15rem] top-6 hidden size-3 rounded-full bg-neutral-950 ring-4 ring-white sm:block dark:bg-neutral-50 dark:ring-neutral-950" />
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                          {[formatDate(item.startDate), item.current ? "Present" : formatDate(item.endDate)].filter(Boolean).join(" — ")}
                        </p>
                        <h3 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">{item.role}</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{[item.company, item.location].filter(Boolean).join(" · ")}</p>
                      </div>
                      {item.highlights?.length ? (
                        <ul className="mt-4 space-y-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-neutral-400" /><span>{highlight}</span></li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState title="Experience is pending" description="Add experience entries in Sanity Studio." />
              )}
            </section>

            <section className="grid gap-4 md:grid-cols-3" aria-label="Skills, languages, and education">
              <ResumePanel title="Skills">
                {resume.skillGroups?.length ? (
                  <div className="space-y-4">
                    {resume.skillGroups.map((group, index) => (
                      <div key={`${group.title}-${index}`}>
                        <h3 className="text-sm font-medium text-neutral-950 dark:text-neutral-50">{group.title}</h3>
                        <ChipList items={group.skills ?? []} />
                      </div>
                    ))}
                  </div>
                ) : <p className="text-sm text-neutral-600 dark:text-neutral-400">Skills will appear after they are added in Sanity.</p>}
              </ResumePanel>

              <ResumePanel title="Languages">
                {resume.languages?.length ? <ChipList items={resume.languages} /> : <p className="text-sm text-neutral-600 dark:text-neutral-400">Languages will appear after they are added in Sanity.</p>}
              </ResumePanel>

              <ResumePanel title="Education">
                {resume.education?.length ? (
                  <div className="space-y-4">
                    {resume.education.map((item, index) => (
                      <article key={`${item.institution}-${index}`} className="text-sm leading-6">
                        <h3 className="font-medium text-neutral-950 dark:text-neutral-50">{item.institution}</h3>
                        <p className="text-neutral-600 dark:text-neutral-400">{item.degree}</p>
                        <p className="text-neutral-500 dark:text-neutral-500">{[formatDate(item.startDate), formatDate(item.endDate)].filter(Boolean).join(" — ")}</p>
                      </article>
                    ))}
                  </div>
                ) : <p className="text-sm text-neutral-600 dark:text-neutral-400">Education will appear after it is added in Sanity.</p>}
              </ResumePanel>
            </section>
          </div>
        )}
      </Section>
    </Container>
  );
}

function ResumePanel({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) {
  return <div className="space-y-4 rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800"><h2 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{title}</h2>{children}</div>;
}

function ChipList({ items }: Readonly<{ items: string[] }>) {
  return <div className="mt-2 flex flex-wrap gap-2">{items.map((item) => <span key={item} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">{item}</span>)}</div>;
}



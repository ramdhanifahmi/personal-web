import { staticPageMetadata } from "@/lib/seo";
import Image from "next/image";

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
          title={`Hi, I'm Fahmi, a Software Engineer based in Indonesia.`}
          description={author?.bio ?? "This website is my digital home, a place where I share projects I've built, document what I'm learning, publish technical & personal writing, and book notes."}
        />
        <div className="grid gap-4 md:grid-cols-[1.4fr_0.8fr]">
          <Prose className="max-w-3xl rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <p>
              {author?.bio ??
                  "I enjoy building reliable software, exploring emerging technologies, and continuously learning across disciplines. My primary focus is backend engineering, but I'm equally fascinated by AI, distributed systems, cloud infrastructure, and the science behind how complex systems work." }
              </p>
              <p>
                  {"Outside of work, I'm an avid reader who believes that great engineering comes from broad curiosity. I enjoy exploring topics ranging from software architecture and artificial intelligence to bioengineering, productivity, and philosophy. Many of these ideas eventually find their way into the articles I publish here."}
              </p>
              <p>
                  {"Whether you're here to explore my work, read an article, or simply say hello, welcome."}
            </p>
          </Prose>
          <aside className="rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
            <div className="flex items-center gap-4">
              <Image
                src="/Fahmi Portrait.png"
                alt="Portrait of Fahmi Ramdhani"
                width={96}
                height={96}
                sizes="96px"
                className="size-20 rounded-full object-cover object-[50%_34%] ring-1 ring-neutral-200 dark:ring-neutral-800"
              />
              <div>
                <h2 className="font-semibold text-neutral-950 dark:text-neutral-50">Profile</h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{siteConfig.author.name}</p>
              </div>
            </div>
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




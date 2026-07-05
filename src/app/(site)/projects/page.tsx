import { staticPageMetadata } from "@/lib/seo";

import { Container } from "@/components/layout/container";
import { ContentCard, ContentGrid } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getAllProjects } from "@/features/projects/queries";
import { formatDate } from "@/lib/content";

export const metadata = staticPageMetadata.projects;

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const sortedProjects = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Projects"
          title="Selected work with problem, solution, and engineering tradeoffs."
          description="Tap-friendly project cards with status, stack, and essential context visible on phone."
        />
        <ContentGrid
          items={sortedProjects}
          emptyTitle="Projects are coming soon"
          emptyDescription="Add project documents in Sanity Studio to publish selected work here."
        >
          {(project) => (
            <ContentCard
              key={project._id}
              title={project.title}
              description={project.excerpt}
              meta={[project.featured ? "Featured" : undefined, project.status?.replace("-", " "), project.publishedAt ? formatDate(project.publishedAt) : undefined].filter(Boolean).join(" · ") || "Project"}
              tags={project.techStack?.slice(0, 5) ?? []}
              href={`/projects/${project.slug}`}
              cta="View case study"
            />
          )}
        </ContentGrid>
      </Section>
    </Container>
  );
}



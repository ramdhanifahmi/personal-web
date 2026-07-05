import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Studio } from "@/components/studio";
import { hasSanityProject } from "@/sanity/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Studio",
  description: "Sanity Studio for Fahmi's personal website.",
};

export default function StudioPage() {
  if (!hasSanityProject) {
    return (
      <Container>
        <Section>
          <PageHeader
            eyebrow="Sanity Studio"
            title="Add Sanity environment variables to open Studio."
            description="Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and NEXT_PUBLIC_SANITY_API_VERSION in your local .env file. Private tokens must stay server-only."
          />
        </Section>
      </Container>
    );
  }

  return <Studio />;
}

import Link from "next/link";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container>
      <Section className="space-y-6">
        <PageHeader
          eyebrow="404"
          title="This page does not exist."
          description="The page may have moved, or the content has not been published yet."
        />
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
      </Section>
    </Container>
  );
}
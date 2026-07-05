import { staticPageMetadata } from "@/lib/seo";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ContentCard } from "@/components/layout/content-card";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata = staticPageMetadata.contact;

export default function ContactPage() {
  const email = siteConfig.socials.find((item) => item.href.startsWith("mailto:"));
  const otherLinks = siteConfig.socials.filter((item) => item.label !== "GitHub" && !item.href.startsWith("mailto:"));

  return (
    <Container>
      <Section className="space-y-8">
        <PageHeader
          eyebrow="Contact"
          title="Reach out for roles, projects, and thoughtful collaboration."
          description="Best for software engineering roles, product-minded technical work, and developer conversations."
        />
        <div className="grid gap-3 sm:flex sm:flex-wrap">
          <Button asChild variant="secondary">
            <Link href={email?.href ?? "mailto:hello@example.com"}>Email Fahmi</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/resume">Review Resume</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherLinks.map((item) => (
            <ContentCard key={item.href} title={item.label} description="Open this profile to continue the conversation." href={item.href} cta="Open link" />
          ))}
        </div>
      </Section>
    </Container>
  );
}




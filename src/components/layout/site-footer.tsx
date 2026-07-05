import Link from "next/link";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 py-6 dark:border-neutral-800">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Social links" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {siteConfig.socials.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-11 py-3 text-neutral-600 underline-offset-4 hover:text-neutral-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:ring-neutral-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            © {siteConfig.author.name} - Software Engineer
          </p>
        </div>
      </Container>
    </footer>
  );
}

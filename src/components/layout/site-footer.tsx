import Link from "next/link";

import { Container } from "@/components/layout/container";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
      <Container className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm space-y-2">
            <p className="font-semibold text-neutral-950 dark:text-neutral-50">{siteConfig.title}</p>
            <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">{siteConfig.description}</p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-11 rounded-xl py-3 text-neutral-600 underline-offset-4 hover:text-neutral-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:ring-neutral-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-sm text-neutral-500 dark:text-neutral-500">
          © {new Date().getFullYear()} {siteConfig.author.name}. Built for clarity, speed, and mobile reading.
        </p>
      </Container>
    </footer>
  );
}
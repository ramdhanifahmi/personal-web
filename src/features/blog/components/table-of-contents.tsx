import Link from "next/link";

import type { TableOfContentsItem } from "@/lib/content";

export function TableOfContents({ items }: Readonly<{ items: TableOfContentsItem[] }>) {
  if (!items.length) {
    return null;
  }

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800">
        <h2 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">On this page</h2>
        <nav aria-label="Table of contents" className="mt-4">
          <ol className="space-y-3 text-sm leading-6">
            {items.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
                <Link href={`#${item.id}`} className="text-neutral-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:focus-visible:ring-neutral-50">
                  {item.text}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </aside>
  );
}

export function MobileTableOfContents({ items }: Readonly<{ items: TableOfContentsItem[] }>) {
  if (!items.length) {
    return null;
  }

  return (
    <details className="rounded-3xl border border-neutral-200 p-4 lg:hidden dark:border-neutral-800">
      <summary className="min-h-11 cursor-pointer list-none text-sm font-semibold text-neutral-950 dark:text-neutral-50">
        On this page
      </summary>
      <nav aria-label="Mobile table of contents" className="mt-3">
        <ol className="space-y-3 text-sm leading-6">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
              <Link href={`#${item.id}`} className="text-neutral-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:focus-visible:ring-neutral-50">
                {item.text}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

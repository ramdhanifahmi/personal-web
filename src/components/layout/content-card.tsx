import Link from "next/link";

import { EmptyState } from "@/components/layout/empty-state";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
}: Readonly<{
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}>) {
  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
      <div className="min-w-0 space-y-2">
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            {description}
          </p>
        ) : null}
      </div>
      {href && linkLabel ? (
        <Link
          href={href}
          className="inline-flex min-h-11 items-center rounded-full text-sm font-medium text-neutral-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-50 dark:focus-visible:ring-neutral-50"
        >
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}

export function ContentCard({
  title,
  description,
  meta,
  tags = [],
  href,
  cta = "Read more",
  className,
}: Readonly<{
  title: string;
  description?: string;
  meta?: string;
  tags?: string[];
  href?: string;
  cta?: string;
  className?: string;
}>) {
  const body = (
    <article
      className={cn(
        "flex h-full min-w-0 flex-col rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950",
        className,
      )}
    >
      {meta ? <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">{meta}</p> : null}
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">{title}</h3>
      {description ? <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{description}</p> : null}
      {tags.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      {href ? <span className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-neutral-950 dark:text-neutral-50">{cta}</span> : null}
    </article>
  );

  if (!href) {
    return body;
  }

  return (
    <Link href={href} className="block min-w-0 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-neutral-50">
      {body}
    </Link>
  );
}

export function ContentGrid<T>({
  items,
  emptyTitle,
  emptyDescription,
  children,
}: Readonly<{
  items: T[];
  emptyTitle: string;
  emptyDescription: string;
  children: (item: T) => React.ReactNode;
}>) {
  if (!items.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(children)}</div>;
}


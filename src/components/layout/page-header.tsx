import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: Readonly<{
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}>) {
  return (
    <header className={cn("max-w-3xl space-y-4", className)}>
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-neutral-50">
        {title}
      </h1>
      {description ? (
        <p className="text-pretty text-base leading-7 text-neutral-600 sm:text-lg dark:text-neutral-300">
          {description}
        </p>
      ) : null}
    </header>
  );
}
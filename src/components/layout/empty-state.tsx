import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  className,
}: Readonly<{
  title: string;
  description: string;
  className?: string;
}>) {
  return (
    <div className={cn("min-w-0 rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-6 text-sm dark:border-neutral-800 dark:bg-neutral-950", className)}>
      <h2 className="font-medium text-neutral-950 dark:text-neutral-50">{title}</h2>
      <p className="mt-2 leading-6 text-neutral-600 dark:text-neutral-400">{description}</p>
    </div>
  );
}

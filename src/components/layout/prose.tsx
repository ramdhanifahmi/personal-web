import { cn } from "@/lib/utils";

export function Prose({
  className,
  children,
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) {
  return (
    <div
      className={cn(
        "max-w-none text-base leading-7 text-neutral-700 dark:text-neutral-300",
        "[&_a]:font-medium [&_a]:text-neutral-950 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-neutral-50",
        "[&_code]:break-words [&_code]:rounded-md [&_code]:bg-neutral-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm dark:[&_code]:bg-neutral-900",
        "[&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-neutral-950 [&_pre]:p-4 [&_pre]:text-neutral-50",
        "[&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) {
  return <section className={cn("py-10 sm:py-14 lg:py-20", className)}>{children}</section>;
}
import { cn } from "@/lib/utils";

const toneClassName = {
  note: "border-neutral-300 bg-neutral-50 text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200",
  tip: "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100",
  warning: "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100",
  success: "border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100",
};

export function Callout({
  value,
}: Readonly<{
  value?: {
    tone?: "note" | "tip" | "warning" | "success";
    title?: string;
    body?: string;
  };
}>) {
  if (!value?.body) {
    return null;
  }

  const tone = value.tone ?? "note";

  return (
    <aside className={cn("my-6 rounded-3xl border p-5 text-sm leading-6", toneClassName[tone])}>
      {value.title ? <p className="mb-2 font-semibold">{value.title}</p> : null}
      <p>{value.body}</p>
    </aside>
  );
}

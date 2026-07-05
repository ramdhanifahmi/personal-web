export function CodeBlock({
  value,
}: Readonly<{
  value?: {
    language?: string;
    filename?: string;
    code?: string;
  };
}>) {
  if (!value?.code) {
    return null;
  }

  return (
    <figure className="my-8 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 text-neutral-50">
      {(value.filename || value.language) ? (
        <figcaption className="flex min-h-11 items-center justify-between gap-3 border-b border-neutral-800 px-4 text-xs text-neutral-400">
          <span className="truncate">{value.filename ?? "Code"}</span>
          {value.language ? <span className="shrink-0 uppercase tracking-[0.16em]">{value.language}</span> : null}
        </figcaption>
      ) : null}
      <div className="overflow-x-auto">
        <pre className="min-w-full p-4 text-sm leading-6 [tab-size:2]">
          <code>{value.code}</code>
        </pre>
      </div>
    </figure>
  );
}

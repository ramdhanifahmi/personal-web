import type { PortableTextComponents } from "@portabletext/react";
import { PortableText } from "@portabletext/react";
import Link from "next/link";

import { Callout } from "@/features/blog/components/callout";
import { CodeBlock } from "@/features/blog/components/code-block";
import { SanityImageFigure } from "@/features/blog/components/sanity-image-figure";
import type { PortableTextBlock } from "@/types/content";

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => (
      <h2 id={headingId(value)} className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-neutral-950 sm:mt-12 dark:text-neutral-50">
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3 id={headingId(value)} className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
        {children}
      </h3>
    ),
    normal: ({ children }) => <p className="my-5 text-base leading-8 text-neutral-700 dark:text-neutral-300">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-neutral-300 pl-5 text-lg leading-8 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6 text-base leading-8 text-neutral-700 dark:text-neutral-300">{children}</ul>,
    number: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 text-base leading-8 text-neutral-700 dark:text-neutral-300">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : typeof value?.url === "string" ? value.url : "#";
      const isExternal = href.startsWith("http");

      return (
        <Link
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
          className="font-medium text-neutral-950 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-50 dark:focus-visible:ring-neutral-50"
        >
          {children}
        </Link>
      );
    },
    code: ({ children }) => (
      <code className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[0.9em] text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50">
        {children}
      </code>
    ),
  },
  types: {
    table: ({ value }) => <TableBlock value={value} />,
    imageWithAlt: ({ value }) => <SanityImageFigure value={value} />,
    codeBlock: ({ value }) => <CodeBlock value={value} />,
    callout: ({ value }) => <Callout value={value} />,
    break: () => <hr className="my-10 border-neutral-200 dark:border-neutral-800" />,
  },
  unknownType: () => null,
  unknownMark: ({ children }) => <>{children}</>,
};

export function BlogPortableText({ value }: Readonly<{ value?: PortableTextBlock[] }>) {
  if (!value?.length) {
    return null;
  }

  return (
    <div className="min-w-0 max-w-none overflow-hidden">
      <PortableText value={value} components={components} />
    </div>
  );
}

function TableBlock({ value }: Readonly<{ value: unknown }>) {
  const rows = Array.isArray((value as { rows?: unknown[] }).rows) ? (value as { rows: Array<{ cells?: string[] }> }).rows : [];

  if (!rows.length) {
    return null;
  }

  return (
    <div className="my-8 overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <table className="min-w-full text-left text-sm">
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-neutral-200 last:border-b-0 dark:border-neutral-800">
              {(row.cells ?? []).map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="min-w-40 px-4 py-3 align-top text-neutral-700 dark:text-neutral-300">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function headingId(value: unknown) {
  const block = value as PortableTextBlock;
  const text = block.children?.map((child) => child.text ?? "").join("") ?? "";

  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}


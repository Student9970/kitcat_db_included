import Link from "next/link";
import type { ArticleHeading } from "@/types/content";
import { cn } from "@/lib/utils";

interface TOCProps {
  headings: ArticleHeading[];
  className?: string;
}

export function TOC({ headings, className }: TOCProps) {
  const items = headings.filter((heading) => heading.level <= 3);

  if (!items.length) return null;

  return (
    <nav
      aria-label="Table of contents"
      className={cn(
        "rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        className,
      )}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        On this page
      </p>
      <ol className="mt-4 space-y-2 text-sm">
        {items.map((heading) => (
          <li
            key={heading.id}
            style={{ paddingLeft: `${(heading.level - 2) * 0.75}rem` }}
          >
            <Link
              href={`#${heading.id}`}
              className="text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              {heading.text}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

import Link from "next/link";
import type { Article } from "@/types/content";

interface ArticleNavigationProps {
  previous?: Article;
  next?: Article;
}

export function ArticleNavigation({ previous, next }: ArticleNavigationProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Article navigation"
      className="mt-12 grid gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/blog/${previous.slug}/`}
          className="rounded-3xl border border-zinc-200 p-5 transition hover:border-amber-300 dark:border-zinc-800 dark:hover:border-amber-500/40"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Previous</p>
          <p className="mt-2 font-semibold text-zinc-950 dark:text-white">{previous.title}</p>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/blog/${next.slug}/`}
          className="rounded-3xl border border-zinc-200 p-5 text-right transition hover:border-amber-300 dark:border-zinc-800 dark:hover:border-amber-500/40"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Next</p>
          <p className="mt-2 font-semibold text-zinc-950 dark:text-white">{next.title}</p>
        </Link>
      ) : null}
    </nav>
  );
}

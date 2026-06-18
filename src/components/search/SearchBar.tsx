"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import searchIndex from "@/data/search-index.json";
import type { SearchDocument } from "@/types/content";
import { highlightMatch } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  compact?: boolean;
  className?: string;
}

export function SearchBar({ compact = false, className }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const fuse = useMemo(
    () =>
      new Fuse(searchIndex as SearchDocument[], {
        keys: ["title", "description", "tags", "category"],
        threshold: 0.35,
        includeMatches: true,
      }),
    [],
  );

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return fuse.search(query).slice(0, 6);
  }, [fuse, query]);

  return (
    <div className={cn("relative", className)}>
      <label className="sr-only" htmlFor="site-search">
        Search articles
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        placeholder={compact ? "Search..." : "Search articles, tags, categories..."}
        className={cn(
          "rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 outline-none ring-amber-500/30 transition focus:ring-4 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
          compact ? "w-36 sm:w-52" : "w-full",
        )}
      />

      {isOpen && query.trim() ? (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
          {results.length ? (
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {results.map(({ item, matches }) => {
                const titleMatch = matches?.find((match) => match.key === "title");
                const titleHtml = titleMatch?.value
                  ? highlightMatch(titleMatch.value, query)
                  : item.title;

                return (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}/`}
                      className="block px-4 py-3 transition hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      onClick={() => setIsOpen(false)}
                    >
                      <p
                        className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
                        dangerouslySetInnerHTML={{ __html: titleHtml }}
                      />
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-4 py-6 text-sm text-zinc-500 dark:text-zinc-400">
              No articles found for &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

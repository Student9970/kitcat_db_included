"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Fuse from "fuse.js";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SearchBar } from "@/components/search/SearchBar";
import { siteConfig } from "@/config/site";
import type { ArticleListItem } from "@/types/article-list";
import { cn } from "@/lib/utils";

interface BlogListingProps {
  articles: ArticleListItem[];
  initialCategory?: string;
  initialQuery?: string;
  initialPage?: number;
}

export function BlogListing({
  articles,
  initialCategory,
  initialQuery = "",
  initialPage = 1,
}: BlogListingProps) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);

  const fuse = useMemo(
    () =>
      new Fuse(articles, {
        keys: ["title", "description", "tags", "category"],
        threshold: 0.35,
      }),
    [articles],
  );

  const filteredArticles = useMemo(() => {
    let results = articles;

    if (category !== "all") {
      results = results.filter((article) => article.category === category);
    }

    if (query.trim()) {
      results = fuse.search(query).map(({ item }) => item);
      if (category !== "all") {
        results = results.filter((article) => article.category === category);
      }
    }

    return results;
  }, [articles, category, fuse, query]);

  const { paginated, totalPages, currentPage } = useMemo(() => {
    const totalPages = Math.max(
      1,
      Math.ceil(filteredArticles.length / siteConfig.postsPerPage),
    );
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const start = (currentPage - 1) * siteConfig.postsPerPage;

    return {
      paginated: filteredArticles.slice(start, start + siteConfig.postsPerPage),
      totalPages,
      currentPage,
    };
  }, [filteredArticles, page]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "all"}
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
          >
            All
          </FilterChip>
          {siteConfig.categories.map((item) => (
            <FilterChip
              key={item.slug}
              active={category === item.slug}
              onClick={() => {
                setCategory(item.slug);
                setPage(1);
              }}
            >
              {item.name}
            </FilterChip>
          ))}
        </div>
        <div className="w-full max-w-md">
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Filter articles..."
            className="w-full rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-amber-500/30 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
      </div>

      <div className="mt-8 hidden sm:block">
        <SearchBar />
      </div>

      {paginated.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {paginated.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-3xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          No articles match your filters yet.
        </p>
      )}

      {totalPages > 1 ? (
        <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition",
              currentPage <= 1
                ? "cursor-not-allowed border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600"
                : "border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-200",
            )}
          >
            Previous
          </button>
          <span className="px-3 text-sm text-zinc-500 dark:text-zinc-400">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition",
              currentPage >= totalPages
                ? "cursor-not-allowed border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600"
                : "border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-200",
            )}
          >
            Next
          </button>
        </nav>
      ) : null}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition",
        active
          ? "bg-zinc-950 text-white dark:bg-amber-500 dark:text-zinc-950"
          : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-300",
      )}
    >
      {children}
    </button>
  );
}

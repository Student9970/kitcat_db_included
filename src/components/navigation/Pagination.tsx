import Link from "next/link";
import { cn } from "@/lib/utils";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
  query?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  query?: Record<string, string | undefined>,
) {
  const params = new URLSearchParams();

  if (page > 1) {
    params.set("page", String(page));
  }

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
  }

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

export function Pagination({
  basePath,
  currentPage,
  totalPages,
  query,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <Link
        href={buildHref(basePath, currentPage - 1, query)}
        aria-disabled={currentPage <= 1}
        className={cn(
          "rounded-full border px-4 py-2 text-sm font-medium transition",
          currentPage <= 1
            ? "pointer-events-none border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600"
            : "border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-200",
        )}
      >
        Previous
      </Link>

      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={buildHref(basePath, page, query)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition",
                isActive
                  ? "bg-zinc-950 text-white dark:bg-amber-500 dark:text-zinc-950"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900",
              )}
            >
              {page}
            </Link>
          );
        })}
      </div>

      <Link
        href={buildHref(basePath, currentPage + 1, query)}
        aria-disabled={currentPage >= totalPages}
        className={cn(
          "rounded-full border px-4 py-2 text-sm font-medium transition",
          currentPage >= totalPages
            ? "pointer-events-none border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600"
            : "border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-200",
        )}
      >
        Next
      </Link>
    </nav>
  );
}

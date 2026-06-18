import Link from "next/link";
import Image from "next/image";
import type { ArticleListItem } from "@/types/article-list";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: ArticleListItem;
  priority?: boolean;
  className?: string;
}

export function ArticleCard({ article, priority = false, className }: ArticleCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950",
        className,
      )}
    >
      <Link href={`/blog/${article.slug}/`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={article.featuredImage}
            alt={article.title}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
            <span>{article.category}</span>
            <span aria-hidden="true">•</span>
            <span>{article.readingTime} min read</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 transition group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
            {article.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
            {article.description}
          </p>
          <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
            {formatDate(article.publishDate)}
          </p>
        </div>
      </Link>
    </article>
  );
}

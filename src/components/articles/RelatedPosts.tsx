import Link from "next/link";
import { ArticleCard } from "@/components/articles/ArticleCard";
import type { Article } from "@/types/content";

interface RelatedPostsProps {
  articles: Article[];
}

export function RelatedPosts({ articles }: RelatedPostsProps) {
  if (!articles.length) return null;

  return (
    <section className="mt-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            Keep Reading
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Related Articles
          </h2>
        </div>
        <Link
          href="/blog/"
          className="hidden text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white sm:inline"
        >
          View all
        </Link>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

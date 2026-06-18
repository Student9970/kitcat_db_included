import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/content";
import { formatDate } from "@/lib/utils";

interface FeaturedArticleProps {
  article: Article;
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-950 text-white shadow-lg dark:border-zinc-800">
      <div className="absolute inset-0">
        <Image
          src={article.featuredImage}
          alt={article.title}
          fill
          priority
          className="object-cover opacity-60 transition duration-700 group-hover:scale-105"
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20" />
      </div>
      <div className="relative flex min-h-[28rem] flex-col justify-end p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
          Featured • {article.category}
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          <Link href={`/blog/${article.slug}/`} className="hover:text-amber-200">
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-200 sm:text-base">
          {article.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-300">
          <span>{formatDate(article.publishDate)}</span>
          <span>{article.readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}

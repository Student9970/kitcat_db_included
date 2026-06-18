import { FeaturedArticle } from "@/components/articles/FeaturedArticle";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { CategoryCard } from "@/components/categories/CategoryCard";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { SearchBar } from "@/components/search/SearchBar";
import { siteConfig } from "@/config/site";
import {
  getFeaturedArticles,
  getLatestArticles,
  getPopularCategories,
} from "@/lib/content";

export const revalidate = 60;

export default async function HomePage() {
  const [featuredList, latest, categories] = await Promise.all([
    getFeaturedArticles(1),
    getLatestArticles(6),
    getPopularCategories(4),
  ]);
  const featured = featuredList[0];

  return (
    <div>
      <section className="border-b border-zinc-200 bg-gradient-to-b from-amber-50/70 to-transparent dark:border-zinc-800 dark:from-zinc-900/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
                {siteConfig.niche} niche journal
              </p>
              <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                Modern cat care guides for owners who want clear, trustworthy answers.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-300">
                {siteConfig.description}
              </p>
              <div className="mt-8 max-w-xl">
                <SearchBar />
              </div>
            </div>
            {featured ? <FeaturedArticle article={featured} /> : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              Latest
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Fresh from the journal
            </h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latest.map((article, index) => (
            <ArticleCard key={article.slug} article={article} priority={index < 2} />
          ))}
        </div>
      </section>

      <section className="bg-zinc-50 py-16 dark:bg-zinc-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              Explore
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Popular categories
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.slug}
                slug={category.slug}
                count={category.count}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <NewsletterForm variant="hero" />
      </section>
    </div>
  );
}

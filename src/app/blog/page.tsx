import { BlogListing } from "@/components/blog/BlogListing";
import { createPageMetadata } from "@/lib/seo";
import { getAllArticles, toArticleListItem } from "@/lib/content";

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: "Articles",
  description: "Browse expert cat care articles on health, nutrition, behavior, and everyday cat life.",
  path: "/blog/",
});

export default async function BlogPage() {
  const articles = (await getAllArticles()).map(toArticleListItem);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
          Journal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          All Articles
        </h1>
        <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">
          Search, filter by category, and explore in-depth guides written for modern pet parents.
        </p>
      </div>
      <div className="mt-10">
        <BlogListing articles={articles} />
      </div>
    </div>
  );
}

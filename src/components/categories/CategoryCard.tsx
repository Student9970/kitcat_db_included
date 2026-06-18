import Link from "next/link";
import { siteConfig } from "@/config/site";

interface CategoryCardProps {
  slug: string;
  count: number;
}

export function CategoryCard({ slug, count }: CategoryCardProps) {
  const category = siteConfig.categories.find((item) => item.slug === slug);

  return (
    <Link
      href={`/category/${slug}/`}
      className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-amber-500/40"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        Category
      </p>
      <h3 className="mt-3 text-xl font-semibold capitalize text-zinc-950 dark:text-white">
        {category?.name || slug}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
        {category?.description || `Explore ${count} articles in ${slug}.`}
      </p>
      <p className="mt-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {count} article{count === 1 ? "" : "s"} →
      </p>
    </Link>
  );
}

import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { Breadcrumb } from "@/components/navigation/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getArticlesByCategory } from "@/lib/content";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  return siteConfig.categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = siteConfig.categories.find((item) => item.slug === slug);

  if (!category) return {};

  return createPageMetadata({
    title: `${category.name} Articles`,
    description: category.description,
    path: `/category/${slug}/`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = siteConfig.categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const articles = await getArticlesByCategory(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/blog/" },
          { name: category.name, path: `/category/${slug}/` },
        ])}
      />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog/" },
          { label: category.name },
        ]}
      />
      <div className="mt-6 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
          Category
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          {category.name}
        </h1>
        <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">
          {category.description}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleNavigation } from "@/components/articles/ArticleNavigation";
import { RelatedPosts } from "@/components/articles/RelatedPosts";
import { SidebarAd } from "@/components/ads/AdPlacement";
import { AuthorSection } from "@/components/author/AuthorSection";
import { CommentPlaceholder } from "@/components/comments/CommentPlaceholder";
import { Breadcrumb } from "@/components/navigation/Breadcrumb";
import { TOC } from "@/components/navigation/TOC";
import { FAQSection } from "@/components/seo/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SocialShare } from "@/components/social/SocialShare";
import {
  getAdjacentArticles,
  getAllSlugs,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import {
  articleSchema,
  breadcrumbSchema,
  createArticleMetadata,
  faqSchema,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const revalidate = 60;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return createArticleMetadata(article);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { content, headings } = await renderMDX(article.content);
  const related = await getRelatedArticles(
    article.slug,
    article.category,
    article.tags,
  );
  const { previous, next } = await getAdjacentArticles(article.slug);
  const faqItems = article.faq || [];

  const structuredData = [
    articleSchema(article),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      {
        name: article.category,
        path: `/category/${article.category}/`,
      },
      { name: article.title, path: `/blog/${article.slug}/` },
    ]),
    faqSchema(faqItems),
  ].filter(Boolean) as Array<Record<string, unknown>>;

  return (
    <article>
      <JsonLd data={structuredData} />

      <div className="relative aspect-[21/9] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={article.featuredImage}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
          <Breadcrumb
            className="text-zinc-200"
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog/" },
              { label: article.category, href: `/category/${article.category}/` },
              { label: article.title },
            ]}
          />
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {article.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-zinc-200">
            <span>{formatDate(article.publishDate)}</span>
            <span>{article.readingTime} min read</span>
            <span>{article.author.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] sm:px-6 lg:px-8">
        <div>
          <div className="prose dark:prose-invert">{content}</div>
          {faqItems.length ? <FAQSection items={faqItems} /> : null}
          <AuthorSection author={article.author} />
          <CommentPlaceholder />
          <ArticleNavigation previous={previous} next={next} />
          <RelatedPosts articles={related} />
        </div>

        <aside className="space-y-6">
          <TOC headings={headings} className="lg:sticky lg:top-28" />
          <SocialShare title={article.title} slug={article.slug} />
          <SidebarAd />
        </aside>
      </div>
    </article>
  );
}

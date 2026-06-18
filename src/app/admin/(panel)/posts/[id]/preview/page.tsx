import Image from "next/image";
import { notFound } from "next/navigation";
import { AuthorSection } from "@/components/author/AuthorSection";
import { Breadcrumb } from "@/components/navigation/Breadcrumb";
import { FAQSection } from "@/components/seo/FAQSection";
import { getArticleByIdAdmin } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

interface PreviewPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PreviewPostPage({ params }: PreviewPostPageProps) {
  const { id } = await params;
  const article = await getArticleByIdAdmin(id);

  if (!article) {
    notFound();
  }

  const { content } = await renderMDX(article.content);
  const faqItems = article.faq || [];

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        Preview mode — {article.status === "draft" ? "Draft" : "Published"} article
      </div>

      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative aspect-[21/9] bg-zinc-100 dark:bg-zinc-800">
          {article.featuredImage ? (
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="p-8">
          <Breadcrumb
            items={[
              { label: "Admin", href: "/admin/posts/" },
              { label: "Preview" },
              { label: article.title },
            ]}
          />
          <h1 className="mt-4 font-serif text-4xl font-semibold text-zinc-950 dark:text-white">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-500">
            <span>{formatDate(article.publishDate)}</span>
            <span>{article.readingTime} min read</span>
            <span>{article.author.name}</span>
          </div>
          <div className="prose mt-8 dark:prose-invert">{content}</div>
          {faqItems.length ? <FAQSection items={faqItems} /> : null}
          <AuthorSection author={article.author} />
        </div>
      </div>
    </div>
  );
}

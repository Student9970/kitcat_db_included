import readingTime from "reading-time";
import {
  createPost,
  deletePost,
  getPostById,
  getPostBySlug,
  listPosts,
  slugExists,
  updatePost,
} from "@/lib/db/posts";
import { articleInputFromForm, postRowToArticle } from "@/lib/db/mappers";
import type { PostInput } from "@/lib/db/types";
import type { ArticleListItem } from "@/types/article-list";
import type { Article, FAQItem, SearchDocument } from "@/types/content";

async function rowsToArticles(includeDrafts = false): Promise<Article[]> {
  const rows = await listPosts(
    includeDrafts ? { includeDrafts: true } : { status: "published" },
  );
  return rows.map(postRowToArticle);
}

export async function getAllArticles(): Promise<Article[]> {
  return rowsToArticles(false);
}

export async function getAllArticlesAdmin(): Promise<Article[]> {
  return rowsToArticles(true);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const row = await getPostBySlug(slug);
  return row ? postRowToArticle(row) : undefined;
}

export async function getArticleBySlugAdmin(
  slug: string,
): Promise<Article | undefined> {
  const row = await getPostBySlug(slug, { includeDrafts: true });
  return row ? postRowToArticle(row) : undefined;
}

export async function getArticleByIdAdmin(
  id: string,
): Promise<Article | undefined> {
  const row = await getPostById(id, { includeDrafts: true });
  return row ? postRowToArticle(row) : undefined;
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter((article) => article.category === category);
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
  const articles = await getAllArticles();
  const featured = articles.filter((article) => article.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return articles.slice(0, limit);
}

export async function getLatestArticles(limit = 6): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.slice(0, limit);
}

export async function getPopularCategories(limit = 4) {
  const articles = await getAllArticles();
  const counts = new Map<string, number>();

  for (const article of articles) {
    counts.set(article.category, (counts.get(article.category) || 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([slug, count]) => ({ slug, count }));
}

export async function getRelatedArticles(
  currentSlug: string,
  category: string,
  tags: string[],
  limit = 3,
): Promise<Article[]> {
  const articles = await getAllArticles();

  return articles
    .filter((article) => article.slug !== currentSlug)
    .map((article) => {
      let score = 0;
      if (article.category === category) score += 3;
      score += article.tags.filter((tag) => tags.includes(tag)).length;
      return { article, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ article }) => article);
}

export async function getAdjacentArticles(slug: string) {
  const articles = await getAllArticles();
  const index = articles.findIndex((article) => article.slug === slug);

  return {
    previous: index < articles.length - 1 ? articles[index + 1] : undefined,
    next: index > 0 ? articles[index - 1] : undefined,
  };
}

export function paginateArticles(
  articles: Article[],
  page: number,
  perPage: number,
) {
  const totalPages = Math.max(1, Math.ceil(articles.length / perPage));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * perPage;

  return {
    articles: articles.slice(start, start + perPage),
    currentPage,
    totalPages,
    totalArticles: articles.length,
  };
}

export async function getAllSlugs(): Promise<string[]> {
  const articles = await getAllArticles();
  return articles.map((article) => article.slug);
}

export async function getSearchDocuments(): Promise<SearchDocument[]> {
  const articles = await getAllArticles();
  return articles.map(
    ({ slug, title, description, category, tags, publishDate, featuredImage }) => ({
      slug,
      title,
      description,
      category,
      tags,
      publishDate,
      featuredImage,
    }),
  );
}

export function toArticleListItem(article: Article): ArticleListItem {
  const { content: _content, filePath: _filePath, ...item } = article;
  void _content;
  void _filePath;
  return item;
}

export async function getAllTags(): Promise<string[]> {
  const articles = await getAllArticles();
  const tags = new Set<string>();
  for (const article of articles) {
    article.tags.forEach((tag) => tags.add(tag));
  }
  return [...tags].sort();
}

export interface SaveArticleInput {
  id?: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
  status: "draft" | "published";
  publishDate: string;
  updatedDate?: string;
  featuredImage: string;
  authorName: string;
  authorAvatar?: string;
  authorBio?: string;
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
  faq?: FAQItem[];
}

function buildPostInput(data: SaveArticleInput): PostInput {
  const stats = readingTime(data.content);
  return articleInputFromForm({
    ...data,
    readingTime: Math.max(1, Math.ceil(stats.minutes)),
    wordCount: stats.words,
  });
}

export async function saveArticle(
  data: SaveArticleInput,
  id: string,
): Promise<Article> {
  const input = buildPostInput(data);

  if (await slugExists(data.slug, data.id)) {
    throw new Error("Slug already exists");
  }

  if (data.id) {
    const updated = await updatePost(data.id, input);
    if (!updated) throw new Error("Post not found");
    return postRowToArticle(updated);
  }

  const created = await createPost(id, input);
  return postRowToArticle(created);
}

export async function removeArticle(id: string): Promise<boolean> {
  return deletePost(id);
}

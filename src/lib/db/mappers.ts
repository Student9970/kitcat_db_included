import type { FAQItem } from "@/types/content";
import type { PostInput, PostRow } from "./types";
import { parseTags } from "./posts";

export function postRowToArticle(row: PostRow) {
  let faq: FAQItem[] | undefined;
  if (row.faq) {
    try {
      faq = JSON.parse(row.faq) as FAQItem[];
    } catch {
      faq = undefined;
    }
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    slug: row.slug,
    category: row.category,
    tags: parseTags(row.tags),
    publishDate: row.publish_date,
    updatedDate: row.updated_date ?? undefined,
    featuredImage: row.featured_image,
    author: {
      name: row.author_name,
      avatar: row.author_avatar ?? undefined,
      bio: row.author_bio ?? undefined,
    },
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined,
    featured: row.featured === 1,
    faq,
    status: row.status,
    content: row.content,
    filePath: `db://${row.id}`,
    readingTime: row.reading_time,
    wordCount: row.word_count,
  };
}

export function articleInputFromForm(data: {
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
  readingTime: number;
  wordCount: number;
}): PostInput {
  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    category: data.category,
    tags: data.tags,
    content: data.content,
    status: data.status,
    publishDate: data.publishDate,
    updatedDate: data.updatedDate,
    featuredImage: data.featuredImage,
    authorName: data.authorName,
    authorAvatar: data.authorAvatar,
    authorBio: data.authorBio,
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    featured: data.featured,
    faq: data.faq,
    readingTime: data.readingTime,
    wordCount: data.wordCount,
  };
}

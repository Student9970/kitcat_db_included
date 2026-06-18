import type { FAQItem } from "@/types/content";

export type PostStatus = "draft" | "published";

export interface PostRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string;
  content: string;
  status: PostStatus;
  publish_date: string;
  updated_date: string | null;
  featured_image: string;
  author_name: string;
  author_avatar: string | null;
  author_bio: string | null;
  seo_title: string | null;
  seo_description: string | null;
  featured: number;
  faq: string | null;
  reading_time: number;
  word_count: number;
  created_at: string;
  updated_at: string;
}

export interface AdminUserRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface PostInput {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
  status: PostStatus;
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
}

export interface LocalDatabase {
  posts: PostRow[];
  admin_users: AdminUserRow[];
}

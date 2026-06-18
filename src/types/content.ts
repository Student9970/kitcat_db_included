export interface Author {
  name: string;
  avatar?: string;
  bio?: string;
  url?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ArticleFrontmatter {
  title: string;
  description: string;
  slug: string;
  category: string;
  tags: string[];
  publishDate: string;
  updatedDate?: string;
  featuredImage: string;
  author: Author;
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
  faq?: FAQItem[];
  status?: "draft" | "published";
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: number;
}

export interface Article extends ArticleFrontmatter {
  id?: string;
  content: string;
  filePath: string;
  readingTime: number;
  wordCount: number;
}

export interface SearchDocument {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishDate: string;
  featuredImage: string;
}

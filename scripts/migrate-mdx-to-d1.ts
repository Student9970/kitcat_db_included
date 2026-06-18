import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { nanoid } from "nanoid";
import readingTime from "reading-time";
import type { ArticleFrontmatter } from "../src/types/content";
import { createPost, listPosts } from "../src/lib/db/posts";
import { articleInputFromForm } from "../src/lib/db/mappers";

const CONTENT_DIR = path.join(process.cwd(), "content");

function getMdxFilePaths(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files: string[] = [];
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else if (entry.name.endsWith(".mdx")) files.push(fullPath);
    }
  }
  walk(CONTENT_DIR);
  return files;
}

async function main() {
  const existing = await listPosts({ includeDrafts: true });
  if (existing.length > 0) {
    console.log(`Database already has ${existing.length} posts. Skipping migration.`);
    return;
  }

  const files = getMdxFilePaths();
  let imported = 0;

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const frontmatter = data as ArticleFrontmatter;
    const stats = readingTime(content);

    const input = articleInputFromForm({
      slug: frontmatter.slug,
      title: frontmatter.title,
      description: frontmatter.description,
      category: frontmatter.category,
      tags: frontmatter.tags,
      content,
      status: "published",
      publishDate: frontmatter.publishDate,
      updatedDate: frontmatter.updatedDate,
      featuredImage: frontmatter.featuredImage,
      authorName: frontmatter.author.name,
      authorAvatar: frontmatter.author.avatar,
      authorBio: frontmatter.author.bio,
      seoTitle: frontmatter.seoTitle,
      seoDescription: frontmatter.seoDescription,
      featured: frontmatter.featured,
      faq: frontmatter.faq,
      readingTime: Math.max(1, Math.ceil(stats.minutes)),
      wordCount: stats.words,
    });

    await createPost(nanoid(), input);
    imported += 1;
    console.log(`Imported: ${frontmatter.slug}`);
  }

  console.log(`Migration complete. Imported ${imported} articles.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { readLocalDatabase, writeLocalDatabase } from "./local";
import type { AdminUserRow, PostInput, PostRow, PostStatus } from "./types";

export async function getD1(): Promise<D1Database | null> {
  if (process.env.USE_LOCAL_DB === "true") {
    return null;
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as CloudflareEnv).DB;
    if (!db) return null;

    await db.prepare("SELECT 1 FROM posts LIMIT 1").first();
    return db;
  } catch {
    return null;
  }
}

export async function getR2(): Promise<R2Bucket | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as CloudflareEnv).MEDIA ?? null;
  } catch {
    return null;
  }
}

function parseTags(tags: string): string[] {
  try {
    return JSON.parse(tags) as string[];
  } catch {
    return [];
  }
}

function rowToTags(tags: string[] | string): string {
  return typeof tags === "string" ? tags : JSON.stringify(tags);
}

// --- Posts (D1) ---

async function listPostsD1(
  db: D1Database,
  options?: { status?: PostStatus; includeDrafts?: boolean },
): Promise<PostRow[]> {
  let query = "SELECT * FROM posts";
  const bindings: string[] = [];

  if (options?.status) {
    query += " WHERE status = ?";
    bindings.push(options.status);
  } else if (!options?.includeDrafts) {
    query += " WHERE status = 'published'";
  }

  query += " ORDER BY publish_date DESC";

  const result = await db
    .prepare(query)
    .bind(...bindings)
    .all<PostRow>();

  return result.results ?? [];
}

async function getPostByIdD1(db: D1Database, id: string): Promise<PostRow | null> {
  return (
    (await db.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first<PostRow>()) ??
    null
  );
}

async function getPostBySlugD1(
  db: D1Database,
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<PostRow | null> {
  let query = "SELECT * FROM posts WHERE slug = ?";
  if (!options?.includeDrafts) {
    query += " AND status = 'published'";
  }

  return (
    (await db.prepare(query).bind(slug).first<PostRow>()) ?? null
  );
}

async function insertPostD1(db: D1Database, id: string, input: PostInput): Promise<PostRow> {
  const now = new Date().toISOString();
  const row: PostRow = {
    id,
    slug: input.slug,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: rowToTags(input.tags),
    content: input.content,
    status: input.status,
    publish_date: input.publishDate,
    updated_date: input.updatedDate ?? input.publishDate,
    featured_image: input.featuredImage,
    author_name: input.authorName,
    author_avatar: input.authorAvatar ?? null,
    author_bio: input.authorBio ?? null,
    seo_title: input.seoTitle ?? null,
    seo_description: input.seoDescription ?? null,
    featured: input.featured ? 1 : 0,
    faq: input.faq?.length ? JSON.stringify(input.faq) : null,
    reading_time: input.readingTime,
    word_count: input.wordCount,
    created_at: now,
    updated_at: now,
  };

  await db
    .prepare(
      `INSERT INTO posts (
        id, slug, title, description, category, tags, content, status,
        publish_date, updated_date, featured_image, author_name, author_avatar,
        author_bio, seo_title, seo_description, featured, faq, reading_time,
        word_count, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      row.id,
      row.slug,
      row.title,
      row.description,
      row.category,
      row.tags,
      row.content,
      row.status,
      row.publish_date,
      row.updated_date,
      row.featured_image,
      row.author_name,
      row.author_avatar,
      row.author_bio,
      row.seo_title,
      row.seo_description,
      row.featured,
      row.faq,
      row.reading_time,
      row.word_count,
      row.created_at,
      row.updated_at,
    )
    .run();

  return row;
}

async function updatePostD1(
  db: D1Database,
  id: string,
  input: PostInput,
): Promise<PostRow | null> {
  const existing = await getPostByIdD1(db, id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const row: PostRow = {
    ...existing,
    slug: input.slug,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: rowToTags(input.tags),
    content: input.content,
    status: input.status,
    publish_date: input.publishDate,
    updated_date: input.updatedDate ?? now,
    featured_image: input.featuredImage,
    author_name: input.authorName,
    author_avatar: input.authorAvatar ?? null,
    author_bio: input.authorBio ?? null,
    seo_title: input.seoTitle ?? null,
    seo_description: input.seoDescription ?? null,
    featured: input.featured ? 1 : 0,
    faq: input.faq?.length ? JSON.stringify(input.faq) : null,
    reading_time: input.readingTime,
    word_count: input.wordCount,
    updated_at: now,
  };

  await db
    .prepare(
      `UPDATE posts SET
        slug = ?, title = ?, description = ?, category = ?, tags = ?, content = ?,
        status = ?, publish_date = ?, updated_date = ?, featured_image = ?,
        author_name = ?, author_avatar = ?, author_bio = ?, seo_title = ?,
        seo_description = ?, featured = ?, faq = ?, reading_time = ?, word_count = ?,
        updated_at = ?
      WHERE id = ?`,
    )
    .bind(
      row.slug,
      row.title,
      row.description,
      row.category,
      row.tags,
      row.content,
      row.status,
      row.publish_date,
      row.updated_date,
      row.featured_image,
      row.author_name,
      row.author_avatar,
      row.author_bio,
      row.seo_title,
      row.seo_description,
      row.featured,
      row.faq,
      row.reading_time,
      row.word_count,
      row.updated_at,
      id,
    )
    .run();

  return row;
}

async function deletePostD1(db: D1Database, id: string): Promise<boolean> {
  const result = await db.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
  return (result.meta.changes ?? 0) > 0;
}

// --- Posts (local JSON fallback) ---

function listPostsLocal(options?: {
  status?: PostStatus;
  includeDrafts?: boolean;
}): PostRow[] {
  const db = readLocalDatabase();
  let posts = [...db.posts];

  if (options?.status) {
    posts = posts.filter((post) => post.status === options.status);
  } else if (!options?.includeDrafts) {
    posts = posts.filter((post) => post.status === "published");
  }

  return posts.sort(
    (a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime(),
  );
}

function getPostByIdLocal(id: string): PostRow | null {
  return readLocalDatabase().posts.find((post) => post.id === id) ?? null;
}

function getPostBySlugLocal(
  slug: string,
  options?: { includeDrafts?: boolean },
): PostRow | null {
  const post = readLocalDatabase().posts.find((p) => p.slug === slug);
  if (!post) return null;
  if (!options?.includeDrafts && post.status !== "published") return null;
  return post;
}

function insertPostLocal(id: string, input: PostInput): PostRow {
  const db = readLocalDatabase();
  const now = new Date().toISOString();
  const row: PostRow = {
    id,
    slug: input.slug,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: rowToTags(input.tags),
    content: input.content,
    status: input.status,
    publish_date: input.publishDate,
    updated_date: input.updatedDate ?? input.publishDate,
    featured_image: input.featuredImage,
    author_name: input.authorName,
    author_avatar: input.authorAvatar ?? null,
    author_bio: input.authorBio ?? null,
    seo_title: input.seoTitle ?? null,
    seo_description: input.seoDescription ?? null,
    featured: input.featured ? 1 : 0,
    faq: input.faq?.length ? JSON.stringify(input.faq) : null,
    reading_time: input.readingTime,
    word_count: input.wordCount,
    created_at: now,
    updated_at: now,
  };

  db.posts.push(row);
  writeLocalDatabase(db);
  return row;
}

function updatePostLocal(id: string, input: PostInput): PostRow | null {
  const db = readLocalDatabase();
  const index = db.posts.findIndex((post) => post.id === id);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const existing = db.posts[index];
  const row: PostRow = {
    ...existing,
    slug: input.slug,
    title: input.title,
    description: input.description,
    category: input.category,
    tags: rowToTags(input.tags),
    content: input.content,
    status: input.status,
    publish_date: input.publishDate,
    updated_date: input.updatedDate ?? now,
    featured_image: input.featuredImage,
    author_name: input.authorName,
    author_avatar: input.authorAvatar ?? null,
    author_bio: input.authorBio ?? null,
    seo_title: input.seoTitle ?? null,
    seo_description: input.seoDescription ?? null,
    featured: input.featured ? 1 : 0,
    faq: input.faq?.length ? JSON.stringify(input.faq) : null,
    reading_time: input.readingTime,
    word_count: input.wordCount,
    updated_at: now,
  };

  db.posts[index] = row;
  writeLocalDatabase(db);
  return row;
}

function deletePostLocal(id: string): boolean {
  const db = readLocalDatabase();
  const nextPosts = db.posts.filter((post) => post.id !== id);
  if (nextPosts.length === db.posts.length) return false;
  writeLocalDatabase({ ...db, posts: nextPosts });
  return true;
}

// --- Admin users ---

export async function getAdminByEmail(email: string): Promise<AdminUserRow | null> {
  const d1 = await getD1();
  if (d1) {
    return (
      (await d1
        .prepare("SELECT * FROM admin_users WHERE email = ?")
        .bind(email.toLowerCase())
        .first<AdminUserRow>()) ?? null
    );
  }

  return (
    readLocalDatabase().admin_users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    ) ?? null
  );
}

export async function createAdminUser(
  id: string,
  email: string,
  passwordHash: string,
): Promise<AdminUserRow> {
  const now = new Date().toISOString();
  const row: AdminUserRow = {
    id,
    email: email.toLowerCase(),
    password_hash: passwordHash,
    created_at: now,
  };

  const d1 = await getD1();
  if (d1) {
    await d1
      .prepare(
        "INSERT INTO admin_users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
      )
      .bind(row.id, row.email, row.password_hash, row.created_at)
      .run();
    return row;
  }

  const db = readLocalDatabase();
  db.admin_users.push(row);
  writeLocalDatabase(db);
  return row;
}

export async function countAdminUsers(): Promise<number> {
  const d1 = await getD1();
  if (d1) {
    const result = await d1.prepare("SELECT COUNT(*) as count FROM admin_users").first<{
      count: number;
    }>();
    return result?.count ?? 0;
  }

  return readLocalDatabase().admin_users.length;
}

// --- Public post API ---

export async function listPosts(options?: {
  status?: PostStatus;
  includeDrafts?: boolean;
}): Promise<PostRow[]> {
  const d1 = await getD1();
  if (d1) return listPostsD1(d1, options);
  return listPostsLocal(options);
}

export async function getPostById(
  id: string,
  options?: { includeDrafts?: boolean },
): Promise<PostRow | null> {
  const d1 = await getD1();
  if (d1) {
    const row = await getPostByIdD1(d1, id);
    if (!row) return null;
    if (!options?.includeDrafts && row.status !== "published") return null;
    return row;
  }

  const row = getPostByIdLocal(id);
  if (!row) return null;
  if (!options?.includeDrafts && row.status !== "published") return null;
  return row;
}

export async function getPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<PostRow | null> {
  const d1 = await getD1();
  if (d1) return getPostBySlugD1(d1, slug, options);
  return getPostBySlugLocal(slug, options);
}

export async function createPost(id: string, input: PostInput): Promise<PostRow> {
  const d1 = await getD1();
  if (d1) return insertPostD1(d1, id, input);
  return insertPostLocal(id, input);
}

export async function updatePost(
  id: string,
  input: PostInput,
): Promise<PostRow | null> {
  const d1 = await getD1();
  if (d1) return updatePostD1(d1, id, input);
  return updatePostLocal(id, input);
}

export async function deletePost(id: string): Promise<boolean> {
  const d1 = await getD1();
  if (d1) return deletePostD1(d1, id);
  return deletePostLocal(id);
}

export async function slugExists(slug: string, excludeId?: string): Promise<boolean> {
  const posts = await listPosts({ includeDrafts: true });
  return posts.some((post) => post.slug === slug && post.id !== excludeId);
}

export { parseTags };

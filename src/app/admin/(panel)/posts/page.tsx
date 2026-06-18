import { PostList } from "@/components/admin/PostList";
import { getAllArticlesAdmin } from "@/lib/content";

export default async function AdminPostsPage() {
  const posts = await getAllArticlesAdmin();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          Posts
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Manage drafts, published articles, and previews.
        </p>
      </div>
      <PostList initialPosts={posts} />
    </div>
  );
}

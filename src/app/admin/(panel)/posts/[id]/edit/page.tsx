import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { getArticleByIdAdmin } from "@/lib/content";

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const post = await getArticleByIdAdmin(id);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        Edit post
      </h1>
      <PostForm post={post} />
    </div>
  );
}

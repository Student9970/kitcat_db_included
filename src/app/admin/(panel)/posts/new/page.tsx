import { PostForm } from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        New post
      </h1>
      <PostForm />
    </div>
  );
}

"use client";

import { useState } from "react";
import type { Article } from "@/types/content";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

interface PostListProps {
  initialPosts: Article[];
}

export function PostList({ initialPosts }: PostListProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = posts.filter((post) => {
    const haystack = `${post.title} ${post.slug} ${post.category}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/api/admin/posts/${id}/`, { method: "DELETE" });
      if (!response.ok) throw new Error("Delete failed");
      setPosts((current) => current.filter((post) => post.id !== id));
    } catch {
      alert("Failed to delete post.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search posts..."
          className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900"
        />
        <Link
          href="/admin/posts/new/"
          className="inline-flex justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white dark:bg-amber-500 dark:text-zinc-950"
        >
          New post
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((post) => (
              <tr key={post.id} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="px-4 py-4">
                  <p className="font-medium text-zinc-950 dark:text-white">{post.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">/{post.slug}</p>
                </td>
                <td className="px-4 py-4 capitalize text-zinc-600 dark:text-zinc-300">
                  {post.category}
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={post.status ?? "draft"} />
                </td>
                <td className="px-4 py-4 text-zinc-600 dark:text-zinc-300">
                  {formatDate(post.publishDate)}
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    {post.id ? (
                      <>
                        <Link
                          href={`/admin/posts/${post.id}/preview/`}
                          className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-700"
                        >
                          Preview
                        </Link>
                        <Link
                          href={`/admin/posts/${post.id}/edit/`}
                          className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-700"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === post.id}
                          onClick={() => post.id && handleDelete(post.id, post.title)}
                          className="rounded-full border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 dark:border-rose-500/30 dark:text-rose-300"
                        >
                          Delete
                        </button>
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length ? (
          <p className="px-4 py-10 text-center text-sm text-zinc-500">No posts found.</p>
        ) : null}
      </div>
    </div>
  );
}

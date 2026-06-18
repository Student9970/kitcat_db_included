"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import "@mdxeditor/editor/style.css";
import type { Article, FAQItem } from "@/types/content";
import { siteConfig } from "@/config/site";
import { ImageUploader } from "@/components/admin/ImageUploader";

const RichTextEditor = dynamic(
  () => import("@/components/admin/RichTextEditor").then((mod) => mod.RichTextEditor),
  { ssr: false, loading: () => <div className="min-h-64 rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900" /> },
);

interface PostFormProps {
  post?: Article;
}

interface FormState {
  title: string;
  description: string;
  slug: string;
  category: string;
  tags: string;
  content: string;
  status: "draft" | "published";
  publishDate: string;
  featuredImage: string;
  authorName: string;
  authorAvatar: string;
  authorBio: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  faq: FAQItem[];
}

function initialState(post?: Article): FormState {
  return {
    title: post?.title ?? "",
    description: post?.description ?? "",
    slug: post?.slug ?? "",
    category: post?.category ?? siteConfig.categories[0]?.slug ?? "cats",
    tags: post?.tags?.join(", ") ?? "",
    content: post?.content ?? "",
    status: post?.status ?? "draft",
    publishDate: post?.publishDate ?? new Date().toISOString().slice(0, 10),
    featuredImage: post?.featuredImage ?? "",
    authorName: post?.author.name ?? siteConfig.author.name,
    authorAvatar: post?.author.avatar ?? siteConfig.author.avatar,
    authorBio: post?.author.bio ?? siteConfig.author.bio,
    seoTitle: post?.seoTitle ?? "",
    seoDescription: post?.seoDescription ?? "",
    featured: post?.featured ?? false,
    faq: post?.faq ?? [],
  };
}

export function PostForm({ post }: PostFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => initialState(post));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function addFaq() {
    updateField("faq", [...form.faq, { question: "", answer: "" }]);
  }

  function updateFaq(index: number, field: keyof FAQItem, value: string) {
    const next = form.faq.map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    updateField("faq", next);
  }

  function removeFaq(index: number) {
    updateField(
      "faq",
      form.faq.filter((_, i) => i !== index),
    );
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      id: post?.id,
      slug: form.slug.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      content: form.content,
      status: form.status,
      publishDate: form.publishDate,
      featuredImage: form.featuredImage,
      authorName: form.authorName,
      authorAvatar: form.authorAvatar || undefined,
      authorBio: form.authorBio || undefined,
      seoTitle: form.seoTitle || undefined,
      seoDescription: form.seoDescription || undefined,
      featured: form.featured,
      faq: form.faq.filter((item) => item.question && item.answer),
    };

    try {
      const url = post?.id ? `/api/admin/posts/${post.id}/` : "/api/admin/posts/";
      const method = post?.id ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string; post?: Article };
      if (!response.ok) {
        throw new Error(data.error || "Failed to save post");
      }

      router.push("/admin/posts/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
          {error}
        </div>
      ) : null}

      <section className="grid gap-6 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Basics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input
              required
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Slug">
            <input
              required
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              className="field-input"
            >
              {siteConfig.categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select
              value={form.status}
              onChange={(e) =>
                updateField("status", e.target.value as "draft" | "published")
              }
              className="field-input"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </Field>
          <Field label="Publish date">
            <input
              type="date"
              required
              value={form.publishDate}
              onChange={(e) => updateField("publishDate", e.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Tags (comma separated)">
            <input
              value={form.tags}
              onChange={(e) => updateField("tags", e.target.value)}
              className="field-input"
            />
          </Field>
        </div>
        <Field label="Description">
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="field-input"
          />
        </Field>
        <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => updateField("featured", e.target.checked)}
          />
          Feature on homepage
        </label>
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Featured image</h2>
        <div className="mt-4">
          <ImageUploader
            value={form.featuredImage}
            onChange={(url) => updateField("featuredImage", url)}
          />
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Content</h2>
        <div className="mt-4">
          <RichTextEditor
            value={form.content}
            onChange={(value) => updateField("content", value)}
          />
        </div>
      </section>

      <section className="grid gap-4 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">Author</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name">
            <input
              required
              value={form.authorName}
              onChange={(e) => updateField("authorName", e.target.value)}
              className="field-input"
            />
          </Field>
          <Field label="Avatar URL">
            <input
              value={form.authorAvatar}
              onChange={(e) => updateField("authorAvatar", e.target.value)}
              className="field-input"
            />
          </Field>
        </div>
        <Field label="Bio">
          <textarea
            rows={3}
            value={form.authorBio}
            onChange={(e) => updateField("authorBio", e.target.value)}
            className="field-input"
          />
        </Field>
      </section>

      <section className="grid gap-4 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">FAQ</h2>
          <button
            type="button"
            onClick={addFaq}
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm dark:border-zinc-700"
          >
            Add FAQ
          </button>
        </div>
        {form.faq.map((item, index) => (
          <div key={index} className="grid gap-3 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
            <input
              placeholder="Question"
              value={item.question}
              onChange={(e) => updateFaq(index, "question", e.target.value)}
              className="field-input"
            />
            <textarea
              placeholder="Answer"
              rows={2}
              value={item.answer}
              onChange={(e) => updateFaq(index, "answer", e.target.value)}
              className="field-input"
            />
            <button
              type="button"
              onClick={() => removeFaq(index)}
              className="justify-self-start text-sm text-rose-600"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      <section className="grid gap-4 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">SEO</h2>
        <Field label="SEO title">
          <input
            value={form.seoTitle}
            onChange={(e) => updateField("seoTitle", e.target.value)}
            className="field-input"
          />
        </Field>
        <Field label="SEO description">
          <textarea
            rows={3}
            value={form.seoDescription}
            onChange={(e) => updateField("seoDescription", e.target.value)}
            className="field-input"
          />
        </Field>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60 dark:bg-amber-500 dark:text-zinc-950"
        >
          {saving ? "Saving..." : post?.id ? "Update post" : "Create post"}
        </button>
        {post?.id ? (
          <a
            href={`/admin/posts/${post.id}/preview/`}
            className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold dark:border-zinc-700"
          >
            Preview
          </a>
        ) : null}
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
        {label}
      </span>
      {children}
    </label>
  );
}

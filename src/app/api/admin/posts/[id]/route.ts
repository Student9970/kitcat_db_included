import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/session";
import {
  getArticleByIdAdmin,
  removeArticle,
  saveArticle,
  type SaveArticleInput,
} from "@/lib/content";
import { revalidatePublishedContent } from "@/lib/revalidate-content";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const post = await getArticleByIdAdmin(id);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = (await request.json()) as SaveArticleInput;
    const post = await saveArticle({ ...body, id }, id);
    await revalidatePublishedContent(post.slug);
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update post";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const post = await getArticleByIdAdmin(id);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    await removeArticle(id);
    await revalidatePublishedContent(post.slug);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

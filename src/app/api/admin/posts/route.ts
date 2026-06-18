import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { requireAdmin } from "@/lib/auth/session";
import {
  getAllArticlesAdmin,
  saveArticle,
  type SaveArticleInput,
} from "@/lib/content";
import { revalidatePublishedContent } from "@/lib/revalidate-content";

export async function GET() {
  try {
    await requireAdmin();
    const posts = await getAllArticlesAdmin();
    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = (await request.json()) as SaveArticleInput;
    const id = nanoid();
    const post = await saveArticle(body, id);
    await revalidatePublishedContent(post.slug);
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create post";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getPostById, updatePost, deletePost, slugExists } from "@/lib/db";
import { isAuthed } from "@/lib/auth";
import { CATEGORIES } from "@/lib/types";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = await getPostById(Number(id));
  if (!post) return NextResponse.json({ error: "未找到" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const { id } = await params;
  const existing = await getPostById(Number(id));
  if (!existing) return NextResponse.json({ error: "未找到" }, { status: 404 });

  const body = (await req.json()) as {
    title?: string;
    content_html?: string;
    category?: string;
    slug?: string;
    summary?: string;
    cover_image?: string;
    published?: boolean;
  };
  const patch: Record<string, unknown> = {};
  if (body.title !== undefined) patch.title = body.title.toString().trim();
  if (body.content_html !== undefined) patch.content_html = body.content_html;
  if (body.category !== undefined) {
    if (!CATEGORIES.some((c) => c.slug === body.category))
      return NextResponse.json({ error: "分类无效" }, { status: 400 });
    patch.category = body.category;
  }
  if (body.summary !== undefined)
    patch.summary = body.summary.toString() || null;
  if (body.cover_image !== undefined)
    patch.cover_image = body.cover_image.toString() || null;
  if (body.published !== undefined) patch.published = body.published ? 1 : 0;
  if (body.slug !== undefined) {
    const slug = body.slug.toString().trim();
    if (await slugExists(slug, Number(id)))
      return NextResponse.json({ error: "slug 已存在" }, { status: 400 });
    patch.slug = slug;
  }

  const post = await updatePost(Number(id), patch);
  return NextResponse.json({ post });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const ok = await deletePost(Number((await params).id));
  if (!ok) return NextResponse.json({ error: "未找到" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

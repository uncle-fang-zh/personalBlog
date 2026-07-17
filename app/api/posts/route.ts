import { NextRequest, NextResponse } from "next/server";
import {
  listPosts,
  createPost,
  slugExists,
} from "@/lib/db";
import { isAuthed } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { CATEGORIES } from "@/lib/types";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const authed = await isAuthed();
  const category = req.nextUrl.searchParams.get("category") || undefined;
  const posts = await listPosts({
    category,
    publishedOnly: !authed,
  });
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const body = (await req.json()) as {
    title?: string;
    content_html?: string;
    category?: string;
    slug?: string;
    summary?: string;
    cover_image?: string;
    published?: boolean;
  };
  const title = (body.title || "").toString().trim();
  const content_html = (body.content_html || "").toString();
  const category = (body.category || "").toString();
  if (!title) return NextResponse.json({ error: "标题不能为空" }, { status: 400 });
  if (!content_html) return NextResponse.json({ error: "内容不能为空" }, { status: 400 });
  if (!CATEGORIES.some((c) => c.slug === category))
    return NextResponse.json({ error: "分类无效" }, { status: 400 });

  let slug = (body.slug || slugify(title)).toString().trim();
  if (await slugExists(slug))
    slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

  const post = await createPost({
    slug,
    title,
    category,
    summary: (body.summary || "").toString() || null,
    cover_image: (body.cover_image || "").toString() || null,
    content_html,
    published: body.published === false ? 0 : 1,
  });
  return NextResponse.json({ post }, { status: 201 });
}

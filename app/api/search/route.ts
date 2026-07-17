import { NextRequest, NextResponse } from "next/server";
import { searchPosts } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (!q) return NextResponse.json({ posts: [] });
  const posts = await searchPosts(q);
  return NextResponse.json({ posts });
}

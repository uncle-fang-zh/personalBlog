import { getBindings } from "./env";
import { Post } from "./types";

interface Row {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string | null;
  cover_image: string | null;
  content_html: string;
  published: number;
  created_at: string;
  updated_at: string;
}

function toPost(r: Row): Post {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    category: r.category,
    summary: r.summary,
    cover_image: r.cover_image,
    content_html: r.content_html,
    published: r.published,
    created_at: r.created_at,
    updated_at: r.updated_at,
  };
}

export interface PostInput {
  slug: string;
  title: string;
  category: string;
  summary?: string | null;
  cover_image?: string | null;
  content_html: string;
  published?: number;
}

export async function listPosts(opts: {
  category?: string;
  publishedOnly?: boolean;
  limit?: number;
} = {}): Promise<Post[]> {
  const { DB } = await getBindings();
  let sql =
    "SELECT * FROM posts WHERE 1=1";
  const args: unknown[] = [];
  if (opts.category) {
    sql += " AND category = ?";
    args.push(opts.category);
  }
  if (opts.publishedOnly) {
    sql += " AND published = 1";
  }
  sql += " ORDER BY created_at DESC";
  if (opts.limit) {
    sql += " LIMIT ?";
    args.push(opts.limit);
  }
  const res = await DB.prepare(sql)
    .bind(...args)
    .all<Row>();
  return (res.results ?? []).map(toPost);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { DB } = await getBindings();
  const row = await DB.prepare("SELECT * FROM posts WHERE slug = ?")
    .bind(slug)
    .first<Row>();
  return row ? toPost(row) : null;
}

export async function getPostById(id: number): Promise<Post | null> {
  const { DB } = await getBindings();
  const row = await DB.prepare("SELECT * FROM posts WHERE id = ?")
    .bind(id)
    .first<Row>();
  return row ? toPost(row) : null;
}

export async function slugExists(slug: string, exceptId?: number): Promise<boolean> {
  const { DB } = await getBindings();
  let sql = "SELECT id FROM posts WHERE slug = ?";
  const args: unknown[] = [slug];
  if (exceptId) {
    sql += " AND id != ?";
    args.push(exceptId);
  }
  const row = await DB.prepare(sql).bind(...args).first();
  return !!row;
}

export async function createPost(input: PostInput): Promise<Post> {
  const { DB } = await getBindings();
  const now = new Date().toISOString();
  const published = input.published ?? 1;
  await DB.prepare(
    `INSERT INTO posts (slug, title, category, summary, cover_image, content_html, published, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      input.slug,
      input.title,
      input.category,
      input.summary ?? null,
      input.cover_image ?? null,
      input.content_html,
      published,
      now,
      now
    )
    .run();
  const id = (
    await DB.prepare("SELECT last_insert_rowid() as id").first<{ id: number }>()
  )?.id;
  const post = await getPostById(id!);
  return post!;
}

export async function updatePost(id: number, input: Partial<PostInput>): Promise<Post | null> {
  const { DB } = await getBindings();
  const existing = await getPostById(id);
  if (!existing) return null;
  const merged = { ...existing, ...input };
  const now = new Date().toISOString();
  await DB.prepare(
    `UPDATE posts SET slug=?, title=?, category=?, summary=?, cover_image=?, content_html=?, published=?, updated_at=? WHERE id=?`
  )
    .bind(
      merged.slug,
      merged.title,
      merged.category,
      merged.summary ?? null,
      merged.cover_image ?? null,
      merged.content_html,
      merged.published ?? existing.published,
      now,
      id
    )
    .run();
  return getPostById(id);
}

export async function deletePost(id: number): Promise<boolean> {
  const { DB } = await getBindings();
  const res = await DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
  return (res.meta?.changes ?? 0) > 0;
}

export async function searchPosts(query: string, limit = 50): Promise<Post[]> {
  const { DB } = await getBindings();
  const q = `%${query}%`;
  const res = await DB.prepare(
    `SELECT * FROM posts
     WHERE published = 1 AND (title LIKE ? OR summary LIKE ? OR content_html LIKE ? OR category LIKE ?)
     ORDER BY created_at DESC
     LIMIT ?`
  )
    .bind(q, q, q, q, limit)
    .all<Row>();
  return (res.results ?? []).map(toPost);
}

import Link from "next/link";
import { Post, categoryName } from "@/lib/types";

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group py-6 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3 text-xs text-muted mb-2">
        <Link
          href={`/category/${post.category}`}
          className="px-2 py-0.5 rounded-full bg-subtle hover:bg-gray-100 transition-colors"
        >
          {categoryName(post.category)}
        </Link>
        <time>{formatDate(post.created_at)}</time>
      </div>
      <h2 className="text-xl font-semibold leading-snug group-hover:text-accent transition-colors">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      {post.summary && (
        <p className="mt-2 text-muted text-sm leading-relaxed line-clamp-2">
          {post.summary}
        </p>
      )}
    </article>
  );
}

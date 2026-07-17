import { listPosts } from "@/lib/db";
import PostCard from "@/components/PostCard";
import { CATEGORIES } from "@/lib/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await listPosts({ publishedOnly: true });
  return (
    <div>
      <section className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight">最近文章</h1>
        <p className="text-muted mt-2 text-sm">
          记录生活、情感、技术、感悟与美景。
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="p-4 rounded-xl border border-gray-100 hover:border-accent hover:shadow-sm transition-all"
          >
            <div className="font-medium">{c.name}</div>
            <div className="text-xs text-muted mt-1">{c.desc}</div>
          </Link>
        ))}
      </div>

      {posts.length === 0 ? (
        <p className="text-muted text-sm py-10 text-center">还没有文章，去后台写一篇吧。</p>
      ) : (
        <div>
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}

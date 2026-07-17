import { searchPosts } from "@/lib/db";
import PostCard from "@/components/PostCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q: rawQ } = await searchParams;
  const q = (rawQ || "").trim();
  const posts = q ? await searchPosts(q) : [];
  return (
    <div>
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          {q ? `搜索：“${q}”` : "搜索"}
        </h1>
        {q && (
          <p className="text-muted mt-2 text-sm">
            找到 {posts.length} 篇相关文章
          </p>
        )}
      </header>
      {!q ? (
        <p className="text-muted text-sm py-10 text-center">
          在右上角输入关键词开始搜索。
        </p>
      ) : posts.length === 0 ? (
        <p className="text-muted text-sm py-10 text-center">没有找到相关文章。</p>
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

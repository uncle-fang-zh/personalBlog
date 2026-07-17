import { listPosts } from "@/lib/db";
import PostCard from "@/components/PostCard";
import { CATEGORIES, categoryName } from "@/lib/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = await listPosts({ category: slug, publishedOnly: true });
  return (
    <div>
      <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">{categoryName(slug)}</h1>
        <p className="text-muted mt-2 text-sm">{cat.desc}</p>
      </header>
      {posts.length === 0 ? (
        <p className="text-muted text-sm py-10 text-center">该分类下还没有文章。</p>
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

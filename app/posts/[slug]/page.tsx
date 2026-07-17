import { getPostBySlug } from "@/lib/db";
import { categoryName } from "@/lib/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/components/PostCard";
import GiscusComments from "@/components/GiscusComments";

export const dynamic = "force-dynamic";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || post.published !== 1) notFound();

  return (
    <article className="max-w-prose mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-3 text-xs text-muted mb-3">
          <Link
            href={`/category/${post.category}`}
            className="px-2 py-0.5 rounded-full bg-subtle"
          >
            {categoryName(post.category)}
          </Link>
          <time>{formatDate(post.created_at)}</time>
        </div>
        <h1 className="text-3xl font-bold leading-tight tracking-tight">
          {post.title}
        </h1>
        {post.summary && (
          <p className="text-muted mt-3 text-sm">{post.summary}</p>
        )}
      </header>

      {post.cover_image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full rounded-xl mb-8"
        />
      )}

      <div
        className="prose-content"
        dangerouslySetInnerHTML={{ __html: post.content_html }}
      />

      <footer className="mt-12 pt-6 border-t border-gray-100">
        <GiscusComments />
      </footer>
    </article>
  );
}

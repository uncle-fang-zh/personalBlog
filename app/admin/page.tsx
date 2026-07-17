"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Post, categoryName } from "@/lib/types";

export default function AdminPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const router = useRouter();

  async function load() {
    const res = await fetch("/api/posts");
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = (await res.json()) as { posts?: Post[] };
    setPosts(data.posts || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id: number) {
    if (!confirm("确定删除这篇文章？")) return;
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) load();
    else setError("删除失败");
  }

  async function togglePublish(p: Post) {
    const res = await fetch(`/api/posts/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: p.published === 1 ? 0 : 1 }),
    });
    if (res.ok) load();
    else setError("操作失败");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">文章管理</h1>
        <Link
          href="/admin/new"
          className="px-3 py-1.5 bg-accent text-white rounded-lg text-sm"
        >
          写新文章
        </Link>
      </div>
      {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
      <div className="divide-y divide-gray-100 border-t border-gray-100">
        {posts.map((p) => (
          <div key={p.id} className="py-3 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="font-medium truncate">{p.title}</div>
              <div className="text-xs text-muted mt-1">
                {categoryName(p.category)} ·{" "}
                {p.published === 1 ? "已发布" : "草稿"} · #{p.id}
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm shrink-0">
              <button onClick={() => togglePublish(p)} className="text-muted hover:text-accent">
                {p.published === 1 ? "转草稿" : "发布"}
              </button>
              <Link href={`/admin/edit/${p.id}`} className="text-muted hover:text-accent">
                编辑
              </Link>
              <button onClick={() => remove(p.id)} className="text-red-500 hover:underline">
                删除
              </button>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <p className="text-muted text-sm py-10 text-center">加载中或暂无文章。</p>
        )}
      </div>
    </div>
  );
}

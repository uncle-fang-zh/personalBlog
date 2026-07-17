"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "./TiptapEditor";
import { CATEGORIES, Post } from "@/lib/types";

export default function PostForm({ post }: { post?: Post }) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [category, setCategory] = useState(post?.category ?? CATEGORIES[0].slug);
  const [summary, setSummary] = useState(post?.summary ?? "");
  const [cover, setCover] = useState(post?.cover_image ?? "");
  const [contentHtml, setContentHtml] = useState(post?.content_html ?? "");
  const [published, setPublished] = useState(post ? post.published === 1 : true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit() {
    setError("");
    if (!title.trim()) {
      setError("标题不能为空");
      return;
    }
    setSaving(true);
    const payload = {
      title,
      slug,
      category,
      summary,
      cover_image: cover,
      content_html: contentHtml,
      published,
    };
    try {
      const res = post
        ? await fetch(`/api/posts/${post.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (!res.ok) {
        const d = (await res.json().catch(() => ({}))) as { error?: string };
        setError(d.error || "保存失败");
        return;
      }
      const { post: saved } = (await res.json()) as { post: Post };
      router.push(`/posts/${saved.slug}`);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  const label = "block text-sm text-muted mb-1";
  const input =
    "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-accent focus:outline-none";

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{post ? "编辑文章" : "写新文章"}</h1>
      {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={label}>标题</label>
          <input className={input} value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className={label}>分类</label>
          <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>Slug（留空自动生成）</label>
          <input className={input} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="my-post" />
        </div>
        <div>
          <label className={label}>封面图 URL（可选）</label>
          <input className={input} value={cover} onChange={(e) => setCover(e.target.value)} placeholder="https://…" />
        </div>
      </div>

      <div className="mb-4">
        <label className={label}>摘要（可选）</label>
        <textarea className={input + " resize-y"} rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} />
      </div>

      <div className="mb-4">
        <label className={label}>正文</label>
        <TiptapEditor initialHTML={contentHtml} onChange={setContentHtml} />
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          立即发布
        </label>
        <button
          onClick={submit}
          disabled={saving}
          className="px-4 py-2 bg-accent text-white rounded-lg text-sm disabled:opacity-50"
        >
          {saving ? "保存中…" : "保存"}
        </button>
        <button onClick={() => router.back()} className="text-sm text-muted hover:underline">
          取消
        </button>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";

export default function GiscusComments() {
  const ref = useRef<HTMLDivElement>(null);

  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO;
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY;
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

  const load = useCallback(() => {
    if (!repo || !repoId || !categoryId) return;
    if (ref.current?.hasChildNodes()) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", repo);
    script.setAttribute("data-repo-id", repoId);
    script.setAttribute("data-category", category || "General");
    script.setAttribute("data-category-id", categoryId);
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-theme", "light");
    script.setAttribute("data-lang", "zh-CN");
    script.setAttribute("data-loading", "lazy");
    ref.current?.appendChild(script);
  }, [repo, repoId, category, categoryId]);

  useEffect(() => {
    load();
  }, [load]);

  if (!repo || !repoId || !categoryId) {
    return (
      <p className="text-xs text-muted">
        评论功能未配置（请在 .dev.vars 设置 NEXT_PUBLIC_GISCUS_*）。
      </p>
    );
  }

  return <div ref={ref} className="giscus mt-6" />;
}

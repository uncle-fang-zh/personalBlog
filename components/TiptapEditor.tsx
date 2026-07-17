"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect, useRef, useState } from "react";

export default function TiptapEditor({
  initialHTML = "",
  onChange,
}: {
  initialHTML?: string;
  onChange?: (html: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "开始写下你的故事…" }),
    ],
    content: initialHTML,
    editorProps: {
      attributes: { class: "tiptap px-4 py-3" },
    },
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  useEffect(() => {
    return () => editor?.destroy();
  }, [editor]);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("上传失败");
      const { url } = (await res.json()) as { url: string };
      editor.chain().focus().setImage({ src: url }).run();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  if (!editor) return null;

  const btn =
    "px-2 py-1 text-sm rounded hover:bg-subtle transition-colors disabled:opacity-40";

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 border-b border-gray-100 px-2 py-1.5 bg-subtle">
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleBold().run()} disabled={!editor.can().toggleBold()}>B</button>
        <button type="button" className={btn + " italic"} onClick={() => editor.chain().focus().toggleItalic().run()} disabled={!editor.can().toggleItalic()}>I</button>
        <button type="button" className={btn + " underline"} onClick={() => editor.chain().focus().toggleStrike().run()}>S</button>
        <span className="w-px h-5 bg-gray-200 mx-1" />
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</button>
        <span className="w-px h-5 bg-gray-200 mx-1" />
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleBulletList().run()}>• 列表</button>
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleOrderedList().run()}>1. 列表</button>
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleBlockquote().run()}>引用</button>
        <button type="button" className={btn} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>代码</button>
        <span className="w-px h-5 bg-gray-200 mx-1" />
        <button type="button" className={btn} onClick={() => editor.chain().focus().setHorizontalRule().run()}>分割线</button>
        <button type="button" className={btn} onClick={() => fileRef.current?.click()} disabled={uploading}>
          {uploading ? "上传中…" : "图片"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

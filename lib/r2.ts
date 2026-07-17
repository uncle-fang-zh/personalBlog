import { getBindings } from "./env";

const ALLOWED = /\.(jpg|jpeg|png|gif|webp|svg|avif|mp4|webm)$/i;

export async function uploadImage(file: File): Promise<string> {
  const { R2, R2_PUBLIC_URL } = await getBindings();
  const ext = (file.name.split(".").pop() || "bin").toLowerCase();
  if (!ALLOWED.test("." + ext)) {
    throw new Error("不支持的文件类型");
  }
  const key = `images/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const buf = new Uint8Array(await file.arrayBuffer());
  await R2.put(key, buf, {
    httpMetadata: { contentType: file.type || "application/octet-stream" },
  });
  const base = (R2_PUBLIC_URL || "").replace(/\/$/, "");
  if (!base) {
    throw new Error("缺少 R2_PUBLIC_URL 配置");
  }
  return `${base}/${key}`;
}

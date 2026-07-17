export function slugify(input: string): string {
  const base = input
    .trim()
    .toLowerCase()
    .replace(/[\s]+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  if (base) return base;
  return "post-" + Date.now().toString(36);
}

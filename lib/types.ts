export interface Post {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string | null;
  cover_image: string | null;
  content_html: string;
  published: number;
  created_at: string;
  updated_at: string;
}

export const CATEGORIES = [
  { slug: "life", name: "生活", desc: "柴米油盐，日常碎碎念" },
  { slug: "emotion", name: "情感", desc: "心绪流动，柔软时刻" },
  { slug: "tech", name: "技术", desc: "折腾与记录" },
  { slug: "thought", name: "感悟", desc: "关于生活与自我的思考" },
  { slug: "scenery", name: "美景", desc: "镜头与脚步里的风景" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

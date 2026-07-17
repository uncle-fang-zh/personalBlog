import { getPostById } from "@/lib/db";
import { notFound } from "next/navigation";
import PostForm from "@/components/PostForm";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(Number(id));
  if (!post) notFound();
  return <PostForm post={post} />;
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-muted mt-2">页面走丢了。</p>
      <Link href="/" className="text-accent underline mt-4 inline-block">
        返回首页
      </Link>
    </div>
  );
}

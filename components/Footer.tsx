export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-12">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 text-sm text-muted flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} 我的博客 · 用心记录</span>
        <span>Powered by Next.js · Cloudflare D1 / R2</span>
      </div>
    </footer>
  );
}

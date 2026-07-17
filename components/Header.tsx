import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            我的博客
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm text-muted">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="hover:text-accent transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <SearchBar />
            <Link
              href="/admin"
              className="text-sm text-muted hover:text-accent transition-colors"
            >
              管理
            </Link>
          </div>
        </div>
        <nav className="md:hidden flex items-center gap-4 overflow-x-auto py-2 text-sm text-muted">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="whitespace-nowrap hover:text-accent"
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

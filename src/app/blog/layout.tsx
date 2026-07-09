import Link from "next/link";

const blogLinks = [
  { href: "/blog", label: "📋 All Posts" },
  { href: "/blog/frontend", label: "🎨 Frontend" },
  { href: "/blog/backend", label: "⚙️ Backend" },
  { href: "/blog/mobile", label: "📱 Mobile" },
];

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Blog Header */}
      <header className="mb-8 pb-6 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-[var(--primary)]">📝 The Learning Blog</h1>
        <p className="text-gray-500 mt-1">Notes, tutorials, and insights from my dev journey.</p>

        {/* Blog Nav */}
        <nav className="mt-4 flex flex-wrap gap-3">
          {blogLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] transition-all"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Content + Sidebar */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main content */}
        <div className="flex-1">{children}</div>

        {/* Sidebar */}
        <aside className="lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 sticky top-24">
            <h3 className="font-semibold text-gray-800 mb-4">Blog Categories</h3>
            <ul className="space-y-2">
              {blogLinks.slice(1).map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block text-sm text-gray-600 hover:text-[var(--primary)] transition-colors py-1"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <hr className="my-4 border-gray-100" />

            <h3 className="font-semibold text-gray-800 mb-3">About This Blog</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              I write about what I learn as a self-taught developer. Topics include React, Node.js, and mobile development.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

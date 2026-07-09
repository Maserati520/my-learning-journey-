import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frontend Blog | My Learning Journey",
  description: "Articles and notes on frontend development — React, Next.js, Tailwind CSS, and TypeScript.",
};

const articles = [
  {
    title: "Getting Started with Next.js App Router",
    date: "Jan 15, 2025",
    desc: "A deep dive into the new App Router, layouts, and server components in Next.js 13+.",
    readTime: "5 min read",
  },
  {
    title: "Mastering Tailwind CSS",
    date: "Feb 3, 2025",
    desc: "How I went from skeptic to advocate for utility-first CSS with Tailwind.",
    readTime: "4 min read",
  },
  {
    title: "TypeScript for React Developers",
    date: "Mar 10, 2025",
    desc: "Practical TypeScript patterns I use every day in my React projects.",
    readTime: "6 min read",
  },
];

export default function FrontendBlogPage() {
  return (
    <div>
      <div className="mb-6">
        <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-widest">Category</span>
        <h2 className="text-2xl font-bold text-gray-800 mt-1">🎨 Frontend Development</h2>
        <p className="text-gray-500 text-sm mt-1">React, Next.js, Tailwind CSS, TypeScript and more.</p>
      </div>
      <div className="space-y-5">
        {articles.map(({ title, date, desc, readTime }) => (
          <article key={title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
              <span>{date}</span>
              <span>·</span>
              <span>{readTime}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-500 text-sm">{desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

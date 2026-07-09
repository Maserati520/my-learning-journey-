import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Backend Blog | My Learning Journey",
  description: "Articles and notes on backend development — Node.js, Express, REST APIs, and databases.",
};

const articles = [
  {
    title: "Building REST APIs with Node.js & Express",
    date: "Jan 20, 2025",
    desc: "Step-by-step guide to creating a production-ready REST API from scratch.",
    readTime: "7 min read",
  },
  {
    title: "Understanding Databases: SQL vs NoSQL",
    date: "Feb 14, 2025",
    desc: "When to use PostgreSQL vs MongoDB — a practical comparison for beginners.",
    readTime: "5 min read",
  },
  {
    title: "Authentication with JWT",
    date: "Mar 5, 2025",
    desc: "Implementing secure user authentication using JSON Web Tokens in Express.",
    readTime: "6 min read",
  },
];

export default function BackendBlogPage() {
  return (
    <div>
      <div className="mb-6">
        <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-widest">Category</span>
        <h2 className="text-2xl font-bold text-gray-800 mt-1">⚙️ Backend Development</h2>
        <p className="text-gray-500 text-sm mt-1">Node.js, Express, REST APIs, and databases.</p>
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

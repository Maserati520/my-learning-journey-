import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Blog | My Learning Journey",
  description: "Articles and notes on mobile development — React Native, Expo, and cross-platform apps.",
};

const articles = [
  {
    title: "React Native vs Flutter: My Take",
    date: "Jan 28, 2025",
    desc: "After trying both, here's why I chose React Native for my mobile projects.",
    readTime: "4 min read",
  },
  {
    title: "Getting Started with Expo",
    date: "Feb 20, 2025",
    desc: "How Expo simplifies React Native development and speeds up your workflow.",
    readTime: "5 min read",
  },
  {
    title: "Navigation in React Native with Expo Router",
    date: "Mar 18, 2025",
    desc: "File-based routing comes to mobile — a guide to Expo Router.",
    readTime: "6 min read",
  },
];

export default function MobileBlogPage() {
  return (
    <div>
      <div className="mb-6">
        <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-widest">Category</span>
        <h2 className="text-2xl font-bold text-gray-800 mt-1">📱 Mobile Development</h2>
        <p className="text-gray-500 text-sm mt-1">React Native, Expo, and cross-platform development.</p>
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

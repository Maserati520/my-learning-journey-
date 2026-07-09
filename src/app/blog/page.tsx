import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Blog | My Learning Journey",
  description: "Browse all blog posts covering frontend, backend, and mobile development topics.",
};

const posts = [
  {
    href: "/blog/frontend",
    title: "Frontend Development",
    icon: "🎨",
    desc: "Exploring React, Next.js, Tailwind CSS, and modern UI patterns.",
    tag: "Frontend",
  },
  {
    href: "/blog/backend",
    title: "Backend Development",
    icon: "⚙️",
    desc: "Building APIs with Node.js, Express, and working with databases.",
    tag: "Backend",
  },
  {
    href: "/blog/mobile",
    title: "Mobile Development",
    icon: "📱",
    desc: "Creating cross-platform mobile apps with React Native and Expo.",
    tag: "Mobile",
  },
];

export default function BlogPage() {
  return (
    <div>
      <p className="text-gray-500 mb-8">
        Welcome to my blog! Here I document everything I learn. Pick a category to get started.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(({ href, title, icon, desc, tag }) => (
          <article key={href} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow flex flex-col">
            <div className="text-3xl mb-3">{icon}</div>
            <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wide mb-2">{tag}</span>
            <h2 className="text-lg font-semibold mb-2 text-gray-800">{title}</h2>
            <p className="text-gray-500 text-sm flex-1 mb-4">{desc}</p>
            <Button href={href} variant="outline">Read More →</Button>
          </article>
        ))}
      </div>
    </div>
  );
}

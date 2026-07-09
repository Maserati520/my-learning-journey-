import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Home | My Learning Journey",
  description: "Welcome to my personal learning journey website — exploring frontend, backend, and mobile development.",
};

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center py-20">
        <h1 className="text-4xl md:text-6xl font-bold text-[var(--foreground)] mb-4">
          Hi, I&apos;m <span className="text-[var(--primary)]">Isheja</span> 👋
        </h1>
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-8">
          A passionate developer documenting my learning journey through frontend, backend, and mobile development.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/about">About Me</Button>
          <Button href="/blog" variant="outline">Read My Blog</Button>
        </div>
      </section>

      {/* Skills */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-center mb-8">What I&apos;m Learning</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: "Frontend", icon: "🎨", desc: "React, Next.js, Tailwind CSS, TypeScript" },
            { title: "Backend", icon: "⚙️", desc: "Node.js, Express, REST APIs, Databases" },
            { title: "Mobile", icon: "📱", desc: "React Native, Expo, Cross-platform apps" },
          ].map(({ title, icon, desc }) => (
            <div key={title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-[var(--primary)]">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--primary)] text-white rounded-2xl p-10 text-center mt-8">
        <h2 className="text-2xl font-bold mb-3">Follow My Journey</h2>
        <p className="mb-6 opacity-90">I write about everything I learn. Check out my blog posts.</p>
        <Button href="/blog" variant="secondary">Explore Blog</Button>
      </section>
    </div>
  );
}

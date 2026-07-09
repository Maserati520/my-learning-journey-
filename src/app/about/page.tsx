import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About | My Learning Journey",
  description: "Learn more about me, my background, and my goals as a developer.",
};

const timeline = [
  { year: "2022", event: "Started learning HTML & CSS" },
  { year: "2023", event: "Dived into JavaScript and React" },
  { year: "2024", event: "Explored Next.js, Node.js, and databases" },
  { year: "2025", event: "Building full-stack and mobile apps" },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4 text-[var(--primary)]">About Me</h1>
      <p className="text-gray-500 text-lg mb-10">
        I&apos;m Isheja — a self-taught developer passionate about building things for the web and mobile. I believe in learning by doing and sharing knowledge along the way.
      </p>

      {/* Timeline */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">My Journey</h2>
        <ol className="relative border-l-2 border-[var(--primary)] pl-6 space-y-6">
          {timeline.map(({ year, event }) => (
            <li key={year} className="relative">
              <span className="absolute -left-[1.65rem] top-1 w-4 h-4 rounded-full bg-[var(--primary)] border-2 border-white" />
              <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-wide">{year}</span>
              <p className="text-gray-700 mt-1">{event}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Goals */}
      <section className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-10">
        <h2 className="text-2xl font-semibold mb-4">My Goals</h2>
        <ul className="space-y-3 text-gray-600">
          {[
            "Build and ship at least 5 full-stack projects",
            "Contribute to open-source projects",
            "Land a junior developer role",
            "Share everything I learn through blogging",
          ].map((goal) => (
            <li key={goal} className="flex items-start gap-2">
              <span className="text-[var(--primary)] mt-1">✓</span>
              {goal}
            </li>
          ))}
        </ul>
      </section>

      <Button href="/contact">Get In Touch</Button>
    </div>
  );
}

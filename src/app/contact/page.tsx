import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Contact | My Learning Journey",
  description: "Get in touch with me — I'd love to connect, collaborate, or just chat about tech.",
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-3 text-[var(--primary)]">Contact Me</h1>
      <p className="text-gray-500 mb-10">Have a question or want to collaborate? Fill out the form below.</p>

      <form className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={5}
            placeholder="Write your message..."
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-none"
          />
        </div>
        <Button>Send Message</Button>
      </form>

      <div className="mt-8 text-sm text-gray-500 text-center">
        Or reach me at{" "}
        <a href="mailto:alex@example.com" className="text-[var(--primary)] hover:underline">
          alex@example.com
        </a>
      </div>
    </div>
  );
}

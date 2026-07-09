import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-6xl font-bold text-[var(--primary)] mb-3">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-3">Page Not Found</h2>
      <p className="text-gray-500 max-w-md mb-8">
        Looks like this page doesn&apos;t exist yet. Maybe I haven&apos;t learned it yet!
      </p>
      <div className="flex gap-4">
        <Button href="/">Go Home</Button>
        <Button href="/blog" variant="outline">Read Blog</Button>
      </div>
    </div>
  );
}

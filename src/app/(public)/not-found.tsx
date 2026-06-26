import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="text-center">
        <h1 className="text-hero mb-4">404</h1>
        <p className="text-tagline text-brand-black/60 mb-8">
          The page you&apos;re looking for can&apos;t be found.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-brand-blue-hover"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

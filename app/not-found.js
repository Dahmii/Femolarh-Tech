import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <span className="display text-6xl font-bold text-volt-500">404</span>
      <h1 className="display text-xl font-semibold mt-4 mb-2">Page not found</h1>
      <p className="text-sm text-mist-400 mb-6">The page you're looking for doesn't exist or has moved.</p>
      <Link href="/" className="inline-flex h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold items-center tap-scale">
        Back to home
      </Link>
    </div>
  );
}

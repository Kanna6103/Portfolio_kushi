import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#06050a] text-white px-4 text-center">
      <h1 className="text-6xl font-bold text-purple-400 font-mono">404</h1>
      <p className="mt-4 text-zinc-400 text-lg">Page not found</p>
      <Link
        href="/"
        className="mt-6 px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs uppercase tracking-wider font-semibold transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}

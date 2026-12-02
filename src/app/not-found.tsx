import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-[#09090b] text-zinc-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-3">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 mb-3">
          Page not found
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}

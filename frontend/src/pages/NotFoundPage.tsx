import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--faint)] uppercase">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)]">
        The requested route does not exist in this portfolio.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-md border border-[var(--border)] px-4 py-2 text-sm transition-colors hover:bg-[var(--hover)]"
      >
        Back to home
      </Link>
    </div>
  );
}

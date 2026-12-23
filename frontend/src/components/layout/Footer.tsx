import { portfolio } from "../../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--faint)] uppercase">
          {portfolio.profile.name}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={portfolio.profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
          >
            GitHub
          </a>
          <a
            href={portfolio.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

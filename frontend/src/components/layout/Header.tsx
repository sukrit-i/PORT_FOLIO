import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="font-mono text-xs tracking-[0.18em] text-[var(--fg)] uppercase"
        >
          SSP
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={portfolio.profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)] sm:inline"
          >
            GitHub
          </a>
          <a
            href={portfolio.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hidden font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)] sm:inline"
          >
            LinkedIn
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={closeMenu}
                className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase"
              >
                {item.label}
              </Link>
            ))}
            {location.pathname !== "/" ? (
              <Link
                to="/"
                onClick={closeMenu}
                className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase"
              >
                Home
              </Link>
            ) : null}
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase"
            >
              GitHub
            </a>
            <a
              href={portfolio.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase"
            >
              LinkedIn
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

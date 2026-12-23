import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { handleHomeHashClick } from "../hooks/useHashScroll";
import { ThemeToggle } from "./layout/ThemeToggle";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="font-mono text-xs tracking-[0.16em] text-[var(--fg)]"
        >
          {portfolio.profile.brand}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => handleHomeHashClick(item.href)}
              className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--fg)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => {
                  closeMenu();
                  window.setTimeout(() => handleHomeHashClick(item.href), 0);
                }}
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
          </div>
        </div>
      ) : null}
    </header>
  );
}

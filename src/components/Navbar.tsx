import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "../data/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "../hooks/useTheme";

interface NavbarProps {
  active: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ active, theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkCls = (id: string) =>
    `relative rounded-md px-3 py-2 text-sm transition-colors ${active === id ? "text-ink" : "text-muted hover:text-ink"}`;

  const resume = profile.resumeUrl ? (
    <a
      href={profile.resumeUrl}
      download
      className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm font-medium transition-colors hover:bg-raised"
    >
      <Download size={15} /> Resume
    </a>
  ) : (
    <span
      aria-disabled="true"
      title="Add your resume in src/data/site.ts"
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm font-medium opacity-40"
    >
      <Download size={15} /> Resume
    </span>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between">
        <a href="#home" aria-label={`${profile.name}, home`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={linkCls(item.id)} aria-current={active === item.id ? "true" : undefined}>
                {item.label}
                {active === item.id && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">{resume}</div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-raised hover:text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-line/60 py-3 text-base ${active === item.id ? "text-ink" : "text-muted"}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">{resume}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

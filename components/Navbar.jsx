
"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = document.documentElement.dataset.theme || "dark";
    setTheme(savedTheme);
  }, []);

  const close = () => setOpen(false);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("nova-theme", nextTheme);

    setTheme(nextTheme);
  };

  return (
    <header className="nova-header sticky top-0 z-50 border-b nova-border backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-[min(100%-40px,1200px)] items-center justify-between">
        <a
          href="#home"
          onClick={close}
          className="font-display text-2xl font-extrabold tracking-tight nova-text"
        >
          NOVA<span className="text-flame">®</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm nova-muted transition-colors hover:text-flame"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-full border nova-border p-2.5 nova-text transition-colors hover:bg-black/5"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 md:inline-block"
          >
            Let's talk
          </a>

          <button
            type="button"
            className="p-2 nova-text md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="nova-surface border-t nova-border px-5 pb-5 pt-2 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="block py-3 text-base nova-text"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={close}
            className="mt-3 block rounded-full bg-flame py-3 text-center font-semibold text-ink"
          >
            Let's talk
          </a>
        </nav>
      )}
    </header>
  );
}

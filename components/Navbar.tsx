"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-link"));
    const sections = LINKS.map(({ href }) => document.querySelector(href)).filter(
      (section): section is HTMLElement => section instanceof HTMLElement
    );

    const updateActiveLink = () => {
      const current = sections.reduce((active, section) => {
        return section.offsetTop - 160 <= window.scrollY ? section.id : active;
      }, "");
      links.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${current}`);
      });
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveLink);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="glass-surface mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full px-3 py-2 shadow-lg sm:px-5">
        <a href="#top" className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2" aria-label="Rishav Sinha — home">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-dynamic font-mono text-xs font-bold tracking-tight transition-transform duration-300 group-hover:rotate-12">
            RS
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">Rishav Sinha</span>
        </a>

        <div className="hidden items-center gap-1 text-xs font-medium md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link rounded-full px-3 py-1.5 text-muted-dynamic transition-colors hover:text-accent-dynamic">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title="Toggle dark / light mode"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-subtle-dynamic text-accent-dynamic transition-colors hover:border-[var(--accent)]"
          >
            {theme === "dark" ? "☼" : "☾"}
          </button>
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 rounded-full border border-subtle-dynamic px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent)] sm:inline-flex">
            Resume <span className="text-accent-dynamic" aria-hidden="true">↓</span>
          </a>
          <a href="#contact" className="magnetic inline-flex items-center gap-1.5 rounded-full bg-accent-dynamic px-3.5 py-1.5 text-xs font-semibold shadow-sm hover:opacity-95">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-subtle-dynamic md:hidden"
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="glass-surface mx-auto mt-2 max-w-5xl rounded-2xl p-4 shadow-xl md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {LINKS.map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2 transition-colors hover:bg-white/5">
                <span className="mr-2 font-mono text-accent-dynamic">0{index + 1} /</span>{link.label}
              </a>
            ))}
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-between rounded-xl border border-subtle-dynamic px-3 py-2 text-accent-dynamic">
              Download Resume PDF <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

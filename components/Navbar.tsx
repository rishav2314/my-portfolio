"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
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
  const [activeSection, setActiveSection] = useState("");
  const pendingTarget = useRef<HTMLElement | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sections = LINKS.map(({ href }) => document.querySelector(href)).filter(
      (section): section is HTMLElement => section instanceof HTMLElement
    );

    const updateActiveLink = () => {
      const activationLine = Math.min(220, window.innerHeight * 0.35);
      const pending = pendingTarget.current;
      if (pending) {
        const bounds = pending.getBoundingClientRect();
        if (bounds.top <= activationLine && bounds.bottom > activationLine) {
          pendingTarget.current = null;
        } else {
          return;
        }
      }
      const current = [...sections].reverse().find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= activationLine && bounds.bottom > activationLine;
      });
      setActiveSection(current?.id ?? "");
    };

    const cancelPendingNavigation = () => {
      if (!pendingTarget.current) return;
      pendingTarget.current = null;
      updateActiveLink();
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("wheel", cancelPendingNavigation, { passive: true });
    window.addEventListener("touchstart", cancelPendingNavigation, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("wheel", cancelPendingNavigation);
      window.removeEventListener("touchstart", cancelPendingNavigation);
    };
  }, []);

  const navigateToSection = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    pendingTarget.current = target;
    setActiveSection(target.id);
    window.history.pushState(null, "", href);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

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
            <a key={link.href} href={link.href} onClick={(event) => navigateToSection(event, link.href)} aria-current={activeSection === link.href.slice(1) ? "location" : undefined} className={`nav-link rounded-full px-3 py-1.5 text-muted-dynamic transition-colors hover:text-accent-dynamic ${activeSection === link.href.slice(1) ? "active" : ""}`}>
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
          <a href="#contact" onClick={(event) => navigateToSection(event, "#contact")} className="magnetic inline-flex items-center gap-1.5 rounded-full bg-accent-dynamic px-3.5 py-1.5 text-xs font-semibold shadow-sm hover:opacity-95">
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
              <a key={link.href} href={link.href} onClick={(event) => navigateToSection(event, link.href)} className="rounded-xl px-3 py-2 transition-colors hover:bg-white/5">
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

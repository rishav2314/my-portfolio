"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#projects" },
];

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Over the hero video the navbar is always white-on-dark.
  // After scrolling past the hero it picks up the page theme.
  const navText = scrolled ? "text-neutral-900 dark:text-white" : "text-white";
  const navBg = scrolled
    ? "bg-[var(--paper)] backdrop-blur-xl border-b border-[var(--line)]"
    : "bg-transparent border-b border-transparent";

  return (
    <>
      {/* NAVBAR — fixed, z-index: 10 */}
      <header className={`fixed left-0 right-0 top-0 z-20 transition-all duration-300 ${navBg}`}>
        <nav className="section-wrap flex items-center justify-between py-4 sm:py-5">
          {/* Logo */}
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Rishav Sinha — home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] font-heading text-xs font-semibold tracking-[-.08em] text-[#172016]">
              RS
            </span>
            <span className={`font-heading text-base tracking-[-.03em] sm:text-lg ${navText}`}>Rishav Sinha</span>
          </a>

          {/* Desktop links */}
          <div className={`hidden items-center gap-1 rounded-full border px-1.5 py-1 md:flex ${scrolled ? "border-[var(--line)] bg-[var(--surface)]" : "border-white/15 bg-white/[0.06] backdrop-blur-md"}`}>
            {LINKS.map((link, i) => (
              <span key={link.href}>
                <a
                  href={link.href}
                  className={`inline-flex rounded-full px-3 py-2 text-xs transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${navText}`}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>

          {/* Desktop CTA + theme toggle */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className={`rounded-full border p-2 transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${scrolled ? "border-[var(--line)] " + navText : "border-white/20 text-white"}`}
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>
            <a
              href="/Resume.pdf"
              download="Rishav-Sinha-Resume.pdf"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${scrolled ? "border-[var(--line)] " + navText : "border-white/20 text-white"}`}
            >
              Resume <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#172016] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className={`rounded-full p-1 transition-opacity hover:opacity-60 ${navText}`}
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`-m-2 flex flex-col gap-[5px] rounded-lg p-2 ${navText}`}
            >
              <span
                className={`block h-[2px] w-6 bg-current transition-all duration-300 ${
                  open ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-all duration-300 ${
                  open ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE OVERLAY — z-index: 9 */}
      <div
        className={`fixed inset-0 z-10 flex flex-col justify-center gap-8 bg-[var(--deep)] px-8 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-heading text-4xl leading-none text-white transition-colors hover:text-[var(--accent)] sm:text-5xl"
              tabIndex={open ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="font-heading text-4xl leading-none text-[var(--accent)] underline underline-offset-8 sm:text-5xl"
            tabIndex={open ? 0 : -1}
          >
            Get in touch
          </a>
          <a
            href="/Resume.pdf"
            download="Rishav-Sinha-Resume.pdf"
            onClick={() => setOpen(false)}
            className="font-heading text-3xl leading-none text-white/75 underline underline-offset-8 hover:text-white sm:text-4xl"
            tabIndex={open ? 0 : -1}
          >
            Download resume ↓
          </a>
        </nav>

        <div className="mt-6 flex flex-col gap-3 text-white/70 text-sm">
          <a href="mailto:rishav292514@gmail.com" tabIndex={open ? 0 : -1} className="hover:text-white transition-colors">
            rishav292514@gmail.com
          </a>
          <div className="flex gap-5">
            <a href="https://www.linkedin.com/in/rishav-sinha-2469741b6/" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white transition-colors">
              LinkedIn ↗
            </a>
            <a href="https://github.com/rishav2314/" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white transition-colors">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

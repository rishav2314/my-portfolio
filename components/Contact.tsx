"use client";

import { useState } from "react";

const EMAIL = "rishav292514@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/rishav-sinha-2469741b6/";
const GITHUB = "https://github.com/rishav2314/";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--deep)] py-24 text-[var(--deep-ink)] sm:py-32">
      <div className="section-wrap">
        <p className="section-kicker !text-white/45">05 / Your turn</p>

        <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-[var(--accent)] p-7 text-[#182017] sm:mt-12 sm:p-12 lg:p-16">
          <div className="absolute -right-36 -top-52 h-[38rem] w-[38rem] rounded-full border border-[#182017]/10" />
          <div className="absolute -right-12 -top-28 h-[28rem] w-[28rem] rounded-full border border-[#182017]/10" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] opacity-60">Open to good problems</p>
              <h2 className="font-heading mt-7 max-w-4xl text-4xl leading-[.94] tracking-[-.065em] sm:text-6xl lg:text-7xl">
                Let&apos;s make something work better.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed opacity-70 sm:text-base">
                Have a backend challenge, an idea to explore, or a role you think I should hear about?
                I&apos;d love to hear from you.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <a
                href={`mailto:${EMAIL}?subject=Hello%20Rishav`}
                className="group inline-flex min-h-14 items-center justify-between gap-6 rounded-full bg-[#182017] px-6 text-sm font-medium text-white transition-transform hover:-translate-y-1 sm:px-7"
              >
                Start a conversation
                <span className="transition-transform group-hover:translate-x-1"><ArrowIcon /></span>
              </a>
            </div>
          </div>
          <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#182017]/15 pt-5">
            <a href={`mailto:${EMAIL}`} className="break-all text-sm underline decoration-[#182017]/30 underline-offset-4 transition-colors hover:decoration-[#182017] sm:text-base">
              {EMAIL}
            </a>
            <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 text-xs font-medium opacity-65 transition-opacity hover:opacity-100">
              {copied ? "Copied" : "Copy email"} <span aria-hidden="true">▢</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-sm text-sm text-white/50">
            Prefer the long way around? Find me in these corners of the internet.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "LinkedIn", href: LINKEDIN },
              { label: "GitHub", href: GITHUB },
              { label: "Email", href: `mailto:${EMAIL}` },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/75 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {item.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[var(--deep)] pb-8 pt-7 text-[var(--deep-ink)]">
      <div className="section-wrap flex flex-col justify-between gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] font-heading text-[10px] font-semibold tracking-[-.08em] text-[#172016]">
            RS
          </span>
          <span>
            <span className="block font-heading text-sm">Rishav Sinha</span>
            <span className="block text-[10px] text-white/45">Software Engineer (DevOps)</span>
          </span>
        </a>
        <p className="font-mono text-[10px] uppercase tracking-[.12em] text-white/40">
          © {new Date().getFullYear()} · Built with care
        </p>
        <a href="#top" className="text-xs text-white/60 transition-colors hover:text-[var(--accent)]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

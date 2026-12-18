const PRINCIPLES = [
  {
    number: "01",
    label: "Reliability",
    title: "Production is the point.",
    description:
      "A service is only as good as the day-two experience. I think beyond the happy path to build robust systems people can count on.",
    mark: "↗",
  },
  {
    number: "02",
    label: "Security",
    title: "Trust is part of the design.",
    description:
      "Security and performance aren't finishing touches. They belong in the decisions made at the very start.",
    mark: "⌘",
  },
  {
    number: "03",
    label: "Delivery",
    title: "Make the good path easy.",
    description:
      "Repeatable CI/CD and containerized deployments help teams move from a change in code to a dependable release.",
    mark: "⇢",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#e7e9df] py-24 text-[#1d241e] transition-colors duration-300 dark:bg-[#1a211b] dark:text-[var(--ink)] sm:py-32"
    >
      <div className="section-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-kicker">04 / Engineering principles</p>
            <h2 className="font-heading mt-7 max-w-3xl text-4xl leading-[.98] tracking-[-.06em] sm:text-6xl">
              Not just code.
              <span className="block text-[#687267] dark:text-white/45">A way of thinking.</span>
            </h2>
          </div>
          <a
            href="https://github.com/rishav2314/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border-b border-current pb-1 text-sm transition-opacity hover:opacity-60"
          >
            Find me on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article
              key={item.number}
              className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-3xl border border-black/[0.08] bg-white/55 p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.035] sm:min-h-[25rem] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-[#687267] dark:text-white/45">{item.number} / 03</span>
                <span className="font-heading text-3xl text-[#83917c] transition-colors group-hover:text-[#6f8e38] dark:text-white/30 dark:group-hover:text-[var(--accent)]">
                  {item.mark}
                </span>
              </div>
              <div className="mt-auto">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#71816b] dark:text-[var(--accent)]">
                  {item.label}
                </p>
                <h3 className="font-heading text-2xl leading-tight tracking-[-.04em] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#687267] dark:text-white/55">
                  {item.description}
                </p>
              </div>
              <div className="absolute -bottom-24 -right-20 h-56 w-56 rounded-full border border-[#1d241e]/[0.08] transition-transform duration-500 group-hover:scale-110 dark:border-white/[0.06]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

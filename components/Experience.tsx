const PRACTICE = [
  {
    index: "01",
    title: "Build the right thing",
    description:
      "Translate business goals into clear API contracts and backend capabilities that solve real problems.",
    tags: ["API design", "Python", "Flask"],
  },
  {
    index: "02",
    title: "Make it dependable",
    description:
      "Keep data, security, and performance in view while building systems meant to run in production.",
    tags: ["PostgreSQL", "Security", "Performance"],
  },
  {
    index: "03",
    title: "Ship it with confidence",
    description:
      "Use containers and automated pipelines to make delivery more repeatable across environments.",
    tags: ["Docker", "Kubernetes", "Jenkins"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[var(--paper)] py-24 text-[var(--ink)] transition-colors duration-300 sm:py-32"
    >
      <div className="section-wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="section-kicker">03 / How I work</p>
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
            Experience, put into practice
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-3xl bg-[#1a241c] p-7 text-white sm:p-9">
              <div className="absolute -bottom-16 -right-14 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-8 -right-6 h-44 w-44 rounded-full border border-white/10" />
              <p className="relative font-mono text-[10px] uppercase tracking-[.18em] text-white/50">
                Hands-on experience
              </p>
              <p className="font-heading relative mt-14 text-[clamp(5rem,11vw,8rem)] leading-[.8] tracking-[-.09em] text-[var(--accent)]">
                3+
              </p>
              <p className="relative mt-5 max-w-[13rem] text-lg leading-snug text-white/80">
                years building software and dependable delivery workflows.
              </p>
              <div className="relative mt-12 flex items-center gap-2 text-xs text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Python · Flask · PostgreSQL
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="font-heading mb-8 text-3xl leading-tight tracking-[-.05em] sm:text-4xl">
              Thoughtful from the first request to the final release.
            </h2>
            <div className="border-t border-[var(--line)]">
              {PRACTICE.map((item) => (
                <article
                  key={item.index}
                  className="grid gap-3 border-b border-[var(--line)] py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-7"
                >
                  <span className="font-mono text-xs text-[var(--muted)]">{item.index}</span>
                  <div>
                    <h3 className="font-heading text-xl tracking-tight sm:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[10px] uppercase tracking-[.08em] text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const SKILLS = [
  { name: "Python", detail: "Backend development & automation", type: "Language" },
  { name: "Flask", detail: "REST APIs & services", type: "Framework" },
  { name: "PostgreSQL", detail: "Relational data & queries", type: "Database" },
  { name: "Docker", detail: "Containerized applications", type: "Containers" },
  { name: "Kubernetes", detail: "Cloud-native deployments", type: "Orchestration" },
  { name: "Jenkins", detail: "CI/CD pipelines", type: "Automation" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[var(--deep)] py-24 text-[var(--deep-ink)] sm:py-32"
    >
      <div className="pointer-events-none absolute -right-36 -top-40 h-[32rem] w-[32rem] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-[24rem] w-[24rem] rounded-full border border-white/[0.06]" />
      <div className="section-wrap relative">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="section-kicker !text-white/45">02 / Tools of the trade</p>
            <h2 className="font-heading mt-7 text-4xl leading-[.98] tracking-[-.06em] sm:text-6xl lg:text-7xl">
              A practical stack.
              <span className="block text-white/45">Built to work together.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55 sm:text-base md:col-span-4 md:col-start-9">
            From application code to deployment, I work across the layers that keep a backend
            useful, observable, and ready for change.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <article
              key={skill.name}
              className="group relative min-h-44 overflow-hidden bg-[#151e17] p-6 transition-colors duration-300 hover:bg-[#202c20] sm:min-h-52 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-white/35">0{index + 1}</span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.13em] text-white/45 transition-colors group-hover:border-[var(--accent)]/50 group-hover:text-[var(--accent)]">
                  {skill.type}
                </span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-heading text-2xl tracking-[-.04em] sm:text-3xl">{skill.name}</h3>
                  <p className="mt-2 text-sm text-white/50">{skill.detail}</p>
                </div>
                <span className="mb-1 h-2 w-2 rounded-full bg-[var(--accent)] opacity-55 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_14px_rgba(201,243,106,.8)]" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {["Scalable APIs", "Secure systems", "CI/CD", "Cloud-native", "Performance", "Reliability"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

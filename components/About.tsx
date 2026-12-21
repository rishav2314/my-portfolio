export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--paper)] py-24 text-[var(--ink)] transition-colors duration-300 sm:py-32"
    >
      <div className="section-wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="section-kicker">01 / A little about me</p>
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
            Logic with a human point of view
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-4xl leading-[.98] tracking-[-.06em] sm:text-6xl lg:text-7xl">
              Good software feels simple.
              <span className="block text-[var(--muted)]">Making it that way is the work.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-[var(--ink)]">Rishav — a Software Engineer specializing in DevOps</strong>,
              with 3+ years of hands-on experience building, automating, and managing scalable
              software systems.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              I specialize in <strong className="font-semibold text-[var(--ink)]">AWS, Azure, Terraform, Docker, Kubernetes, Jenkins, and CI/CD automation</strong>,
              with a strong foundation in Python, Flask, and PostgreSQL. Experienced in
              infrastructure automation, cloud deployments, and monitoring with Prometheus and
              Grafana, I focus on building secure, resilient, and production-ready environments.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              <strong className="font-semibold text-[var(--ink)]">
                Turning code into reliable systems through automation, cloud, and continuous innovation.
              </strong>
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-[var(--ink)] pb-1 text-sm font-medium transition-colors hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-[var(--accent)]"
            >
              A bit more? Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          <div className="relative min-h-44 overflow-hidden bg-[var(--accent)] p-6 text-[#172016] sm:row-span-2 sm:min-h-64 sm:p-8 lg:col-span-1">
            <div className="absolute -bottom-16 -right-14 h-56 w-56 rounded-full border border-[#172016]/15" />
            <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-full border border-[#172016]/20" />
            <p className="font-mono text-[10px] uppercase tracking-[.18em] opacity-65">In the field</p>
            <p className="font-heading mt-8 text-7xl leading-none tracking-[-.08em] sm:mt-12">3+</p>
            <p className="mt-2 max-w-[10rem] text-sm font-medium leading-snug">years building reliable software</p>
          </div>
          {[
            { index: "A", title: "Application layer", stack: "Python · Flask", note: "APIs and services" },
            { index: "B", title: "Data layer", stack: "PostgreSQL", note: "Structured, reliable data" },
            { index: "C", title: "Delivery layer", stack: "Docker · Kubernetes · Jenkins", note: "Build, ship, operate" },
          ].map((item) => (
            <div
              key={item.index}
              className="flex min-h-36 flex-col justify-between border-t border-[var(--line)] p-6 sm:min-h-48 sm:p-7 lg:border-l lg:border-t-0"
            >
              <span className="font-mono text-xs text-[var(--muted)]">{item.index} / 03</span>
              <div>
                <h3 className="font-heading text-xl tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.stack}</p>
                <p className="mt-3 text-xs uppercase tracking-[.12em] text-[var(--muted)]">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

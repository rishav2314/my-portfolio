"use client";

import { useEffect, useRef, useState } from "react";

const CASE_STUDIES = [
  {
    number: "01",
    label: "Reliability",
    title: "Multi-cluster Kubernetes platform",
    description:
      "Keeping containerized services resilient across clusters, storage, and production operations.",
    mark: "↗",
    context: "Software Engineer – DevOps · Echelon Edge · Jun 2023- Present",
    details: [
      "Operated and supported fault-tolerant, multi-cluster Kubernetes platforms running containerized workloads.",
      "Configured Horizontal Pod Autoscaling and persistent volumes and claims, with multi-node storage replication.",
      "Set up Prometheus and Grafana monitoring and alerting, then troubleshot production incidents across application and infrastructure layers.",
      "Supported highly available services and data workflows using Patroni failover, Redis Sentinel, and resilient Celery processing.",
    ],
    technologies: ["Kubernetes", "Prometheus", "Grafana", "PostgreSQL", "Patroni", "Redis Sentinel"],
  },
  {
    number: "02",
    label: "Security",
    title: "Application & API security testing",
    description:
      "Combining security testing with automated regression coverage to improve release confidence.",
    mark: "⌘",
    context: "Software Engineer – Application Development & Automation · Jun 2023–Jan 2024",
    details: [
      "Applied API, regression, and VAPT testing to application and platform workflows.",
      "Used WebdriverIO automation to strengthen repeatable test coverage.",
      "Worked across a security and quality toolkit that included Trivy, SonarQube, and API security testing.",
      "Reduced test execution time by 60% through automation and testing improvements.",
    ],
    technologies: ["VAPT", "API security", "WebdriverIO", "Trivy", "SonarQube"],
  },
  {
    number: "03",
    label: "Delivery",
    title: "Jenkins CI/CD & operations automation",
    description:
      "Making application releases and recurring operational work more consistent and repeatable.",
    mark: "⇢",
    context: "Software Engineer – DevOps · Echelon Edge · Jun 2023- Present",
    details: [
      "Built and maintained Jenkins CI/CD pipelines to streamline application releases and support reliable deployments.",
      "Automated deployment operations, patch synchronization, rollbacks, server housekeeping, and operational workflows with Python and Shell.",
      "Developed Python/Flask services and REST integrations for provisioning and platform workflows.",
      "Reduced manual intervention by up to 70% through operational automation.",
    ],
    technologies: ["Jenkins", "Python", "Shell", "Flask", "REST APIs"],
  },
];

export default function Projects() {
  const [selectedCase, setSelectedCase] = useState<(typeof CASE_STUDIES)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedCase && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedCase]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#e7e9df] py-24 text-[#1d241e] transition-colors duration-300 dark:bg-[#1a211b] dark:text-[var(--ink)] sm:py-32"
    >
      <div className="section-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-kicker">04 / Selected work</p>
            <h2 className="font-heading mt-7 max-w-3xl text-4xl leading-[.98] tracking-[-.06em] sm:text-6xl">
              Engineering that
              <span className="block text-[#687267] dark:text-white/45">holds up in practice.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#687267] dark:text-white/55 sm:text-base">
              Resume-based case studies from my professional experience. Choose a card to see
              the work behind each principle.
            </p>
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
          {CASE_STUDIES.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => setSelectedCase(item)}
              aria-haspopup="dialog"
              aria-label={`View ${item.label} case study: ${item.title}`}
              className="group relative flex min-h-[22rem] cursor-pointer flex-col overflow-hidden rounded-3xl border border-black/[0.08] bg-white/55 p-6 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current dark:border-white/10 dark:bg-white/[0.035] sm:min-h-[25rem] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-[#687267] dark:text-white/45">{item.number} / 03</span>
                <span className="font-heading text-3xl text-[#83917c] transition-colors group-hover:text-[#6f8e38] dark:text-white/30 dark:group-hover:text-[var(--accent)]">
                  {item.mark}
                </span>
              </div>
              <div className="relative mt-auto">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#71816b] dark:text-[var(--accent)]">
                  {item.label}
                </p>
                <h3 className="font-heading text-2xl leading-tight tracking-[-.04em] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#687267] dark:text-white/55">
                  {item.description}
                </p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[.14em] text-[#71816b] transition-colors group-hover:text-[#536d2e] dark:text-[var(--accent)]/75 dark:group-hover:text-[var(--accent)]">
                  Explore case study <span aria-hidden="true">↗</span>
                </p>
              </div>
              <div className="pointer-events-none absolute -bottom-24 -right-20 h-56 w-56 rounded-full border border-[#1d241e]/[0.08] transition-transform duration-500 group-hover:scale-110 dark:border-white/[0.06]" />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={() => setSelectedCase(null)}
        onCancel={() => setSelectedCase(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialogRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-black/10 bg-[#f3f2eb] p-0 text-[#1d241e] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm dark:border-white/10 dark:bg-[#151e17] dark:text-[var(--deep-ink)]"
      >
        {selectedCase && (
          <div className="max-h-[85svh] overflow-y-auto p-6 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[#71816b] dark:text-[var(--accent)]">
                  {selectedCase.label} / Selected work
                </p>
                <h3 id="case-study-title" className="font-heading mt-3 text-3xl leading-tight tracking-[-.04em] sm:text-4xl">
                  {selectedCase.title}
                </h3>
                <p className="mt-3 text-sm text-[#687267] dark:text-white/55">{selectedCase.context}</p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-current/15 text-lg opacity-65 transition-opacity hover:opacity-100"
              >
                ×
              </button>
            </div>
            <ul className="mt-7 space-y-4 border-t border-current/10 pt-6">
              {selectedCase.details.map((detail) => (
                <li key={detail} className="flex gap-3 text-sm leading-relaxed text-[#4f594f] dark:text-white/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71816b] dark:bg-[var(--accent)]" aria-hidden="true" />
                  {detail}
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-current/10 pt-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[.16em] text-[#687267] dark:text-white/45">
                Tools &amp; practices
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedCase.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-current/15 px-3 py-1.5 text-xs text-[#4f594f] dark:text-white/65"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-6 text-xs text-[#687267] dark:text-white/40">
              Based on experience and achievements described in my resume.
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const CASE_STUDIES = [
  {
    id: "k8s",
    number: "01 / 03",
    tag: "RELIABILITY",
    title: "Multi-cluster Kubernetes platform",
    summary: "Keeping containerized services resilient across clusters, storage, and production operations.",
    impact: "Fault-tolerant HA across multi-node clusters",
    details: [
      "Operated and supported fault-tolerant, multi-cluster Kubernetes platforms running containerized application workloads.",
      "Configured Horizontal Pod Autoscaling (HPA), persistent volumes/claims (PV/PVC), and multi-node storage replication.",
      "Implemented application and database high availability using Patroni failover, Redis Sentinel, and resilient Celery processing.",
      "Set up Prometheus and Grafana (PromQL) monitoring and alerting to accelerate production incident troubleshooting.",
    ],
    tools: ["Kubernetes", "Prometheus", "Grafana", "PostgreSQL", "Patroni", "Redis Sentinel"],
  },
  {
    id: "security",
    number: "02 / 03",
    tag: "SECURITY",
    title: "Application & API security testing",
    summary: "Combining security testing with automated regression coverage to improve release confidence.",
    impact: "60% reduction in test execution time",
    details: [
      "Applied API, regression, and Vulnerability Assessment & Penetration Testing (VAPT) across application and platform workflows.",
      "Implemented WebdriverIO UI automation to build fast, repeatable regression coverage across release cycles.",
      "Integrated Trivy vulnerability scanning, SonarQube static analysis, and API security checks into delivery quality gates.",
      "Reduced overall test execution time by 60% while strengthening production security posture.",
    ],
    tools: ["VAPT", "API Security", "WebdriverIO", "Trivy", "SonarQube"],
  },
  {
    id: "cicd",
    number: "03 / 03",
    tag: "DELIVERY",
    title: "Jenkins CI/CD & operations automation",
    summary: "Making application releases and recurring operational work more consistent and repeatable.",
    impact: "Up to 70% less manual ops intervention",
    details: [
      "Built and maintained Jenkins CI/CD pipelines to streamline application releases and support dependable production deployments.",
      "Automated deployment operations, database patch synchronization, rollbacks, and server housekeeping with Python and Shell.",
      "Developed Python/Flask services and REST API integrations supporting provisioning and operational workflows.",
      "Reduced manual operational intervention by up to 70% and cut patch synchronization time by 90% across 8 major modules.",
    ],
    tools: ["Jenkins", "Python", "Shell", "Flask", "REST APIs"],
  },
];

type CaseStudy = (typeof CASE_STUDIES)[number];

export default function Projects() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
      <div className="reveal mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-dynamic">03 / Selected Work</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Engineering Case Studies</h2>
        </div>
        <a href="https://github.com/rishav2314/" target="_blank" rel="noopener noreferrer" className="magnetic inline-flex items-center gap-2 rounded-full border border-subtle-dynamic px-4 py-2 font-mono text-xs hover:border-[var(--accent)]">
          <span className="text-accent-dynamic" aria-hidden="true">◉</span> github.com/rishav2314 <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {CASE_STUDIES.map((study) => (
          <button
            key={study.id}
            type="button"
            onClick={() => setSelected(study)}
            aria-haspopup="dialog"
            aria-label={`Open case study: ${study.title}`}
            className="reactive-card group flex cursor-pointer flex-col justify-between gap-5 rounded-3xl p-6 text-left sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-muted-dynamic">{study.number}</span>
                <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[10px] tracking-wider text-accent-dynamic">{study.tag}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-accent-dynamic">{study.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-dynamic">{study.summary}</p>
              </div>
            </div>
            <div className="space-y-4 border-t border-subtle-dynamic pt-3">
              <div className="flex flex-wrap gap-1.5">
                {study.tools.slice(0, 4).map((tool) => <span key={tool} className="rounded-md border border-subtle-dynamic px-2 py-0.5 font-mono text-[10px] text-muted-dynamic">{tool}</span>)}
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-accent-dynamic">{study.impact}</span>
                <span className="inline-flex shrink-0 items-center gap-1 transition-transform group-hover:translate-x-1">Details <span aria-hidden="true">→</span></span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="case-dialog w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-subtle-dynamic bg-[var(--bg-elevated)] p-0 text-[var(--text-primary)] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="max-h-[88vh] overflow-y-auto p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-muted-dynamic">{selected.number}</span>
                <span className="rounded-full bg-accent-dynamic px-2.5 py-0.5 font-semibold">{selected.tag}</span>
                <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close case study" className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-subtle-dynamic text-lg hover:border-[var(--accent)]">×</button>
              </div>
              <h3 id="case-study-title" className="pr-8 text-2xl font-bold tracking-tight sm:text-3xl">{selected.title}</h3>
              <div className="rounded-2xl border border-[var(--border-strong)] bg-black/10 p-3.5 font-mono text-xs text-accent-dynamic dark:bg-black/30">Impact: {selected.impact}</div>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-dynamic">
                {selected.details.map((detail) => <li key={detail} className="flex gap-2.5"><span className="mt-1 text-accent-dynamic">▹</span><span>{detail}</span></li>)}
              </ul>
              <div className="border-t border-subtle-dynamic pt-3">
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-dynamic">Tools &amp; Practices</div>
                <div className="flex flex-wrap gap-2">{selected.tools.map((tool) => <span key={tool} className="rounded-full border border-subtle-dynamic px-3 py-1 font-mono text-xs">{tool}</span>)}</div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

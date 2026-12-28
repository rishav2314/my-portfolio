"use client";

import { useState } from "react";

const STACK = [
  { name: "Kubernetes", role: "Orchestration", category: "containers", icon: "◈", description: "Multi-cluster platforms built for resilience with HPA, PV/PVC & storage replication." },
  { name: "Docker", role: "Containers", category: "containers", icon: "▱", description: "Containerized application workloads engineered for consistent parity from dev to prod." },
  { name: "PostgreSQL", role: "Database & HA", category: "containers", icon: "◉", description: "Reliable data workflows, Patroni automatic failover, and Redis Sentinel HA." },
  { name: "Jenkins", role: "CI/CD Automation", category: "cloud", icon: "⑂", description: "Automated CI/CD pipelines, patch synchronization, rollbacks & dependable releases." },
  { name: "AWS", role: "Cloud Platform", category: "cloud", icon: "☁", description: "Cloud compute (EC2), scalable object storage (S3) & event-driven Lambda automation." },
  { name: "Azure & Terraform", role: "Cloud & IaC", category: "cloud", icon: "▧", description: "Cloud deployments and repeatable infrastructure automation with Terraform & Linux." },
  { name: "Observability", role: "Monitoring & Logs", category: "observability", icon: "⌁", description: "Prometheus, Grafana, Loki & PromQL alerting for rapid production incident debugging." },
  { name: "Python & Flask", role: "Backend & Scripting", category: "security", icon: ">_", description: "Backend services, REST APIs, Celery workers, and Python/Shell ops automation." },
  { name: "Security & VAPT", role: "Security & Quality", category: "security", icon: "◇", description: "VAPT, API security testing, Trivy, SonarQube scans & WebdriverIO automation." },
];

const FILTERS = [
  { key: "all", label: "All (9)" },
  { key: "cloud", label: "Cloud & CI/CD" },
  { key: "containers", label: "Containers & HA" },
  { key: "observability", label: "Observability" },
  { key: "security", label: "App & Security" },
];

export default function Skills() {
  const [category, setCategory] = useState("all");
  const filtered = category === "all" ? STACK : STACK.filter((item) => item.category === category);

  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
      <div className="reveal mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-dynamic">02 / Tools of the Trade</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Production Stack &amp; Tooling</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technologies">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              aria-pressed={category === filter.key}
              onClick={() => setCategory(filter.key)}
              className={`filter-pill rounded-full border border-subtle-dynamic px-3.5 py-1.5 font-mono text-xs transition-colors ${category === filter.key ? "active" : ""}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.name} className="reactive-card flex min-h-48 flex-col justify-between gap-4 rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-subtle-dynamic bg-black/10 font-mono text-lg text-accent-dynamic dark:bg-black/30" aria-hidden="true">{item.icon}</div>
              <span className="rounded-full border border-subtle-dynamic px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-dynamic">{item.role}</span>
            </div>
            <div>
              <h3 className="text-base font-bold">{item.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-dynamic sm:text-sm">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

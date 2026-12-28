"use client";

import { useState } from "react";

const LAYERS = {
  app: {
    code: "A / 03",
    title: "Application Layer",
    subtitle: "Python · Flask · REST APIs · Celery",
    summary: "Develop and support Python/Flask backend services, REST API integrations, and distributed asynchronous task processing using Celery and Redis for provisioning and platform workflows.",
    highlights: ["RESTful APIs & backend platform services", "Celery & Redis distributed background workers", "Python & Shell automation for bulk operations", "API security, regression & WebdriverIO coverage"],
  },
  data: {
    code: "B / 03",
    title: "Data Layer",
    subtitle: "PostgreSQL · Patroni · Redis Sentinel",
    summary: "Architect and maintain structured, highly available data layers with automated failover, multi-node storage replication, and synchronized database patch management.",
    highlights: ["PostgreSQL high availability with Patroni failover", "Redis Sentinel for resilient state & queues", "Automated DB patch synchronization (90% faster)", "Multi-node storage replication & SQL tuning"],
  },
  delivery: {
    code: "C / 03",
    title: "Delivery & Observability Layer",
    subtitle: "Docker · Kubernetes · Jenkins · Prometheus",
    summary: "Build, ship, and operate fault-tolerant multi-cluster Kubernetes workloads with automated Jenkins CI/CD pipelines, Terraform IaC, and full-stack PromQL observability.",
    highlights: ["Multi-cluster Kubernetes with HPA & PV/PVC", "Jenkins CI/CD pipelines & automated rollbacks", "AWS (EC2, S3, Lambda), Azure & Terraform IaC", "Prometheus, Grafana, Loki & incident alerting"],
  },
};

type LayerKey = keyof typeof LAYERS;

export default function About() {
  const [activeLayer, setActiveLayer] = useState<LayerKey>("app");
  const layer = LAYERS[activeLayer];

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
      <div className="reveal mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent-dynamic">01 / A Little About Me</span>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Good software feels simple. Making it that way is the work.</h2>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="reveal space-y-4 leading-relaxed text-muted-dynamic lg:col-span-6">
          <p>I’m a Software Engineer specializing in <strong className="text-[var(--text-primary)]">DevOps &amp; Platform Engineering</strong>, with hands-on experience building, automating, and operating scalable containerized software systems in production.</p>
          <p>My core focus spans <strong className="text-[var(--text-primary)]">AWS, Azure, Terraform, Docker, Kubernetes, Jenkins, and CI/CD automation</strong>, paired with a strong engineering foundation in Python, Flask, and PostgreSQL high availability.</p>
          <p>From PromQL observability dashboards in Prometheus, Grafana, and Loki to VAPT security testing and automated rollbacks, I bridge backend engineering with resilient infrastructure so releases stay calm and repeatable.</p>
          <blockquote className="mt-4 border-l-2 border-[var(--accent)] pl-4 text-sm italic text-[var(--text-primary)]">“Turning code into reliable systems through automation, cloud, and continuous innovation.”</blockquote>
        </div>

        <div className="reveal lg:col-span-6">
          <div className="reactive-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-subtle-dynamic pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-dynamic">System Layer Inspector</span>
              <div className="flex gap-1.5" role="tablist" aria-label="Architecture layers">
                {([
                  ["app", "A / App"],
                  ["data", "B / Data"],
                  ["delivery", "C / Delivery"],
                ] as const).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeLayer === key}
                    onClick={() => setActiveLayer(key)}
                    className={`filter-pill rounded-full border border-subtle-dynamic px-3 py-1 font-mono text-xs transition-colors ${activeLayer === key ? "active" : ""}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4 pt-5" role="tabpanel">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-accent-dynamic">{layer.code}</span>
                <span className="text-right font-mono text-[11px] text-muted-dynamic">{layer.subtitle}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight">{layer.title}</h3>
              <p className="text-sm leading-relaxed text-muted-dynamic">{layer.summary}</p>
              <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                {layer.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 rounded-xl border border-subtle-dynamic bg-black/10 p-2.5 text-xs dark:bg-black/25">
                    <span className="mt-0.5 text-accent-dynamic" aria-hidden="true">✦</span>{highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

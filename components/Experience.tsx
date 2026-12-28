"use client";

import { useState } from "react";

const EXPERIENCE = [
  {
    title: "Software Engineer – DevOps",
    organization: "Echelon Edge · Chandigarh, India",
    period: "Jan 2024 – Present",
    current: true,
    points: [
      <>Operate and support fault-tolerant, multi-cluster Kubernetes platforms with HPA, persistent volumes/claims, and multi-node storage replication.</>,
      <>Work across AWS (EC2 compute, S3 object storage, Lambda event-driven automation) and Jenkins CI/CD pipelines for dependable releases.</>,
      <>Implement application and database high availability with Patroni failover, Redis Sentinel, and resilient Celery-based processing.</>,
      <>Set up Prometheus &amp; Grafana (PromQL) observability and automate deployments, patch sync, rollbacks, and server housekeeping via Python &amp; Shell — <strong className="text-[var(--text-primary)]">reducing manual intervention by up to 70%</strong>.</>,
    ],
  },
  {
    title: "Software Engineer – Application Development & Automation",
    organization: "Backend Services, Automation & Security Testing",
    period: "Jun 2023 – Jan 2024",
    points: [
      <>Developed and supported Python/Flask services, REST API integrations, and PostgreSQL data workflows for platform provisioning.</>,
      <>Built Python &amp; Shell automation for bulk operations, database patch synchronization, and network-element activation/deactivation.</>,
      <>Contributed to distributed asynchronous task processing using Celery and Redis.</>,
      <>Applied WebdriverIO automation, API, regression, and VAPT testing — <strong className="text-[var(--text-primary)]">reducing test execution time by 60%</strong>.</>,
    ],
  },
  {
    title: "Software Engineering Intern",
    organization: "CoreMacasia Technologies · Kolkata, India",
    period: "Sep 2021 – Mar 2022",
    points: [
      <>Built foundational engineering experience in manual testing, Core Java, and end-to-end software development life cycle (SDLC) workflows.</>,
    ],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
      <div className="reveal mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-dynamic">04 / Track Record</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Experience &amp; Credentials</h2>
        </div>
        <div className="glass-surface inline-flex self-start rounded-full p-1" role="tablist" aria-label="Track record">
          <button type="button" role="tab" aria-selected={activeTab === "experience"} onClick={() => setActiveTab("experience")} className={`filter-pill rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${activeTab === "experience" ? "active" : ""}`}>Experience</button>
          <button type="button" role="tab" aria-selected={activeTab === "education"} onClick={() => setActiveTab("education")} className={`filter-pill rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${activeTab === "education" ? "active" : ""}`}>Education &amp; Awards</button>
        </div>
      </div>

      {activeTab === "experience" ? (
        <div className="space-y-5" role="tabpanel">
          {EXPERIENCE.map((job) => (
            <article key={job.title} className="reactive-card rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-2 border-b border-subtle-dynamic pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold sm:text-xl">{job.title}</h3>
                    {job.current && <span className="rounded-full bg-accent-dynamic px-2.5 py-0.5 font-mono text-[11px] font-semibold">Current</span>}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-dynamic">{job.organization}</p>
                </div>
                <span className={`font-mono text-xs ${job.current ? "text-accent-dynamic" : "text-muted-dynamic"}`}>{job.period}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-dynamic">
                {job.points.map((point, index) => <li key={index} className="flex gap-2.5"><span className="mt-1 text-accent-dynamic">▹</span><span>{point}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2" role="tabpanel">
          <article className="reactive-card space-y-5 rounded-3xl p-6">
            <div className="flex items-center gap-2.5"><span className="text-xl text-accent-dynamic" aria-hidden="true">⌂</span><h3 className="text-lg font-bold">Education</h3></div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-subtle-dynamic p-4">
                <div className="flex items-center justify-between gap-2"><span className="font-semibold">MCA — Brainware University</span><span className="font-mono text-xs font-semibold text-accent-dynamic">CGPA 9.15</span></div>
                <p className="mt-1 font-mono text-xs text-muted-dynamic">Aug 2021 – Aug 2023</p>
              </div>
              <div className="rounded-2xl border border-subtle-dynamic p-4">
                <div className="flex items-center justify-between gap-2"><span className="font-semibold">BCA — Brainware University</span><span className="font-mono text-xs font-semibold text-accent-dynamic">CGPA 7.90</span></div>
                <p className="mt-1 font-mono text-xs text-muted-dynamic">Aug 2018 – Sep 2021</p>
              </div>
            </div>
          </article>
          <article className="reactive-card space-y-5 rounded-3xl p-6">
            <div className="flex items-center gap-2.5"><span className="text-xl text-accent-dynamic" aria-hidden="true">✧</span><h3 className="text-lg font-bold">Awards &amp; Certifications</h3></div>
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl border border-subtle-dynamic p-3.5">
                <div className="font-semibold text-accent-dynamic">Performer of the Month</div>
                <p className="mt-1 text-xs text-muted-dynamic">Automated 8 major modules and reduced patch synchronization time by 90%.</p>
              </div>
              <div className="rounded-2xl border border-subtle-dynamic p-3.5">
                <div className="font-semibold">Rising Star &amp; Star Team</div>
                <p className="mt-1 text-xs text-muted-dynamic">Recognized for regression testing, VAPT contributions, and timely phase delivery.</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full border border-subtle-dynamic px-3 py-1.5 font-mono text-xs">WebDriverIO + Node.js UI Automation</span>
                <span className="rounded-full border border-subtle-dynamic px-3 py-1.5 font-mono text-xs">Website Hacking / Penetration Testing (2024)</span>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

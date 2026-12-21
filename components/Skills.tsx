"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SKILLS = [
  {
    name: "Python & Flask",
    logos: ["/skills/python.svg", "/skills/flask.svg"],
    detail: "Backend services, REST APIs & automation",
    type: "Language & Framework",
    work: [
      "Developed and supported Python/Flask services and REST integrations for provisioning and platform workflows.",
      "Automated deployments, patch synchronization, rollbacks, and server housekeeping with Python and Shell.",
      "Reduced manual operational intervention by up to 70% through automation.",
    ],
  },
  {
    name: "PostgreSQL",
    logos: ["/skills/postgresql.svg"],
    detail: "Reliable data workflows & high availability",
    type: "Database",
    work: [
      "Supported PostgreSQL high availability with Patroni failover.",
      "Worked on database patch synchronization, application data workflows, and database troubleshooting.",
    ],
  },
  {
    name: "Docker",
    logos: ["/skills/docker.svg"],
    detail: "Containerized application workloads",
    type: "Containers",
    work: [
      "Built, deployed, and supported containerized application workloads on Kubernetes platforms.",
      "Used containerized deployments as part of repeatable application release workflows.",
    ],
  },
  {
    name: "Kubernetes",
    logos: ["/skills/kubernetes.svg"],
    detail: "Multi-cluster platforms built for resilience",
    type: "Orchestration",
    work: [
      "Operated fault-tolerant, multi-cluster platforms running containerized applications.",
      "Configured HPA scaling, persistent volumes and claims, and multi-node storage replication.",
    ],
  },
  {
    name: "Jenkins",
    logos: ["/skills/jenkins.svg"],
    detail: "Automated CI/CD & dependable releases",
    type: "Automation",
    work: [
      "Built and maintained Jenkins CI/CD pipelines to streamline application releases.",
      "Automated delivery workflows to support reliable deployments.",
    ],
  },
  {
    name: "AWS",
    logos: ["/skills/aws.svg"],
    detail: "Cloud compute, storage & event-driven automation",
    type: "Cloud",
    work: [
      "Worked with EC2 for cloud compute and S3 for scalable object storage.",
      "Used Lambda for event-driven automation workflows.",
      "Applied cloud services as part of infrastructure and application delivery work.",
    ],
  },
  {
    name: "Azure",
    logos: ["/skills/azure.svg"],
    detail: "Cloud deployments & infrastructure automation",
    type: "Cloud",
    work: [
      "Build and manage cloud deployments in Azure with attention to infrastructure automation and production readiness.",
      "Apply cloud practices to create secure, resilient environments.",
    ],
  },
  {
    name: "Observability",
    logos: ["/skills/prometheus.svg", "/skills/grafana.svg"],
    detail: "Prometheus, Grafana, Loki & PromQL monitoring",
    type: "Observability",
    work: [
      "Configured monitoring, dashboards, and alerting with Prometheus and Grafana.",
      "Used PromQL to investigate service health and support production incident debugging.",
      "Worked with Loki as part of the observability toolkit.",
    ],
  },
  {
    name: "Security & Penetration Testing",
    logos: ["/skills/security.svg", "/skills/sonarqube.svg"],
    detail: "VAPT, API security & automated SonarQube scans",
    type: "Security & Quality",
    work: [
      "Performed application and API security testing, including VAPT, as part of release-quality workflows.",
      "Automated SonarQube code-quality scans to surface maintainability and security issues during development.",
      "Used Trivy and SonarQube in security and quality workflows.",
      "Applied WebdriverIO automation, API, and regression testing, reducing test execution time by 60%.",
    ],
  },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<(typeof SKILLS)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedSkill && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-[var(--deep)] py-24 text-[var(--deep-ink)] sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_25%,rgba(201,243,106,0.07),transparent_35%),radial-gradient(ellipse_at_88%_72%,rgba(82,131,112,0.12),transparent_38%)]" />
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
            I connect Python and Flask development with AWS and Azure, container platforms, CI/CD,
            and observability. From Prometheus, Grafana, and Loki monitoring to VAPT and automated
            SonarQube scans, I focus on secure, observable, production-ready systems.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <button
              type="button"
              key={skill.name}
              onClick={() => setSelectedSkill(skill)}
              aria-haspopup="dialog"
              aria-label={`View work with ${skill.name}`}
              className="group relative min-h-52 cursor-pointer overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#1c291e] via-[#151e17] to-[#101610] p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:min-h-56 sm:p-8"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/[0.05] transition-transform duration-500 group-hover:scale-125" />
              <div className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(201,243,106,0.12),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-white/35">0{index + 1}</span>
                <span className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.13em] text-white/45 transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
                  {skill.type}
                </span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex shrink-0 items-center gap-1 rounded-2xl border border-white/[0.08] bg-black/15 p-2 transition-colors group-hover:border-white/15">
                    {skill.logos.map((logo) => (
                      <Image
                        key={logo}
                        src={logo}
                        alt=""
                        width={skill.logos.length > 1 ? 32 : 40}
                        height={skill.logos.length > 1 ? 32 : 40}
                        className={`object-contain ${skill.logos.length > 1 ? "h-8 w-8" : "h-10 w-10"} ${skill.name === "AWS" ? "rounded-md bg-white/90 p-1" : ""}`}
                      />
                    ))}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl tracking-[-.04em] sm:text-3xl">{skill.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">{skill.detail}</p>
                    <p className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.13em] text-[var(--accent)]/75 transition-colors group-hover:text-[var(--accent)]">
                      Explore work <span aria-hidden="true">↗</span>
                    </p>
                  </div>
                </div>
                <span className="mb-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] opacity-45 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_14px_rgba(201,243,106,.8)]" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>

        <dialog
          ref={dialogRef}
          aria-labelledby="skill-dialog-title"
          onClose={() => setSelectedSkill(null)}
          onCancel={() => setSelectedSkill(null)}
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
          className="w-[calc(100%-2rem)] max-w-xl rounded-3xl border border-white/10 bg-[#151e17] p-0 text-[var(--deep-ink)] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
          {selectedSkill && (
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--accent)]">
                    {selectedSkill.type} / Selected work
                  </p>
                  <h3 id="skill-dialog-title" className="font-heading mt-3 text-3xl tracking-[-.04em] sm:text-4xl">
                    {selectedSkill.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/55">{selectedSkill.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close skill details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg text-white/65 transition-colors hover:border-white/40 hover:text-white"
                >
                  ×
                </button>
              </div>
              <ul className="mt-7 space-y-4 border-t border-white/10 pt-6">
                {selectedSkill.work.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-white/10 pt-5 text-xs text-white/40">
                Examples from my resume and professional experience.
              </p>
            </div>
          )}
        </dialog>

        <div className="mt-8 flex flex-wrap gap-2">
          {["Scalable APIs", "Secure systems", "CI/CD", "AWS & Azure", "Observability", "Reliability"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-[var(--accent)]/30 hover:text-white/80"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

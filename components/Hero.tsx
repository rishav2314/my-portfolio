"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const EMAIL = "rishav292514@gmail.com";
const METRICS = [
  { target: 70, suffix: "%", label: "Less manual ops intervention" },
  { target: 60, suffix: "%", label: "Faster automated test runs" },
  { target: 90, suffix: "%", label: "Faster patch sync across 8 modules" },
];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const metricRef = useRef<HTMLDivElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const layers = Array.from(stage.querySelectorAll<HTMLElement>("[data-depth]"));
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || document.body.classList.contains("calm-motion")) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth ?? 12);
        layer.style.transform = `translate3d(${(x * depth).toFixed(1)}px,${(y * depth).toFixed(1)}px,0)`;
      });
    };
    const reset = () => layers.forEach((layer) => { layer.style.transform = ""; });
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", reset);
    return () => {
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
    };
  }, []);

  useEffect(() => {
    const target = metricRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const started = performance.now();
      const duration = 1100;
      let frame = 0;
      const update = (now: number) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(METRICS.map(({ target: value }) => Math.round(eased * value)));
        if (progress < 1) frame = requestAnimationFrame(update);
      };
      frame = requestAnimationFrame(update);
      observer.disconnect();
      return () => cancelAnimationFrame(frame);
    }, { threshold: 0.4 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: "Email copied!" }));
    } catch {
      window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: "Could not copy email. Please use the Contact section." }));
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24 lg:pt-12">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2.5">
            <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs tracking-wide">
              <span className="pulse-ring h-2 w-2 rounded-full bg-accent-dynamic" />
              DEVOPS &amp; PLATFORM ENGINEERING
            </span>
            <span className="rounded-full border border-subtle-dynamic px-3 py-1 font-mono text-xs text-muted-dynamic">
              3+ YEARS IN PRODUCTION · CHANDIGARH, IN
            </span>
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            From code to production <span className="text-accent-dynamic">built to last.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-dynamic sm:text-lg">
            Hi, I’m <strong className="font-semibold text-[var(--text-primary)]">Rishav Sinha</strong> — a Software Engineer (DevOps) building scalable containerized platforms, automating Jenkins CI/CD delivery, and keeping cloud systems resilient in production.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#work" className="magnetic inline-flex items-center gap-2 rounded-full bg-accent-dynamic px-5 py-3 text-sm font-semibold shadow-md hover:opacity-95">
              Explore Case Studies <span aria-hidden="true">→</span>
            </a>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="magnetic glass-surface inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium hover:border-[var(--accent)]">
              <span className="text-accent-dynamic" aria-hidden="true">▤</span> View Resume
            </a>
            <button type="button" onClick={copyEmail} className="magnetic inline-flex items-center gap-2 rounded-full border border-subtle-dynamic px-4 py-3 font-mono text-xs text-muted-dynamic hover:border-[var(--accent)] hover:text-[var(--text-primary)]">
              <span className="text-accent-dynamic" aria-hidden="true">▢</span>{EMAIL}
            </button>
          </div>

          <div ref={metricRef} className="grid max-w-xl grid-cols-3 gap-3 pt-4 sm:gap-4">
            {METRICS.map((metric, index) => (
              <div key={metric.label} className="reactive-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-2xl font-bold text-accent-dynamic sm:text-3xl">{counts[index]}{metric.suffix}</div>
                <p className="mt-1 text-[11px] leading-snug text-muted-dynamic sm:text-xs">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div ref={stageRef} className="relative mx-auto flex min-h-[420px] max-w-md select-none items-end justify-center sm:min-h-[500px] lg:min-h-[560px] lg:max-w-none">
            <div data-depth="-16" className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-150" aria-hidden="true">
              <div className="relative h-[310px] w-[310px] sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]">
                <div className="absolute inset-0 rounded-full border border-subtle-dynamic opacity-80" />
                <div className="orbit-spin absolute inset-[9%] rounded-full border border-dashed border-[var(--border-strong)] opacity-65">
                  <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-dynamic shadow-[0_0_12px_var(--accent)]" />
                </div>
                <div className="orbit-spin-rev absolute inset-[21%] rounded-full border border-subtle-dynamic opacity-75">
                  <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                </div>
                <div className="absolute inset-[24%] rounded-full blur-2xl" style={{ background: "radial-gradient(circle,rgba(201,243,106,.24),rgba(52,211,153,.08) 48%,transparent 72%)" }} />
              </div>
            </div>

            <div data-depth="10" className="relative z-10 flex w-[290px] items-end justify-center transition-transform duration-150 sm:w-[360px] lg:w-[410px]">
              {portraitFailed ? (
                <div className="glass-surface mb-16 flex h-52 w-52 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] text-center sm:h-60 sm:w-60">
                  <span className="font-mono text-4xl font-bold text-accent-dynamic">RS</span>
                  <span className="mt-2 font-mono text-[11px] text-muted-dynamic">Rishav Sinha</span>
                </div>
              ) : (
                <Image
                  src="/rishav-sinha-cutout.webp"
                  alt="Rishav Sinha — Software Engineer (DevOps)"
                  width={939}
                  height={1154}
                  priority
                  sizes="(min-width: 1024px) 410px, 360px"
                  onError={() => setPortraitFailed(true)}
                  className="portrait-cutout pointer-events-none h-auto max-h-[430px] w-full object-contain object-bottom sm:max-h-[500px] lg:max-h-[550px]"
                />
              )}
            </div>

            <div data-depth="20" className="glass-surface absolute right-0 top-4 z-20 rounded-2xl px-3.5 py-2 shadow-lg transition-transform duration-150 sm:right-2">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="font-mono text-[11px] font-semibold tracking-wide">MULTI-CLUSTER K8S</span></div>
              <div className="mt-0.5 font-mono text-[10px] text-muted-dynamic">HPA · Patroni · Redis HA</div>
            </div>
            <div data-depth="24" className="glass-surface absolute bottom-12 left-0 z-20 rounded-2xl px-3.5 py-2.5 shadow-lg transition-transform duration-150 sm:-left-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-accent-dynamic/15 text-accent-dynamic">▣</div>
                <div><div className="text-xs font-semibold leading-tight">AWS · Azure · Jenkins</div><div className="font-mono text-[10px] text-accent-dynamic">Terraform · Docker · CI/CD</div></div>
              </div>
            </div>
            <div data-depth="16" className="glass-surface absolute bottom-2 right-0 z-20 flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px] shadow-lg transition-transform duration-150 sm:right-2">
              <span className="text-accent-dynamic" aria-hidden="true">✦</span><span id="bg-mode-readout" className="text-accent-dynamic uppercase">Mode: Cluster Mesh</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

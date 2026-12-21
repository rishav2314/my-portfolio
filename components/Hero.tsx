"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTypewriter } from "@/hooks/useTypewriter";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4";

const SENSITIVITY = 0.8;
const EMAIL = "rishav292514@gmail.com";
const TYPEWRITER_TEXT =
  "I build scalable software, automate delivery, and help ideas run reliably in production.";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const [copied, setCopied] = useState(false);
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 30, 500);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onMouseMove = (event: MouseEvent) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;

      if (prevXRef.current === null) {
        prevXRef.current = event.clientX;
        targetTimeRef.current = video.currentTime;
        return;
      }

      const delta = event.clientX - prevXRef.current;
      prevXRef.current = event.clientX;
      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.min(
        Math.max(targetTimeRef.current + offset, 0),
        video.duration
      );

      if (!seekingRef.current) {
        seekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const onSeeked = () => {
      seekingRef.current = false;
      if (Math.abs(targetTimeRef.current - video.currentTime) > 0.05) {
        seekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    video.addEventListener("seeked", onSeeked);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      video.removeEventListener("seeked", onSeeked);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="fixed inset-0 z-0 h-full w-full object-cover"
        style={{ objectPosition: "70% center", filter: "saturate(.62) contrast(1.05)" }}
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-0 bg-[#0c120d]/70" aria-hidden="true" />
      <div
        className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(201,243,106,0.12),transparent_35%),linear-gradient(90deg,rgba(8,13,9,0.78)_0%,rgba(8,13,9,0.3)_58%,rgba(8,13,9,0.6)_100%)]"
        aria-hidden="true"
      />

      <section
        id="top"
        className="relative z-[1] isolate flex min-h-[100svh] items-center overflow-hidden bg-[#101710] pb-12 pt-28 text-white sm:pb-16"
      >
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-48 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#c9f36a]/[0.07] blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-[3%] right-[2vw] z-[1] hidden aspect-square w-[min(70vw,38rem)] lg:block" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-[9%] rounded-full border border-dashed border-white/15 hero-orbit" />
          <div className="absolute inset-[22%] rounded-full border border-white/[0.08]" />
          <div className="absolute inset-[32%] rounded-full bg-[radial-gradient(circle,rgba(201,243,106,.18),transparent_72%)] blur-xl" />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-[-3.5rem] z-[2] h-[38svh] max-h-[340px] opacity-50 sm:right-[-1rem] sm:h-[48svh] sm:max-h-[480px] sm:opacity-70 md:right-[2vw] md:h-[56svh] md:opacity-85 lg:right-[4vw] lg:h-[62svh] lg:max-h-[720px] lg:opacity-100 xl:h-[78svh]">
          <Image
            src="/rishav-sinha-cutout.webp"
            alt="Rishav Sinha, Software Engineer (DevOps)"
            width={939}
            height={1154}
            priority
            sizes="(min-width: 1280px) 42vw, (min-width: 640px) 45vw, 72vw"
            className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,.32)]"
          />
        </div>
        <div className="section-wrap relative z-10">
          <div className="grid items-center gap-5 md:grid-cols-12 md:gap-4 lg:gap-8">
            <div className="relative z-10 md:col-span-8">
              <p className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65 sm:text-xs">
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_16px_rgba(201,243,106,.8)]" />
                Software Engineer (DevOps) <span className="text-white/30">/</span> 3+ years in the making
              </p>

              <h1 className="font-heading max-w-5xl text-[clamp(3.4rem,8.5vw,8.5rem)] leading-[.84] tracking-[-.075em]">
                From code
                <br />
                to <span className="text-[var(--accent)]">production</span>
                <br />
                built to last<span className="text-[var(--accent)]">.</span>
              </h1>

              <div className="mt-7 flex max-w-2xl items-start gap-3 sm:mt-8">
                <span className="mt-[0.2em] h-5 w-px shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                <p className="min-h-[3.4em] max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {displayed}
                  {!done && <span className="animate-blink ml-1 inline-block h-[1em] w-px bg-[var(--accent)] align-[-0.12em]" aria-hidden="true" />}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9">
                <a
                  href="#projects"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[#172016] transition-transform hover:-translate-y-0.5 hover:bg-[#d9ff8c]"
                >
                  Explore my approach <ArrowIcon />
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 text-sm text-white transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  Let&apos;s talk <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="/Resume.pdf"
                  download="Rishav-Sinha-Resume.pdf"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 text-sm text-white transition-colors hover:border-[var(--accent)]/70 hover:text-[var(--accent)]"
                >
                  Download resume <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/55 sm:mt-10">
                <span className="inline-flex items-center gap-2">
                  <span className="font-mono text-[var(--accent)]">01</span> Python &amp; Flask
                </span>
                <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="font-mono text-[var(--accent)]">02</span> PostgreSQL
                </span>
                <span className="h-1 w-1 rounded-full bg-white/30" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="font-mono text-[var(--accent)]">03</span> Cloud &amp; delivery
                </span>
              </div>
            </div>

            <div className="hidden md:col-span-4 md:block" aria-hidden="true" />
          </div>

          <div className="mt-12 flex max-w-[48rem] items-end justify-between border-t border-white/15 pt-5 sm:mt-16 lg:max-w-[45%]">
            <p className="font-mono text-[10px] uppercase tracking-[.17em] text-white/45 sm:text-xs">
              Thoughtful systems. Dependable delivery.
            </p>
            <button
              type="button"
              onClick={copyEmail}
              className="hidden items-center gap-2 text-xs text-white/60 transition-colors hover:text-[var(--accent)] sm:inline-flex"
              aria-label={`Copy ${EMAIL}`}
            >
              {copied ? "Email copied" : "Copy email"}
              <CopyIcon />
            </button>
            <a href="#about" className="inline-flex items-center gap-2 text-xs uppercase tracking-[.16em] text-white/60 transition-colors hover:text-white sm:hidden">
              Scroll <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

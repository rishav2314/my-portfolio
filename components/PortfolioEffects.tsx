"use client";

import { useEffect, useState } from "react";

type FxMode = "mesh" | "grid" | "rings";
type ToastEvent = CustomEvent<string>;

const MODE_NAMES: Record<FxMode, string> = {
  mesh: "Cluster Mesh",
  grid: "Flow Grid",
  rings: "Orbit Rings",
};

export default function PortfolioEffects() {
  const [mode, setMode] = useState<FxMode>("mesh");
  const [calm, setCalm] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.body.classList.toggle("calm-motion", calm);
  }, [calm]);

  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("#bg-canvas");
    const context = canvas?.getContext("2d");
    const aurora = document.querySelector<HTMLElement>("#cursor-aurora");
    if (!canvas || !context || !aurora) return;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    const pointer = { x: -999, y: -999, targetX: -999, targetY: -999, active: false };
    const nodes: Array<{ x: number; y: number; vx: number; vy: number; radius: number; phase: number }> = [];
    const ripples: Array<{ x: number; y: number; radius: number; alpha: number }> = [];

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      nodes.length = 0;
      const count = Math.min(Math.max(Math.floor((width * height) / 18500), 32), 85);
      for (let index = 0; index < count; index++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 1.8 + 1.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!calm) ripples.push({ x: event.clientX, y: event.clientY, radius: 6, alpha: 0.65 });
    };
    const onScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = Math.min(Math.max(currentY - lastScrollY, -45), 45);
      lastScrollY = currentY;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = document.querySelector<HTMLElement>("#scroll-progress");
      if (progress) progress.style.width = `${((currentY / maxScroll) * 100).toFixed(2)}%`;
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const dark = document.documentElement.classList.contains("dark");
      const link = dark ? [201, 243, 106] : [77, 124, 15];
      const secondary = dark ? [52, 211, 153] : [5, 150, 105];
      const nodeColor = dark ? "rgba(201,243,106,.78)" : "rgba(77,124,15,.72)";
      const dimColor = dark ? "rgba(164,184,162,.35)" : "rgba(40,62,42,.25)";

      if (pointer.active) {
        if (pointer.x < -500) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        }
        pointer.x += (pointer.targetX - pointer.x) * 0.14;
        pointer.y += (pointer.targetY - pointer.y) * 0.14;
        if (!calm) aurora.style.transform = `translate3d(${pointer.x - 260}px,${pointer.y - 260}px,0)`;
      }
      scrollVelocity *= 0.88;

      if (mode === "mesh") {
        const speed = 1 + Math.min(Math.abs(scrollVelocity) * 0.09, 3.2);
        nodes.forEach((node, index) => {
          if (!calm) {
            node.x += node.vx * speed;
            node.y += node.vy * speed - scrollVelocity * 0.04;
          }
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
          if (pointer.active && !calm) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 170 && distance > 1) {
              const force = (170 - distance) / 170;
              node.x -= (dx / distance) * force * 0.9;
              node.y -= (dy / distance) * force * 0.9;
            }
          }
          for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex++) {
            const other = nodes[otherIndex];
            const distance = Math.hypot(node.x - other.x, node.y - other.y);
            if (distance < 140) {
              const alpha = (1 - distance / 140) * 0.22;
              context.strokeStyle = `rgba(${link.join(",")},${alpha})`;
              context.beginPath();
              context.moveTo(node.x, node.y);
              context.lineTo(other.x, other.y);
              context.stroke();
            }
          }
          if (pointer.active) {
            const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
            if (distance < 190) {
              context.strokeStyle = `rgba(${secondary.join(",")},${(1 - distance / 190) * 0.48})`;
              context.beginPath();
              context.moveTo(node.x, node.y);
              context.lineTo(pointer.x, pointer.y);
              context.stroke();
            }
          }
          context.fillStyle = index % 3 === 0 ? nodeColor : dimColor;
          context.beginPath();
          context.arc(node.x, node.y, node.radius * (calm ? 1 : 0.85 + Math.sin(time * 0.002 + node.phase) * 0.3), 0, Math.PI * 2);
          context.fill();
        });
      } else if (mode === "grid") {
        const spacing = 46;
        const columns = Math.ceil(width / spacing) + 1;
        const rows = Math.ceil(height / spacing) + 1;
        for (let row = 0; row < rows; row++) {
          for (let column = 0; column < columns; column++) {
            const baseX = column * spacing;
            const baseY = row * spacing;
            let x = baseX;
            let y = baseY;
            let glow = 0;
            if (pointer.active && !calm) {
              const dx = baseX - pointer.x;
              const dy = baseY - pointer.y;
              const distance = Math.hypot(dx, dy);
              if (distance < 220 && distance > 0.1) {
                glow = 1 - distance / 220;
                const push = Math.sin(glow * Math.PI) * 18;
                x += (dx / distance) * push;
                y += (dy / distance) * push;
              }
            }
            if (!calm) y += Math.sin(time * 0.0014 + column * 0.35 + row * 0.25) * 3;
            context.fillStyle = glow > 0.05 ? `rgba(${link.join(",")},${0.25 + glow * 0.7})` : dimColor;
            context.beginPath();
            context.arc(x, y, 1.3 + glow * 2.1, 0, Math.PI * 2);
            context.fill();
          }
        }
      } else {
        const centerX = width * 0.65 + (pointer.active && !calm ? (pointer.x - width * 0.5) * 0.06 : 0);
        const centerY = height * 0.42 + (pointer.active && !calm ? (pointer.y - height * 0.5) * 0.06 : 0);
        const maxRadius = Math.max(width, height) * 0.55;
        for (let ring = 1; ring <= 7; ring++) {
          const baseRadius = (maxRadius / 7) * ring;
          const radius = baseRadius + (calm ? 0 : Math.sin(time * 0.001 + ring * 0.8) * 6);
          context.strokeStyle = `rgba(${link.join(",")},${0.24 - (ring / 7) * 0.15})`;
          context.lineWidth = ring % 2 === 0 ? 1.2 : 0.8;
          context.setLineDash(ring % 2 === 0 ? [6, 10] : []);
          context.beginPath();
          context.arc(centerX, centerY, radius, 0, Math.PI * 2);
          context.stroke();
          if (!calm) {
            const angle = time * (0.00025 + ring * 0.00008) * (ring % 2 === 0 ? 1 : -1) + ring;
            context.setLineDash([]);
            context.fillStyle = nodeColor;
            context.beginPath();
            context.arc(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius, 2.5, 0, Math.PI * 2);
            context.fill();
          }
        }
        context.setLineDash([]);
      }

      for (let index = ripples.length - 1; index >= 0; index--) {
        const ripple = ripples[index];
        ripple.radius += 5.5;
        ripple.alpha *= 0.94;
        if (ripple.alpha < 0.02 || ripple.radius > 260) {
          ripples.splice(index, 1);
          continue;
        }
        context.strokeStyle = `rgba(${link.join(",")},${ripple.alpha})`;
        context.lineWidth = 1.6;
        context.beginPath();
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        context.stroke();
      }
      frameId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    frameId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [calm, mode]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));

    let activeCard: HTMLElement | null = null;
    let activeMagnetic: HTMLElement | null = null;
    const onPointerMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>(".reactive-card") ?? null;
      const magnetic = target?.closest<HTMLElement>(".magnetic") ?? null;
      if (activeCard && activeCard !== card) activeCard.style.transform = "";
      if (activeMagnetic && activeMagnetic !== magnetic) activeMagnetic.style.transform = "";
      activeCard = card;
      activeMagnetic = magnetic;
      if (event.pointerType === "touch" || document.body.classList.contains("calm-motion")) return;
      if (card) {
        const bounds = card.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rotateX = ((y / bounds.height) - 0.5) * -7;
        const rotateY = ((x / bounds.width) - 0.5) * 7;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
      }
      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect();
        const dx = (event.clientX - (bounds.left + bounds.width / 2)) * 0.18;
        const dy = (event.clientY - (bounds.top + bounds.height / 2)) * 0.18;
        magnetic.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;
      }
    };
    const onPointerOut = (event: PointerEvent) => {
      const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      if (activeCard && !nextTarget?.closest(".reactive-card")) {
        activeCard.style.transform = "";
        activeCard = null;
      }
      if (activeMagnetic && !nextTarget?.closest(".magnetic")) {
        activeMagnetic.style.transform = "";
        activeMagnetic = null;
      }
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerout", onPointerOut);

    const onToast = (event: Event) => {
      setToast((event as ToastEvent).detail);
      window.setTimeout(() => setToast(""), 2400);
    };
    window.addEventListener("portfolio:toast", onToast);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("portfolio:toast", onToast);
    };
  }, []);

  const changeMode = (nextMode: FxMode) => {
    setMode(nextMode);
    const readout = document.querySelector<HTMLElement>("#bg-mode-readout");
    if (readout) readout.textContent = `Mode: ${MODE_NAMES[nextMode]}`;
    window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: `Background: ${MODE_NAMES[nextMode]}` }));
  };

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <canvas id="bg-canvas" aria-hidden="true" />
      <div id="cursor-aurora" aria-hidden="true" />
      <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]">
        <div className="glass-surface flex items-center gap-1 overflow-x-auto rounded-full p-1.5 shadow-xl">
          {(["mesh", "grid", "rings"] as const).map((item) => (
            <button key={item} type="button" onClick={() => changeMode(item)} title={`${MODE_NAMES[item]} background`} className={`filter-pill rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors ${mode === item ? "active" : ""}`}>
              {item === "mesh" ? "Mesh" : item === "grid" ? "Grid" : "Rings"}
            </button>
          ))}
          <span className="mx-0.5 h-4 w-px shrink-0 bg-[var(--border-subtle)]" />
          <button
            type="button"
            onClick={() => {
              setCalm((current) => {
                const next = !current;
                window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: next ? "Calm motion enabled" : "Reactive animations enabled" }));
                return next;
              });
            }}
            title="Toggle reduced motion"
            className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-muted-dynamic transition-colors hover:text-accent-dynamic"
          >
            <span className="text-accent-dynamic" aria-hidden="true">ϟ</span>{calm ? "Calm" : "FX On"}
          </button>
        </div>
      </div>
      <div id="toast" role="status" aria-live="polite" className={`fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent-dynamic px-4 py-2.5 font-mono text-xs font-semibold shadow-xl ${toast ? "show" : ""}`}>
        <span aria-hidden="true">✓</span>{toast}
      </div>
    </>
  );
}

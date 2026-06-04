"use client";

import { useEffect, useRef } from "react";

type Particle = {
  alpha: number;
  delay: number;
  phase: number;
  size: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
};

const PARTICLE_COUNT = 150;

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

export default function ProductFinalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let observer: IntersectionObserver | undefined;
    let hasStarted = false;
    let width = 0;
    let height = 0;
    let startTime = performance.now();
    let particles: Particle[] = [];
    const pointer = {
      active: false,
      x: 0,
      y: 0,
    };

    const createParticles = () => {
      const centerX = width / 2;
      const centerY = height / 2;

      particles = Array.from({ length: PARTICLE_COUNT }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * Math.min(width, height) * 0.08;

        return {
          alpha: 0.28 + Math.random() * 0.58,
          delay: Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          size: 2 + Math.random() * 3.8,
          startX: centerX + Math.cos(angle) * radius,
          startY: centerY + Math.sin(angle) * radius,
          targetX: Math.random() * width,
          targetY: Math.random() * height,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = "#070909";
      context.fillRect(0, 0, width, height);

      if (hasStarted) {
        startTime = performance.now();
        createParticles();
      }
    };

    const render = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#070909";
      context.fillRect(0, 0, width, height);

      const elapsed = time - startTime;

      for (const particle of particles) {
        const localProgress = Math.min(Math.max(elapsed / 1300 - particle.delay, 0), 1);
        const progress = easeOutCubic(localProgress);
        const floatX = Math.sin(time * 0.0012 + particle.phase) * 4;
        const floatY = Math.cos(time * 0.001 + particle.phase) * 5;
        let x = particle.startX + (particle.targetX - particle.startX) * progress + floatX * progress;
        let y = particle.startY + (particle.targetY - particle.startY) * progress + floatY * progress;

        let glow = 0;
        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          glow = Math.max(0, 1 - distance / 150);

          if (glow > 0) {
            const push = glow * 18;
            x += (dx / Math.max(distance, 1)) * push;
            y += (dy / Math.max(distance, 1)) * push;
          }
        }

        if (glow > 0.02) {
          const gradient = context.createRadialGradient(x, y, 0, x, y, 26 + glow * 18);
          gradient.addColorStop(0, `rgba(155, 255, 54, ${0.2 * glow})`);
          gradient.addColorStop(1, "rgba(155, 255, 54, 0)");
          context.fillStyle = gradient;
          context.beginPath();
          context.arc(x, y, 28 + glow * 20, 0, Math.PI * 2);
          context.fill();
        }

        const alpha = (particle.alpha + glow * 0.55) * progress;
        context.fillStyle = `rgba(235, 240, 238, ${alpha})`;
        context.fillRect(x, y, particle.size + glow * 2.8, particle.size + glow * 2.8);
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    const startParticles = () => {
      if (hasStarted) return;

      hasStarted = true;
      startTime = performance.now();
      createParticles();
      animationFrame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          startParticles();
          observer?.disconnect();
        },
        {
          rootMargin: "0px 0px -18% 0px",
          threshold: 0.18,
        },
      );
      observer.observe(section);
    } else {
      startParticles();
    }

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 pt-24 pb-[10vw] text-white md:px-[10vw] md:py-28">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 hidden h-full w-full md:block" />
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.055),rgba(0,0,0,0)_46%)] md:block" />

      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-center text-center md:w-auto md:flex-none">
        <img
          src="/images/products/icon/star.svg"
          alt=""
          width={72}
          height={72}
          className="product-reveal mb-6 h-[23vw] w-[23vw] animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 md:hidden"
        />

        <h2 className="product-reveal animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[7.4vw] font-bold leading-[0.98] tracking-[-0.02em] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 md:text-[4vw] md:font-normal md:leading-none md:tracking-normal">
          Launch the market your idea deserves
        </h2>
        <p
          className="product-reveal mt-6 max-w-[90vw] animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[4.5vw] font-normal leading-[1.55] tracking-[-0.02em] text-white/42 opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 md:mt-8 md:max-w-none md:text-[1.8vw] md:leading-[1.28] md:tracking-normal text-[#6E737A] md:text-[#FFFFFFA8]"
          style={{ animationDelay: "150ms" }}
        >
          Start from a thesis
          <br className="hidden md:block" />{" "}
          Shape the structure
          <br className="hidden md:block" />{" "}
          Let the product become accessible
        </p>

        <div
          className="product-reveal mt-6 flex w-full animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] flex-col items-center justify-center gap-5 opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 md:mt-10 md:w-auto md:flex-row md:flex-wrap md:gap-4"
          style={{ animationDelay: "280ms" }}
        >
          <a
            href="https://app.allocofi.com"
            target="_blank"
            rel="noreferrer"
            className="w-full cursor-pointer rounded-full border border-white bg-white px-7 py-3 text-[4.5vw] font-semibold text-black transition-colors duration-300 hover:border-[#9BFF36]/60 hover:bg-[#9BFF36] md:w-auto md:border-white/20 md:bg-white/[0.065] md:py-3 md:text-[1vw] md:text-white md:hover:text-black"
          >
            Launch App
          </a>
          <a
            href="/"
            className="w-full cursor-pointer rounded-full border border-white/20 bg-transparent px-7 py-3 text-[4.5vw] font-semibold text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/12 md:w-auto md:bg-white/[0.045] md:py-3 md:text-[1vw]"
          >
            Back Home
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-[30vw] flex w-[calc(100%+48px)] flex-col items-center gap-2 bg-[#040404] text-center md:hidden">
        <p className="text-[4vw] font-medium tracking-[-0.02em] text-white">Every Insight Deserves a Market</p>
        <p className="text-[4vw] tracking-[-0.02em] text-[#6E737A]">&copy; 2026 Alloco</p>
      </div>
    </section>
  );
}

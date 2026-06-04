"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";

const HERO_SCROLL_DISTANCE = 900;

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function easeInQuad(value: number) {
  return value * value;
}

export default function HeroPage() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let rawProgress = 0;
    let smoothProgress = 0;
    let animationFrame = 0;
    let touchStartY = 0;

    const setRawProgress = (nextProgress: number) => {
      rawProgress = Math.min(1, Math.max(0, nextProgress));
    };

    const isAtTop = () => window.scrollY <= 1;

    const handleWheel = (event: WheelEvent) => {
      if (!isAtTop()) {
        setRawProgress(1);
        return;
      }

      const isAnimatingForward = event.deltaY > 0 && rawProgress < 1;
      const isAnimatingBackward = event.deltaY < 0 && rawProgress > 0;

      if (!isAnimatingForward && !isAnimatingBackward) return;

      event.preventDefault();
      setRawProgress(rawProgress + event.deltaY / HERO_SCROLL_DISTANCE);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!isAtTop()) {
        setRawProgress(1);
        return;
      }

      const currentY = event.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - currentY;
      const isAnimatingForward = deltaY > 0 && rawProgress < 1;
      const isAnimatingBackward = deltaY < 0 && rawProgress > 0;

      if (!isAnimatingForward && !isAnimatingBackward) return;

      event.preventDefault();
      setRawProgress(rawProgress + deltaY / HERO_SCROLL_DISTANCE);
      touchStartY = currentY;
    };

    const handlePageScroll = () => {
      if (window.scrollY > 1) {
        setRawProgress(1);
        smoothProgress = 1;
      }
    };

    const tick = () => {
      smoothProgress += (rawProgress - smoothProgress) * 0.18;

      if (rawProgress === 1 && smoothProgress > 0.992) {
        smoothProgress = 1;
      }

      const p = easeOutCubic(smoothProgress);
      const pt = easeInQuad(smoothProgress);
      const pb = Math.pow(p, 1.25);

      hero.style.setProperty("--hero-p", p.toFixed(4));
      hero.style.setProperty("--hero-pt", pt.toFixed(4));
      hero.style.setProperty("--hero-pb", pb.toFixed(4));

      animationFrame = window.requestAnimationFrame(tick);
    };

    if (window.scrollY > 1) {
      setRawProgress(1);
      smoothProgress = 1;
    }

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("scroll", handlePageScroll, { passive: true });
    animationFrame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handlePageScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section ref={heroRef} className="home-hero-scroll relative h-screen bg-black text-white">
      <div className="relative h-screen overflow-hidden">
        <div className="home-hero-media-back" aria-hidden="true">
          <video
            className="absolute inset-0 h-full w-full object-cover brightness-[0.72] saturate-[0.8]"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src="/index.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="home-hero-media">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/index.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <h1 data-reveal="section" className="home-hero-heading absolute left-1/2 top-1/2 z-[5] flex w-full -translate-x-1/2 -translate-y-1/2 justify-center font-atkinson text-white">
          <span className="home-hero-heading-left">Finance,</span>
          <span className="home-hero-heading-right">Closer</span>
        </h1>

        <p className="home-hero-subtitle">
          <span data-reveal="section" className="inline-block">
            Investing All Assets via Institutional Onchain ETP
          </span>
        </p>

        {/* <a
          href="#products"
          className="home-hero-cue absolute left-1/2 z-[6] inline-flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/22 bg-white/6 px-[clamp(1.25rem,2.15vw,1.7rem)] py-[clamp(0.75rem,1.25vw,1rem)] text-[clamp(0.9rem,1.2vw,1.05rem)] text-white backdrop-blur-[12px] transition-colors hover:bg-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Scroll to explore
          <ArrowDown
            aria-hidden="true"
            className="hero-scroll-arrow h-[14px] w-[14px] md:h-[18px] md:w-[18px]"
            strokeWidth={2}
          />
        </a> */}
      </div>
    </section>
  );
}

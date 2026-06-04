"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const solutions = [
  {
    title: "Theme To Product Engine",
    description:
      "Turns macro trends and industry narratives into structured ETP product blueprints.",
    image: "/images/solution/theme-engine.svg",
  },
  {
    title: "NAV Engine",
    description:
      "Computes iNAV, official NAV, and key risk parameters in real time.",
    image: "/images/solution/nav-engine.svg",
  },
  {
    title: "Liquidity Layer",
    description:
      "Connects DEX liquidity, RFQ systems, and primary market subscription and redemption.",
    image: "/images/solution/liquidity.svg",
  },
  {
    title: "Legal Asset Wrapper",
    description:
      "Provides the legal and compliance structure behind every institutional onchain ETP.",
    image: "/images/solution/legal-wrapper.svg",
  },
];

const ROTATION_INTERVAL = 4800;

export default function SolutionsPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const rotationTimerRef = useRef<number>();
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeSolution = solutions[activeIndex];

  const clearRotationTimer = useCallback(() => {
    if (rotationTimerRef.current === undefined) {
      return;
    }

    window.clearInterval(rotationTimerRef.current);
    rotationTimerRef.current = undefined;
  }, []);

  const startRotationTimer = useCallback(() => {
    clearRotationTimer();

    if (reducedMotion || window.innerWidth >= 1024) {
      return;
    }

    rotationTimerRef.current = window.setInterval(() => {
      setActiveIndex((current) => {
        const nextIndex = (current + 1) % solutions.length;
        activeIndexRef.current = nextIndex;
        return nextIndex;
      });
    }, ROTATION_INTERVAL);
  }, [clearRotationTimer, reducedMotion]);

  const selectSolution = useCallback(
    (nextIndex: number, resetRotation = true) => {
      if (activeIndexRef.current === nextIndex) {
        return;
      }

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      if (resetRotation) {
        startRotationTimer();
      }
    },
    [startRotationTimer],
  );

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * (solutions.length - 1)}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(
            solutions.length - 1,
            Math.round(self.progress * (solutions.length - 1)),
          );

          selectSolution(nextIndex);
        },
        onLeaveBack: () => selectSolution(0),
      });

      return () => trigger.kill();
    });

    return () => media.revert();
  }, [reducedMotion, selectSolution]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");
    const syncRotationTimer = () => {
      if (mobileQuery.matches) {
        startRotationTimer();
      } else {
        clearRotationTimer();
      }
    };

    syncRotationTimer();
    mobileQuery.addEventListener("change", syncRotationTimer);

    return () => {
      mobileQuery.removeEventListener("change", syncRotationTimer);
      clearRotationTimer();
    };
  }, [clearRotationTimer, startRotationTimer]);

  return (
    <section
      ref={sectionRef}
      id="resources"
      data-reveal="section"
      className="relative flex min-h-screen items-start overflow-hidden bg-black px-6 py-12 text-white md:px-[7vw] lg:items-center lg:py-[10vw] lg:pb-[18vw]"
    >
      <div className="mx-auto grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-[clamp(2.25rem,6vw,6.5rem)]">
        <div className="order-1 pt-2 lg:hidden">
          <Image
            src="/images/solution/solution.icon.svg"
            alt=""
            width={91}
            height={13}
            className="h-[13px] w-auto"
          />

          <h2 className="mt-12 text-[11vw] md:text-[4vw] font-normal leading-none tracking-[-0.05em]">
            {activeSolution.title}
          </h2>
          <p className="mt-8 text-[4.6vw] md:text-[2vw] font-light leading-[1.55] tracking-[-0.01em] text-white/60">
            {activeSolution.description}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            {solutions.map((solution, index) => (
              <button
                key={solution.title}
                type="button"
                aria-label={`Show ${solution.title}`}
                aria-current={activeIndex === index}
                onClick={() => selectSolution(index)}
                className={`h-2 w-2 rounded-full transition-colors duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  activeIndex === index ? "bg-white" : "bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative order-2 mx-auto flex h-[76vw] w-full max-w-none items-center justify-center lg:order-1 md:h-[30vw] lg:h-[20vw] lg:max-w-[80vw]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={activeSolution.image}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 1.035, y: -12 }}
              transition={{ duration: reducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src={activeSolution.image}
                alt=""
                width={762}
                height={1088}
                className="h-full w-full object-contain"
                priority={activeIndex === 0}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div data-reveal="card" className="relative order-3 mx-auto hidden w-full max-w-[30vw] pb-[clamp(8px,1vw,14px)] pl-[clamp(18px,2.2vw,30px)] lg:order-2 lg:block">
          <div className="relative h-[27vw]">
            <AnimatePresence>
              {activeIndex > 0 && (
                <motion.div
                  key="stacked-card-outlines"
                  aria-hidden="true"
                  initial={reducedMotion ? false : { opacity: 0, x: 12, y: -6 }}
                  animate={{ opacity: 0.72, x: 0, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: 8, y: -4 }}
                  transition={{ duration: reducedMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <span className="absolute inset-0 -translate-x-[clamp(14px,1.8vw,22px)] translate-y-[clamp(12px,1.4vw,18px)] rounded-[clamp(25px,2.5vw,32px)] border border-white/[0.028] bg-white/[0.006] shadow-[0_22px_56px_rgba(0,0,0,0.52)]" />
                  <span className="absolute inset-0 -translate-x-[clamp(7px,0.9vw,11px)] translate-y-[clamp(6px,0.7vw,9px)] rounded-[clamp(25px,2.5vw,32px)] border border-white/[0.055] bg-white/[0.01] backdrop-blur-sm" />
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence initial={false}>
              <motion.article
                key={activeSolution.title}
                initial={reducedMotion ? false : { opacity: 0, x: 20, y: 19, scale: 0.985 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1, zIndex: 3 }}
                exit={reducedMotion ? undefined : { opacity: 0.04, x: -8, y: 7, scale: 0.995, zIndex: 2 }}
                transition={{ duration: reducedMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[clamp(25px,2.5vw,32px)] border border-white/[0.17] bg-white/[0.065] px-[clamp(31px,3.2vw,46px)] pb-[clamp(32px,3.35vw,47px)] pt-[clamp(25px,2.65vw,32px)] shadow-[0_27px_76px_rgba(0,0,0,0.56)] backdrop-blur-xl"
              >
                <span aria-hidden="true" className="ml-auto block h-px w-[clamp(56px,13vw,86px)] bg-white/20" />

                <div className="mt-auto">
                  <p className="text-[1vw] tracking-[0.05em] text-white/62 font-light">
                    Pipeline Solution
                  </p>
                  <h2 className="mt-4 text-[2.5vw] font-semibold leading-[1.05] tracking-[-0.045em]">
                    {activeSolution.title}
                  </h2>
                  <p className="mt-4 font-light max-w-[22vw] text-[1vw] leading-[1.25] tracking-[0.05em] text-white/76">
                    {activeSolution.description}
                  </p>
                </div> 
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="relative mt-[clamp(25px,2.5vw,32px)] flex items-center gap-3 px-[clamp(16px,2vw,26px)]">
            {solutions.map((solution, index) => (
              <button
                key={solution.title}
                type="button"
                aria-label={`Show ${solution.title}`}
                aria-current={activeIndex === index}
                onClick={() => selectSolution(index)}
                className={`h-[5px] rounded-full transition-[width,background-color] duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  activeIndex === index ? "w-12 bg-white/85" : "w-7 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

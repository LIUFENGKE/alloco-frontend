"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const splitPositions = [-58, 58, -52];

export default function ConvictionPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const lines = lineRefs.current.filter((line): line is HTMLParagraphElement => Boolean(line));

    if (!section || lines.length !== 3) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top top",
            scrub: 0.85,
          },
        });

        lines.forEach((line, index) => {
          timeline.fromTo(
            line,
            {
              xPercent: splitPositions[index],
              opacity: 0.22,
            },
            {
              xPercent: 0,
              opacity: 1,
              ease: "none",
            },
            0,
          );
        });
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-reveal="section"
      className="relative flex  pt-[28vw] md:min-h-[66.666svh] items-center overflow-hidden bg-black md:py-[20vw] text-white"
    >
      {/* <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60">
        <span className="absolute left-[19%] top-[3%] h-px w-[44%] origin-left rotate-[18deg] bg-white/15" />
        <span className="absolute right-[-4%] top-[21%] h-px w-[36%] -rotate-[12deg] bg-white/15" />
        <span className="absolute bottom-[12%] left-[4%] h-px w-[40%] -rotate-[10deg] bg-white/15" />
        <span className="absolute left-[46.6%] top-[22%] h-[46%] w-px bg-white/10" />
      </div> */}

      <h2 className="sr-only">From attention to conviction</h2>

      <div className="relative w-full px-[8vw] md:px-[4vw] text-[12vw] font-semibold italic leading-[0.95] tracking-[-0.075em] md:text-[5.5vw] md:leading-[1.08]">
  <p
    ref={(line) => {
      lineRefs.current[0] = line;
    }}
    className=" whitespace-normal will-change-transform md:max-w-none md:whitespace-nowrap"
  >
    From attention to conviction
  </p>

  <p
    ref={(line) => {
      lineRefs.current[1] = line;
    }}
    className="mt-[12vw] text-[#FFFFFF8C]/55 md:text-white  whitespace-normal will-change-transform md:ml-[32vw] md:mt-[clamp(1.25rem,3vw,3.4rem)] md:max-w-none md:whitespace-nowrap"
  >
    From conviction to product
  </p>

  <p
    ref={(line) => {
      lineRefs.current[2] = line;
    }}
    className="mt-[12vw] text-[#FFFFFF47]/30 md:text-white  whitespace-normal will-change-transform md:mt-[clamp(1.25rem,3vw,3.4rem)] md:max-w-none md:whitespace-nowrap"
  >
    From product to market
  </p>
</div>
    </section>
  );
}

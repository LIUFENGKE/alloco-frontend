"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

const examplePrompts = [
  "Which holdings drive Compute?",
  "Compare Longevity vs Healthcare",
  "Explain this prospectus in plain English",
];

export default function ExplorePage() {
  const [prompt, setPrompt] = useState("");

  return (
    <section
      id="launch"
      className="flex min-h-screen items-center bg-white px-6 py-[clamp(4.5rem,7vw,7rem)] text-[#0b0b0d] md:px-[7vw]"
    >
      <div className="mx-auto w-full">
        <h2 data-reveal="section" className="text-[9.6vw] md:text-[5vw] font-medium leading-[1.02] tracking-[-0.076em] md:tracking-[-0.082em]">
          <span className="block sm:whitespace-nowrap">Ask before you invest,</span>
          <span className="block sm:whitespace-nowrap">Understand before you create</span>
        </h2>

        <p data-reveal="section" className="mt-[8vw] md:mt-[clamp(2.15rem,3.1vw,3.15rem)] text-[4.16vw] md:text-[1.42vw] leading-[1.56] tracking-[-0.03em] text-[#6E737A]">
          Use AI to explore a theme, compare products, understand the basket, or translate
          <br className="hidden lg:block" /> complexity into plain language.
        </p>

        <div data-reveal="card" className="mt-[6vw] md:mt-[clamp(3.25rem,4.4vw,4.65rem)] rounded-[clamp(24px,2vw,30px)] bg-[#080808] px-[clamp(20px,2.35vw,42px)] pb-[clamp(24px,2.3vw,38px)] pt-[clamp(23px,2.35vw,38px)] text-white shadow-[0_26px_60px_rgba(13,18,22,0.2)]">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-[4.6vw] md:text-[clamp(1.03rem,1.25vw,1.28rem)] font-semibold tracking-[-0.035em]">
              Explore with AI
            </h3>
            <span className="rounded-full bg-[#a7ff41] px-[clamp(14px,1vw,17px)] py-[clamp(4px,0.38vw,5px)] text-[3vw] md:text-[clamp(0.72rem,0.85vw,0.8rem)] font-semibold leading-none text-[#10120f]">
              Beta
            </span>
          </div>

          <div className="mt-[clamp(1.15rem,1.65vw,1.5rem)] flex flex-col md:flex-row gap-2 md:gap-3">
            {examplePrompts.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setPrompt(example)}
                className="text-left md:text-center py-[2vw] md:py-[0.8vw] rounded-full border border-white/[0.14] bg-[#151515] px-[clamp(18px,1.42vw,23px)] text-[3.2vw] md:text-[clamp(0.84rem,0.98vw,0.98rem)] font-semibold text-white/80 transition-[border-color,background-color,color] duration-300 hover:border-[#a7ff41]/55 hover:bg-[#1c2316] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a7ff41]"
              >
                {example}
              </button>
            ))}
          </div>

          <label htmlFor="explore-prompt" className="sr-only">
            Ask Alloco AI a question
          </label>
          <div className="mt-[5vw] md:mt-[clamp(1.2rem,1.7vw,1.55rem)] flex py-[1.5vw] md:h-[clamp(64px,4.8vw,73px)] items-center gap-4 rounded-full border border-white/[0.16] bg-[#1d1d1d] pl-[clamp(20px,1.38vw,25px)] pr-[clamp(7px,0.65vw,9px)] transition-colors duration-300 focus-within:border-white/32">
            <input
              id="explore-prompt"
              type="text"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="What companies drive this theme?"
              className="min-w-0 flex-1 bg-transparent text-[2.96vw] md:text-[clamp(0.9rem,1.05vw,1.02rem)] font-medium text-white placeholder:text-white/38 focus:outline-none"
            />
            <button
              type="button"
              aria-label="Submit question"
              className="group flex w-[10vw] h-[10vw] md:h-[clamp(48px,3.5vw,56px)] md:w-[clamp(48px,3.5vw,56px)] shrink-0 items-center justify-center rounded-full bg-[#a7ff41] text-black transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a7ff41]"
            >
              <ArrowRight
                aria-hidden="true"
                className="h-[4vw] w-[4vw] md:h-[clamp(20px,1.45vw,24px)] md:w-[clamp(20px,1.45vw,24px)] transition-transform duration-300 group-hover:translate-x-[2px]"
                strokeWidth={2.4}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

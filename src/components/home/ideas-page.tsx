import { ArrowRight } from "lucide-react";
import Link from "next/link";

const actions = [
  { label: "Explore Products", href: "/product" },
  { label: "Start My Idea", href: "https://app.allocofi.com" },
];

export default function IdeasPage() {
  return (
    <section
      id="products"
      data-reveal="section"
      className="flex h-[220vw] items-center bg-black px-6 text-white md:px-[7vw] lg:h-[60vw]"
    >
      <div className="mx-auto grid w-full items-center gap-12 lg:grid-cols-[minmax(500px,1.08fr)_minmax(380px,0.92fr)] lg:gap-[2vw]">
        <div>
          <h2 className="text-[9vw] md:text-[5vw] font-medium leading-[1.03]">
            <span className="block">Finance for the</span>
            <span className="block">World&apos;s Best Ideas</span>
          </h2>

          <p className="mt-[clamp(1.8rem,3.5vw,2.85rem)] text-[4.5vw] md:text-[1.3vw] font-normal leading-[1.45] tracking-[-0.02em] text-white/70">
            Alloco transforms real-world themes into transparent, onchain trade
            <br /> products.
          </p>

          <div className="mt-[8vw] md:mt-[clamp(2.1rem,4.2vw,3.35rem)] flex w-full flex-col gap-4 md:w-auto md:flex-row md:flex-wrap md:gap-3">
            {actions.map((action, index) => {
              const isPrimary = index === 0;

              return (
                <Link
                  key={action.label}
                  href={action.href}
                  target={action.href.startsWith("https://") ? "_blank" : undefined}
                  rel={action.href.startsWith("https://") ? "noreferrer" : undefined}
                  className={`
                    group inline-flex py-[3.5vw] w-full items-center justify-center gap-3 rounded-full
                    px-5 text-[4vw] font-semibold transition-all duration-300
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white

                    md:h-auto md:w-auto md:min-w-[clamp(164px,14vw,186px)]
                    md:gap-2 md:px-5 md:py-[clamp(0.82rem,1.1vw,0.95rem)]
                    md:text-[1vw]
                    md:!border-white/25 md:!bg-white/[0.025] md:!text-white
                    md:shadow-[0_12px_28px_0_rgba(0,0,0,0.14),inset_0_1px_0_1px_rgba(255,255,255,0.1)]
                    md:backdrop-blur-[16px]
                    md:hover:!border-white/55 md:hover:!bg-white/[0.08]

                    ${
                      isPrimary
                        ? "border border-white bg-white text-black hover:bg-white/90"
                        : "border border-white/25 bg-black/20 text-white backdrop-blur-[16px] hover:border-white/55 hover:bg-white/[0.08]"
                    }
                  `}
                >
                  {action.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-[4vw] w-[4vw] transition-transform duration-300 group-hover:translate-x-1 md:h-[18px] md:w-[18px]"
                    strokeWidth={2.4}
                  />
      </Link>
    );
  })}
</div>
        </div>

        <div className="relative mx-auto h-[60vw] md:h-[55vw] w-full overflow-hidden">
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/ideas.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

const rows = [
  [
    {
      icon: "/images/products/icon/earth.svg",
      title: "Crypto-Native Backing",
      description: "Spot · Perps · Onchain Positions",
    },
    {
      icon: "/images/products/icon/cycle.svg",
      title: "Strategy Cycle",
      description: "Weekly Settlement / Rebalance",
    },
    {
      icon: "/images/products/icon/flow.svg",
      title: "Professional Flow",
      description: "Arb Desks · Market Makers · High Turnover",
    },
  ],
  [
    {
      icon: "/images/products/icon/document.svg",
      title: "US Equity Backing",
      description: "Stocks · ETFs · Custody",
    },
    {
      icon: "/images/products/icon/broker.svg",
      title: "Broker / API Routing",
      description: "RFQ · Offchain Execution · Onchain Access",
    },
    {
      icon: "/images/products/icon/deeper.svg",
      title: "Deeper Quotes",
      description: "MM Quotes · Larger Orders · NAV-Aware Trading",
    },
  ],
];

function LongArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 14H23"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 7L23 14L16 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductCard({
  description,
  icon,
  title,
}: {
  description: string;
  icon: string;
  title: string;
}) {
  const compactMobileCardTitles = new Set(["Crypto-Native Backing", "Strategy Cycle", "US Equity Backing"]);
  const mobileHeightClass = compactMobileCardTitles.has(title) ? "min-h-[30vw] md:min-h-[18vw]" : "min-h-[35vw] md:min-h-[18vw]";

  return (
    <article className={`flex ${mobileHeightClass} flex-col justify-between rounded-[13px] bg-white p-3 xs:p-[4vw] shadow-[0_8px_24px_rgba(13,13,11,0.04)] transition-transform duration-300 hover:-translate-y-1 md:min-h-[14vw] md:rounded-[22px] md:px-[1.5vw] md:py-7`}>
      <img src={icon} alt="" width={36} height={36} className="h-[8vw] w-[8vw] md:h-[2.5vw] md:w-[2.5vw] lg:h-[2vw] lg:w-[2vw] object-contain" />
      <div>
        <h3 className="lg:max-w-[13vw] text-[3.5vw] md:text-[2vw] lg:text-[1.4vw] font-medium leading-[1.05] tracking-[-0.04em] text-black">
          {title}
        </h3>
        <p className="mt-2 lg:max-w-[13vw] text-[3.5vw] md:text-[1.3vw] lg:text-[0.9vw] font-light leading-[1.15] tracking-[0.04em] text-black/80">
          {description}
        </p>
      </div>
    </article>
  );
}

export default function ProductLiquiditySection() {
  return (
    <section className="relative bg-[#f4f5f2] pt-[16vw] px-6 md:py-[clamp(90px,12vw,170px)] text-black md:px-[7vw]">
      <div className="mx-auto grid w-full items-center gap-8 lg:grid-cols-[1fr_3fr] lg:gap-2">
        <h2 className="product-reveal animate-[product-liquidity-reveal_780ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[32px] md:text-[38px] font-medium italic leading-none tracking-[-0.04em] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 lg:hidden">
          ETP Liquidity
        </h2>

        <div className="product-reveal mx-auto hidden h-[20vw] w-[20vw] animate-[product-liquidity-reveal_780ms_cubic-bezier(0.16,1,0.3,1)_forwards] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 lg:mx-0 lg:block">
          <img
            src="/images/products/liquidity.svg"
            alt="ETP Liquidity"
            width={260}
            height={260}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="-mt-[4vw] md:mt-0 space-y-4 md:space-y-6">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="product-reveal grid gap-[0.3vw] rounded-[13px] md:rounded-[28px] bg-[#E9EAE6] p-[3vw]  md:p-5 opacity-0 animate-[product-liquidity-reveal_780ms_cubic-bezier(0.16,1,0.3,1)_forwards] motion-reduce:animate-none motion-reduce:opacity-100 md:grid-cols-[1fr_auto_1fr_auto_1fr]"
              style={{ animationDelay: `${(rowIndex + 1) * 120}ms` }}
            >
              {row.map((item, index) => (
                <div key={item.title} className="contents">
                  <ProductCard {...item} />
                  {index < row.length - 1 && (
                   <>
                   <div className="flex items-center justify-center py-[1vw] text-black md:hidden">
                     <LongArrowRightIcon className="h-[3.5vw] w-[3.5vw] rotate-90 text-black" />
                   </div>
                   <div className="hidden items-center justify-center text-black md:flex">
                     <LongArrowRightIcon className="h-[1.5vw] w-[1.5vw] text-black" />
                   </div>
                 </>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

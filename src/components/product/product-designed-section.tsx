const linePaths = [
  "M0.699219 0.271484C22.5874 56.6432 100.049 169.387 234.788 169.387C369.527 169.387 414.809 169.387 431.321 169.387",
  "M0.699219 338.271C22.5874 281.9 100.049 169.156 234.788 169.156C369.527 169.156 415.5 169.156 432.012 169.156",
  "M0.699219 64.3235C25.8131 99.3446 107.468 169.387 233.175 169.387C358.882 169.387 412.428 169.387 423.487 169.387",
  "M0.699219 274.219C25.8131 239.198 107.468 169.156 233.175 169.156C358.882 169.156 412.428 169.156 423.487 169.156",
  "M0.699219 117.316C44.0148 140.587 107.375 169.617 245.617 169.617C383.858 169.617 426.866 169.617 431.09 169.617",
  "M0.699219 221.227C44.0148 197.956 107.375 168.926 245.617 168.926C383.858 168.926 426.866 168.926 431.09 168.926",
  "M0.699219 169.387H419.801",
];

export default function ProductDesignedSection() {
  return (
    <section className="relative bg-[#f4f5f2] px-6 py-[clamp(96px,14vw,190px)] text-[#0d0f0f] md:px-[10vw]">
      <div className="mx-auto grid w-full items-center gap-[clamp(48px,7vw,108px)] lg:grid-cols-[0.95fr_0.9fr]">
        <div>
          <h2 className="product-reveal lg:max-w-[45vw] animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[7.8vw] md:text-[5vw] lg:text-[3.5vw] font-medium leading-[0.96] tracking-[-0.055em] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100">
            Finance should feel
            <br />
            designed, not assembled
          </h2>
          <p
            className="product-reveal mt-8 lg:max-w-[50vw] animate-[product-copy-rise_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[4vw] md:text-[1.8vw] lg:text-[1.4vw] font-normal leading-[1.45] tracking-[-0.035em] text-[#707780] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100"
            style={{ animationDelay: "160ms" }}
          >
            A product is more than a contract. It is a story, a basket, a valuation
           
            method, a liquidity path, and a trust surface. Alloco makes these
            layers feel like one coherent experience.
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <svg
            viewBox="0 0 438 339"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="product-designed-lines h-auto w-full overflow-visible"
          >
            {linePaths.map((path, index) => (
              <path
                key={path}
                d={path}
                pathLength={1}
                stroke={`url(#product-line-gradient-${index})`}
                strokeWidth="1.5"
                strokeDasharray={1}
                strokeDashoffset={1}
                className="product-reveal animate-[product-line-draw_1050ms_cubic-bezier(0.16,1,0.3,1)_forwards] motion-reduce:animate-none"
                style={{ animationDelay: `${220 + index * 90}ms` }}
              />
            ))}
            <circle
              cx="424.012"
              cy="168.271"
              r="13"
              fill="#9BFF36"
              className="product-reveal origin-center animate-[product-line-dot_520ms_cubic-bezier(0.16,1,0.3,1)_forwards] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100"
              style={{ animationDelay: "980ms" }}
            />
            <defs>
              <linearGradient id="product-line-gradient-0" x1="216.01" y1="0.271484" x2="216.01" y2="169.387" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-1" x1="216.356" y1="338.271" x2="216.356" y2="169.156" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-2" x1="212.093" y1="64.3235" x2="212.093" y2="169.387" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-3" x1="212.093" y1="274.219" x2="212.093" y2="169.156" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-4" x1="215.895" y1="117.316" x2="215.895" y2="169.617" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-5" x1="215.895" y1="221.227" x2="215.895" y2="168.926" gradientUnits="userSpaceOnUse">
                <stop offset="0.326923" />
                <stop offset="1" stopColor="#9BFF36" />
              </linearGradient>
              <linearGradient id="product-line-gradient-6" x1="-3.90858" y1="169.387" x2="339.39" y2="169.387" gradientUnits="userSpaceOnUse">
                <stop />
                <stop offset="0.576951" stopColor="#9BFF36" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
}

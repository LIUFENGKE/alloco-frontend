import { ArrowRight } from "lucide-react";

export default function ProductCreateSection() {
  return (
    <section className="relative overflow-hidden bg-[#f4f5f2] px-6 py-[clamp(92px,13vw,176px)] text-[#0d0f0f] md:px-[10vw]">
      <div className="mx-auto flex w-full  flex-col items-center">
        <div className="group relative h-[clamp(310px,39vw,560px)] w-full">
          <span className="product-reveal absolute left-[72%] top-[20%] block h-auto w-[80%] 
          max-w-none -translate-x-1/2 animate-[product-etp-device_950ms_cubic-bezier(0.16,1,0.3,1)_forwards] 
          opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 
          2xl:left-[58%] lg:top-[4%] lg:w-[76%] 
         lg:left-[60%]
          md:left-[66%] md:top-[4%] md:w-[76%] 
          md:max-w-[68vw] lg:max-w-[52vw] 2xl:max-w-[40vw]">
            <img
              src="/images/products/etp.svg"
              alt=""
              width={737}
              height={604}
              className="h-auto w-full origin-bottom-left object-contain transition-transform duration-500 ease-out group-hover:rotate-[2.5deg] motion-reduce:transition-none"
            />
          </span>
          <span
            className="product-reveal absolute left-[-4%] top-[38%] block h-auto w-[65%] 
            max-w-none animate-[product-stock-card_900ms_cubic-bezier(0.16,1,0.3,1)_forwards] 
            opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 
            md:left-[4%] md:top-[35%] md:w-[48%] 
            lg:left-[4.5%]
            2xl:left-[7%] lg:top-[35%] lg:w-[44%] 2xl:w-[48%] 
            md:max-w-[58vw] lg:max-w-[40vw] 2xl:max-w-[32vw]"
            style={{ animationDelay: "180ms" }}
          >
            <img
              src="/images/products/stock.svg"
              alt=""
              width={433}
              height={347}
              className="h-auto w-full origin-bottom-right object-contain 
              transition-transform duration-500 ease-out group-hover:-rotate-[2.5deg] 
              motion-reduce:transition-none"
            />
          </span>
        </div>

        <div className="mt-[18vw] sm:mt-[28vw] md:mt-[6vw] lg:mt-[2vw] 2xl:mt-[8vw] flex flex-col items-center text-center">
          <h2 className="product-reveal animate-[product-copy-rise_820ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[12vw] md:text-[4.2vw] lg:text-[3.8vw] font-normal leading-none tracking-[-0.07em] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100">
            Start Creating My ETP
          </h2>
          <a
            href="https://app.allocofi.com"
            target="_blank"
            rel="noreferrer"
            className="group product-reveal mt-[8vw] md:mt-[2.5vw] inline-flex animate-[product-copy-rise_820ms_cubic-bezier(0.16,1,0.3,1)_forwards] items-center gap-2 rounded-full border border-black/10 bg-white md:px-[2.2vw] lg:px-[1.6vw] md:py-[1.5vw] lg:py-[1vw] px-[5vw] py-[3.5vw] text-[3.5vw] md:text-[2.2vw] lg:text-[1.2vw] font-semibold text-black opacity-0 shadow-sm transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03]  hover:bg-white/35 hover:shadow-[0_14px_28px_rgba(0,0,0,0.16)] active:translate-y-0 active:scale-[0.98] motion-reduce:animate-none motion-reduce:opacity-100"
            style={{ animationDelay: "280ms" }}
          >
            Go to Dashboard
            <ArrowRight aria-hidden="true" className="h-[3.5vw] w-[3.5vw] transition-transform duration-300 ease-out group-hover:translate-x-1 md:h-[2vw] md:w-[2vw] lg:h-[1.1vw] lg:w-[1.1vw]" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </section>
  );
}

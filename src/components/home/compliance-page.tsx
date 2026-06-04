import type { CSSProperties } from "react";

const documents = [
  {
    title: "Prospectus",
    description: "Detailed Offering Information And Risk Factors.",
    icon: "/images/icon/risk.svg",
  },
  {
    title: "Risk Disclosures",
    description: "Material Risks, Assumptions, And Product Limitations.",
    icon: "/images/icon/asset.svg",
  },
  {
    title: "NAV Methodology",
    description: "Calculation Logic, Inputs, And Update Frequency.",
    icon: "/images/icon/engine.svg",
  },
  {
    title: "Custody Overview",
    description: "Safekeeping, Asset Segregation, And Operational Controls.",
    icon: "/images/icon/future.svg",
  },
];

function DocumentIcon({ icon }: { icon: string }) {
  const maskStyle: CSSProperties = {
    WebkitMaskImage: `url(${icon})`,
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "contain",
    maskImage: `url(${icon})`,
    maskPosition: "center",
    maskRepeat: "no-repeat",
    maskSize: "contain",
  };

  return (
    <div className="bg-[#FFFFFF14] px-[2vw] py-[2vw] rounded-[3vw]">
      <span
            aria-hidden="true"
            style={maskStyle}
            className="block h-[6vw] w-[6vw] md:h-[2.2vw] md:w-[2.2vw] shrink-0 bg-white transition-colors duration-300 group-hover:bg-[#9BFF36]"
          />
    </div>
    
  );
}

export default function CompliancePage() {
  return (
    <section data-reveal="section" className="flex min-h-screen items-center bg-black px-6 py-[clamp(4.5rem,7.5vw,7.25rem)] text-white md:px-[7vw]">
      <div className="mx-auto w-full">
        <h2 className="text-[10vw] md:text-[4.4vw] font-bold leading-[0.98] tracking-[-0.02rem]">
          <span className="block xl:whitespace-nowrap">Built for trust, structured for</span>
          <span className="block">compliance</span>
        </h2>

        <div className="mt-[clamp(3.7rem,5.2vw,5.35rem)] overflow-hidden rounded-[clamp(22px,2vw,28px)] border border-white/10 bg-white/[0.035] p-[3vw] shadow-[0_30px_62px_rgba(0,0,0,0.5)] md:border-white/10 md:bg-[#090909] md:p-0">
          {documents.map((document) => (
            <div
              key={document.title}
              data-reveal="card"
              className="group grid items-center gap-[2.6vw] rounded-[18px] border-b border-white/[0.07] px-[4vw] py-[5vw] transition-colors duration-300 last:border-b-0 hover:bg-white/[0.055] md:min-h-[clamp(95px,9.1vw,126px)] md:rounded-none md:border-[#191919] md:px-[clamp(20px,2.1vw,31px)] md:py-[clamp(20px,1.9vw,27px)] md:grid-cols-[minmax(280px,0.98fr)_minmax(350px,1.18fr)] md:gap-[clamp(35px,5vw,78px)] md:hover:bg-[#1D1D1D]"
            >
              <div className="flex items-center gap-[4vw] md:gap-[clamp(18px,2vw,26px)]">
                <DocumentIcon icon={document.icon} />
                <h3 className="text-[5vw] md:text-[1.5vw] font-semibold text-white">
                  {document.title}
                </h3>
              </div>

              <p className="pl-[14vw] text-[4vw] md:text-[1vw] font-medium tracking-[-0.012em] text-white/60 md:pl-0 group-hover:text-white">
                {document.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

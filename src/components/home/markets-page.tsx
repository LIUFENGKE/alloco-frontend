import Image from "next/image";

const benefits = [
  {
    title: "Idea to product",
    description: "Build a product from a real world theme.",
    icon: "/images/icon/idea.svg",
  },
  {
    title: "Clear trust",
    description: "Use visible pricing, holdings, and rules.",
    icon: "/images/icon/trust.svg",
  },
  {
    title: "Simple access",
    description: "Make complex markets feel easy to use.",
    icon: "/images/icon/acess.svg",
  },
];

export default function MarketsPage() {
  return (
    <section
      id="products-list"
      className="flex min-h-screen bg-white px-6 py-[20vw] text-[#0b0b0d]  md:px-[7vw]"
    >
      <div className="mx-auto flex w-full flex-col">
        <h2 data-reveal="section" className="text-[10vw] md:text-[4.6vw] font-medium leading-[1.06] tracking-[-0.08em]">
          <span className="block lg:whitespace-nowrap">Markets should be open to everyone</span>
        </h2>

        <p data-reveal="section" className="my-[5vw] md:mt-[clamp(2.35rem,4vw,3.5rem)] text-[4.5vw]  md:text-[1.5vw] font-normal leading-[1.52] tracking-[-0.04em] text-[#6E737A]">
          <span className="block">ETP made assets easier to invest in</span>
          <span className="block">Alloco makes ideas easier to launch</span>
          <span className="block">We help turn real world themes into clear market products</span>
        </p>

        <div className="mt-[3vw] md:mt-0 grid gap-5 md:grid-cols-3 md:gap-[clamp(18px,1.7vw,26px)]">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              data-reveal="card"
              className="group flex min-h-[200px] flex-col rounded-[clamp(22px,2vw,28px)] border border-[#e0e2de] bg-[#F6F7F4] p-[clamp(26px,2.35vw,35px)] transition-[box-shadow,border-color] duration-300 ease-out hover:border-[#d8dbd4] hover:shadow-[0_18px_32px_rgba(15,23,16,0.08)]"
            >
              <Image src={benefit.icon} alt="" width={44} height={44} className="h-[12vw] w-[12vw] md:h-[2.8vw] md:w-[2.8vw]" />

              <div className="mt-auto pt-[4vw] md:pt-10">
                <h3 className="text-[6vw] md:text-[clamp(1.45rem,1.8vw,1.7rem)] font-semibold tracking-[-0.05em]">
                  {benefit.title}
                </h3>
                <p className="mt-5 text-[clamp(1rem,1.15vw,1.13rem)] font-normal leading-snug tracking-[-0.025em] text-[#6E737A]">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

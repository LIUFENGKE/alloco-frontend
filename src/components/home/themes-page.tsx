import Image from "next/image";

const leftThemes = [
  {
    title: "Energy ETP",
    description:
      "Invest in the infrastructure powering the next generation of energy demand.",
    icon: "/images/icon/energy.svg",
  },
  {
    title: "Compute ETP",
    description:
      "Exposure to the core infrastructure behind AI: chips, data centers, and cloud compute.",
    icon: "/images/icon/compute.svg",
  },
];

const rightThemes = [
  {
    title: "Housing ETP",
    description:
      "Access the real estate and housing value chain through a structured onchain product.",
    icon: "/images/icon/house.svg",
  },
  {
    title: "Longevity ETP",
    description:
      "Invest in the future of health, biotech, and longer human lifespans.",
    icon: "/images/icon/leaf.svg",
  },
  {
    title: "Your Idea",
    description:
      "Turn any market insight into a compliant, investable onchain ETP.",
    icon: "/images/icon/trend.svg",
  },
];

type ThemeCardProps = {
  description: string;
  icon: string;
  large?: boolean;
  title: string;
};

function ThemeCard({ description, icon, large = false, title }: ThemeCardProps) {
  return (
    <article
      data-reveal="card"
      className={`flex flex-col rounded-[clamp(18px,1.45vw,22px)] border border-[#e0e2de] bg-[#f7f8f5] p-[clamp(20px,1.8vw,27px)] transition-[box-shadow,border-color] duration-300 ease-out hover:border-[#d8dbd4] hover:shadow-[0_16px_28px_rgba(15,23,16,0.08)] ${
        large ? "md:min-h-[clamp(228px,19.5vw,260px)]" : "md:min-h-[clamp(152px,13vw,176px)]"
      }`}
    >
      <Image src={icon} alt="" width={578} height={36} className="w-[9vw] h-[9vw] md:h-[2vw] md:w-[2vw] object-cover object-left" />

      <div className={large ? "mt-auto pt-[3.5vw] md:pt-10" : "mt-auto pt-[3.5vw] md:pt-6"}>
        <h3 className="text-[6.5vw] md:text-[1.5vw] font-medium tracking-[-0.045em]">{title}</h3>
        <p className="mt-[0.8vw] md:mt-2 text-[3.8vw] md:text-[1.08vw] font-light leading-[1.27] tracking-[0.055em] text-[#16171a]">
          {description}
        </p>
      </div>
    </article>
  );
}

export default function ThemesPage() {
  return (
    <section
      id="themes"
      className="-mt-px bg-white px-6  text-[#111111] pt-[16vw] pb-[8vw]  md:py-[8vw] md:px-[7vw]"
    >
      <div className="mx-auto w-full">
        <h2 data-reveal="section" className="text-[10vw] md:text-[5vw] font-medium leading-none tracking-[-0.065em]">
          Start with real <em className="md:font-bold italic">themes</em>
        </h2>

        <div className="mt-[5vw] md:mt-[2vw] grid gap-[clamp(14px,1.1vw,18px)] md:grid-cols-2">
          <div className="grid gap-[3vw] md:gap-[clamp(14px,1.1vw,18px)]">
            {leftThemes.map((theme) => (
              <ThemeCard key={theme.title} {...theme} large />
            ))}
          </div>

          <div className="grid gap-[3vw] md:gap-[clamp(14px,1.1vw,18px)]">
            {rightThemes.map((theme) => (
              <ThemeCard key={theme.title} {...theme} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AppFooter() {
  const pathname = usePathname();

  if (pathname === "/product") {
    return null;
  }

  if (pathname === "/resources") {
    return (
      <footer className="border-t border-[#e6e8e4] bg-[#f7f8f5] px-5 py-7 text-[4vw] md:text-[0.8vw] text-[#8a928b] md:px-[4vw]">
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; 2026 Alloco Limited</span>
          <span>Resources for product education, market insight, and legal documentation.</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="flex min-h-[clamp(236px,22vw,316px)] items-end bg-black px-8 pb-[clamp(30px,3vw,42px)] pt-16 text-white/70 md:px-[7vw]">
      <div className="mx-auto flex w-full flex-col gap-9 md:flex-row sm:items-center sm:justify-between">
        <div className="flex justify-between md:justify-start items-center gap-[clamp(20px,2vw,27px)]">
          <Link href="/" aria-label="Alloco home" className="transition-opacity duration-300 hover:opacity-75">
            <Image
              src="/logo-text.svg"
              alt="Alloco"
              width={163}
              height={48}
              className="h-[10vw] md:h-[clamp(39px,3.5vw,48px)] w-auto opacity-80"
            />
          </Link>

          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Alloco on X"
            className="transition-opacity duration-300 hover:opacity-75"
          >
            <Image
              src="/images/icon/x.svg"
              alt=""
              width={24}
              height={24}
              className="h-[6vw] md:h-[clamp(21px,1.7vw,24px)] w-auto opacity-75"
            />
          </a>
        </div>

        <nav
          aria-label="Legal links"
          className="flex flex-wrap items-center gap-x-[clamp(20px,2vw,28px)] gap-y-6 text-[4vw] tracking-[-0.01em] md:flex-nowrap md:gap-y-3 md:text-[clamp(0.8rem,1vw,0.9rem)]"
        >
          <Link href="/" className="text-[#FFFFFFD9] transition-colors duration-300 hover:text-white">
            Terms of Service
          </Link>
          <Link href="/" className="text-[#FFFFFFD9] transition-colors duration-300 hover:text-white">
            Privacy Policy
          </Link>
          <span className="basis-full text-[#FFFFFF73] md:basis-auto">&copy; 2026 Alloco</span>
        </nav>
      </div>
    </footer>
  );
}

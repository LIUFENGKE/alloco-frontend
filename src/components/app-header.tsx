"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ChevronRight, Menu, X } from "lucide-react";

const FLOAT_SCROLL_Y = 56;
const REST_SCROLL_Y = 18;

const navigation = [
  { label: "Products", href: "/product" },
  { label: "Resources", href: "/resources" },
  // { label: "About", href: "/#about" },
];

export default function AppHeader() {
  const pathname = usePathname();
  const shellRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<boolean | null>(null);
  const [isFloating, setIsFloating] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useLayoutEffect(() => {
    const shell = shellRef.current;
    const menu = menuRef.current;
    if (!shell || !menu) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timeline: gsap.core.Timeline | undefined;
    let animationFrame = 0;
    const initialFloating = window.scrollY > FLOAT_SCROLL_Y;
    const initialBackground = initialFloating ? "#f0f5f7" : "transparent";

    gsap.set(shell, {
      background: initialBackground,
      backgroundColor: initialBackground,
    });

    const valuesFor = (floating: boolean) => {
      const desktop = window.innerWidth >= 1024;

      if (floating) {
        return {
          top: desktop ? "max(20px, 1.3889vw)" : "12px",
          width: desktop ? "min(calc(100% - 48px), 1130px)" : "calc(100% - 24px)",
          height: desktop ? "clamp(66px, 4.8611vw, 72px)" : "64px",
          borderRadius: desktop ? "17px" : "14px",
        };
      }

      return {
        top: "0px",
        width: "100%",
        height: desktop ? "max(80px, 5.5556vw)" : "72px",
        borderRadius: "0px",
      };
    };

    const renderHeader = (floating: boolean, immediate = false, force = false) => {
      if (floatingRef.current === floating && !force) {
        return;
      }
      setIsFloating(floating);

      floatingRef.current = floating;
      timeline?.kill();

      const shape = valuesFor(floating);
      const duration = immediate || reducedMotion ? 0 : 0.62;
      timeline = gsap.timeline({
        defaults: { duration, ease: "power3.inOut", overwrite: "auto" },
      });

      timeline
        .to(
          shell,
          {
            ...shape,
            background: floating ? "#f0f5f7" : "transparent",
            backgroundColor: floating ? "#f0f5f7" : "transparent",
            boxShadow: floating ? "0 14px 40px rgba(0, 0, 0, 0.16)" : "0 0 0 rgba(0, 0, 0, 0)",
          },
          0,
        ).to(menu, { color: floating ? "#53585a" : "#b8b8b8" }, 0);

    };

    const syncHeader = () => renderHeader(window.scrollY > FLOAT_SCROLL_Y, true, true);

    syncHeader();
    const restoredScrollFrame = window.requestAnimationFrame(syncHeader);
    const restoredScrollTimer = window.setTimeout(syncHeader, 120);

    const handleScroll = () => {
      if (animationFrame) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;

        if (window.scrollY > FLOAT_SCROLL_Y) {
          renderHeader(true);
        } else if (window.scrollY < REST_SCROLL_Y) {
          renderHeader(false);
        }
      });
    };

    const handleResize = () => renderHeader(floatingRef.current ?? false, true, true);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("pageshow", syncHeader);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pageshow", syncHeader);
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(restoredScrollFrame);
      window.clearTimeout(restoredScrollTimer);
      timeline?.kill();
    };
  }, [pathname]);

  return (
    <>
      <header
        ref={shellRef}
        className="fixed left-1/2 top-0 z-50 h-[72px] w-full -translate-x-1/2 bg-transparent lg:h-[max(80px,5.5556vw)]"
      >
        <nav
          aria-label="Main navigation"
          className="grid h-full grid-cols-[1fr_auto] items-center px-5 lg:grid-cols-[1fr_auto_1fr] lg:px-[max(38px,3.1944vw)]"
        >
          <Link href="/" aria-label="Alloco home" className="relative block h-8 w-[110px] shrink-0">
            <Image
              src="/logo-text.svg"
              alt=""
              width={163}
              height={48}
              priority
              className={`absolute left-0 top-0 h-8 w-auto object-contain transition-[filter] duration-300 ${
                isFloating ? "brightness-0" : ""
              }`}
            />
          </Link>

          <div
            ref={menuRef}
            className="hidden items-center justify-center gap-[clamp(40px,4.4vw,54px)] text-[clamp(14px,1vw,15px)] lg:flex"
          >
              {navigation.map((item) => {
                const isActive = item.href === pathname;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`group relative py-3 transition-all duration-300 hover:-translate-y-[2px] ${
                      isFloating ? "text-[#111111]/60 hover:text-black" : "hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`pointer-events-none absolute inset-x-0 bottom-1 h-px origin-center bg-current transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="https://app.allocofi.com"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center rounded-[6vw] xs:rounded-[10px] xs:border xs:px-[clamp(16px,1.6vw,20px)] px-[4vw] py-[2vw] md:py-[0.8vw] 2xl:py-[clamp(12px,1vw,14px)]  font-medium transition-all duration-300 ease-out hover:-translate-y-[2px] hover:scale-[1.03] active:translate-y-0 active:scale-[0.98] lg:font-normal ${
                isFloating
                  ? " text-[3.5vw] xs:text-[2vw] md:text-sm border-black bg-black text-white  hover:bg-black/90"
                  : "text-[3.5vw] xs:text-[2vw] md:text-sm md:border-white/40 bg-black md:bg-transparent text-white hover:border-white/70 hover:bg-white/0.035"
              }`}
            >
              Launch App
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
                isFloating ? "text-black" : "text-white"
              }`}
            >
              <Menu aria-hidden="true" className="h-6 w-6" strokeWidth={2} />
            </button>
          </div>
        </nav>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black px-6 py-5 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Alloco home" onClick={() => setIsMenuOpen(false)} className="block h-10">
              <Image
                src="/logo-text.svg"
                alt=""
                width={163}
                height={48}
                priority
                className="h-10 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="https://app.allocofi.com"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center rounded-full bg-white px-[6vw] py-[2vw] text-[4vw] sm:text-[2vw] font-semibold text-black"
              >
                Launch App
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center text-white"
              >
                <X aria-hidden="true" className="h-[6vw] w-[6vw]" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between py-4 text-[6vw] sm:text-[4vw] font-normal tracking-[-0.02em]"
              >
                {item.label}
                <ChevronRight aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect } from "react";

export default function ProductRevealController() {
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(".product-reveal"));
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("product-reveal-active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("product-reveal-active");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -16% 0px",
        threshold: 0.18,
      },
    );

    revealItems.forEach((item) => {
      item.classList.remove("product-reveal-active");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}

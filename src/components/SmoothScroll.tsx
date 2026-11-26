"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";

const HEADER_OFFSET = 72;

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      smoothWheel: true,
    });

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.classList.contains("skipLink")) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, { offset: -HEADER_OFFSET, duration: 1.1 });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}

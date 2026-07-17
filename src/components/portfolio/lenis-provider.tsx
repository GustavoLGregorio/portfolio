"use client";

import Lenis from "lenis";
import * as React from "react";

type LenisRef = React.MutableRefObject<Lenis | null>;

const LenisContext = React.createContext<LenisRef | null>(null);

// Stable no-op ref returned when used outside the provider.
const noopRef: LenisRef = { current: null };

/**
 * Smooth-scroll provider built on Lenis (darkroomengineering/lenis).
 * Creates a single instance, drives its rAF loop, and exposes it via context
 * so any descendant can call `lenis.scrollTo(target, opts)` (used by the tech
 * carousel and anchor links).
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: 1.15,
      // easeOutQuint — a calm, decelerating glide.
      easing: (t: number) => 1 - Math.pow(1 - t, 5),
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      // Let Lenis intercept in-page anchor links (#sobre, #projetos, ...).
      anchors: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
  );
}

/** Access the active Lenis instance (for `scrollTo`). */
export function useLenis(): LenisRef {
  return React.useContext(LenisContext) ?? noopRef;
}

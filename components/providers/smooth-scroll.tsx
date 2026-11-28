"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Smooth scrolling with Lenis. When the user prefers reduced motion, Lenis
 * is never started and the browser's native scroll is used.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const start = () => {
      lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -64 } });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    const sync = () => (query.matches ? stop() : start());

    if (!query.matches) start();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <>{children}</>;
}

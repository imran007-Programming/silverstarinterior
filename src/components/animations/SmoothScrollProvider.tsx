"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement) => void;
  scrollProgress: number;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  scrollProgress: 0,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      anchors: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ({ progress }) => {
      setScrollProgress(progress);
    });

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  function scrollTo(target: string | number | HTMLElement) {
    lenisRef.current?.scrollTo(target, {
      duration: 2.2,
      easing: (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    });
  }

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, scrollProgress }}>
      {/* Lenis-synced top reading progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-brand via-brand-light to-brand transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      {children}
    </SmoothScrollContext.Provider>
  );
}

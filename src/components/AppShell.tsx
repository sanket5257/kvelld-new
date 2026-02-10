"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Preloader from "./Preloader";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number>(0);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderComplete(true);
    window.dispatchEvent(new CustomEvent("preloader:complete"));
  }, []);

  // Initialize Lenis after preloader is done
  useEffect(() => {
    if (!preloaderComplete) return;

    const lenis = new Lenis();
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafRef.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [preloaderComplete]);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      {children}
    </>
  );
}

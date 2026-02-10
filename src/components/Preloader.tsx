"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const brandRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Skip animation for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (containerRef.current) containerRef.current.style.display = "none";
      onComplete();
      return;
    }

    // Lock scroll
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (containerRef.current) containerRef.current.style.display = "none";
          document.body.style.overflow = "";
          onComplete();
        },
      });

      const cols = columnsRef.current.filter(Boolean) as HTMLDivElement[];

      // Phase 1: Column Fill (0s → 1.15s)
      tl.to(cols, {
        scaleY: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: "power4.inOut",
      });

      // Phase 2: Counter (overlaps — starts at 0.6s)
      const counterObj = { value: 0 };
      tl.to(
        counterRef.current,
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0.6
      );
      tl.to(
        counterObj,
        {
          value: 100,
          duration: 1.4,
          ease: "power2.in",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = Math.round(
                counterObj.value
              ).toString();
            }
          },
        },
        0.6
      );

      // Phase 3: Brand Reveal (2.0s)
      // Counter slides up + fades
      tl.to(
        counterRef.current,
        {
          y: -40,
          opacity: 0,
          duration: 0.35,
          ease: "power3.in",
        },
        2.0
      );
      // Brand animates in
      tl.fromTo(
        brandRef.current,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          opacity: 0,
          y: 20,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "expo.out",
        },
        2.1
      );

      // Phase 4: Brief Hold (2.65s → 2.8s) — implicit in timeline gap

      // Phase 5: Exit (2.8s → 3.5s)
      // Brand scales up + fades
      tl.to(
        brandRef.current,
        {
          scale: 1.15,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
        },
        2.8
      );
      // Columns slide up off-screen, staggered right-to-left
      tl.to(
        [...cols].reverse(),
        {
          yPercent: -100,
          duration: 0.55,
          stagger: 0.08,
          ease: "power4.inOut",
        },
        2.9
      );
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  const columnColors = ["#000", "#0a0a0a", "#000", "#0a0a0a"];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] pointer-events-none"
    >
      {/* 4 Columns */}
      <div className="absolute inset-0 flex">
        {columnColors.map((color, i) => (
          <div key={i} className="relative flex-1">
            <div
              ref={(el) => {
                columnsRef.current[i] = el;
              }}
              className="absolute inset-0 origin-bottom"
              style={{
                backgroundColor: color,
                transform: "scaleY(0)",
              }}
            />
            {/* Grid line between columns */}
            {i < 3 && (
              <div className="absolute right-0 top-0 bottom-0 w-px bg-white/5 z-10" />
            )}
          </div>
        ))}
      </div>

      {/* Counter + Brand centered overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <span
          ref={counterRef}
          className="font-sans font-extrabold text-white opacity-0 tabular-nums"
          style={{ fontSize: "clamp(48px, 8vw, 120px)" }}
        >
          0
        </span>
        <span
          ref={brandRef}
          className="absolute font-sans font-extrabold uppercase text-white opacity-0 tracking-[0.2em]"
          style={{ fontSize: "clamp(24px, 4vw, 56px)" }}
        >
          KVELL DYNAMICS
        </span>
      </div>
    </div>
  );
}

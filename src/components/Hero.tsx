"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const blobRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  // Blob animation (unchanged)
  useEffect(() => {
    if (!blobRef.current) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.to(blobRef.current, {
      x: 350,
      y: -150,
      scaleX: 1.5,
      scaleY: 0.8,
      rotation: 20,
      duration: 6,
      ease: "sine.inOut",
    })
      .to(blobRef.current, {
        x: -300,
        y: 100,
        scaleX: 0.7,
        scaleY: 1.4,
        rotation: -15,
        duration: 7,
        ease: "sine.inOut",
      })
      .to(blobRef.current, {
        x: 200,
        y: -60,
        scaleX: 1.3,
        scaleY: 1.1,
        rotation: 10,
        duration: 6,
        ease: "sine.inOut",
      });

    return () => { tl.kill(); };
  }, []);

  // Hero entrance animations triggered after preloader
  useEffect(() => {
    // Set initial hidden state
    gsap.set(headingRef.current, { y: 80, opacity: 0 });
    gsap.set(taglineRef.current, { y: 40, opacity: 0 });
    gsap.set(bottomBarRef.current, { y: 20, opacity: 0 });

    function animateIn() {
      const tl = gsap.timeline();

      tl.to(headingRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "expo.out",
      })
        .to(
          taglineRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "expo.out",
          },
          "-=0.5"
        )
        .to(
          bottomBarRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "expo.out",
          },
          "-=0.4"
        );
    }

    window.addEventListener("preloader:complete", animateIn);
    return () => window.removeEventListener("preloader:complete", animateIn);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* SVG Grid Lines */}
      <div className="absolute inset-0 z-1 opacity-[0.07]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          {/* Vertical lines */}
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
          {/* Horizontal lines */}
          <line x1="0" y1="33%" x2="100%" y2="33%" stroke="white" strokeWidth="1" />
          <line x1="0" y1="66%" x2="100%" y2="66%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Blob clip container – keeps the glow pinned to the bottom half */}
      <div className="absolute z-5 inset-0 pointer-events-none overflow-hidden">
        <div
          ref={blobRef}
          className="absolute bottom-[-10%] left-[-10%] w-[120%] h-[80%] rounded-full blur-[140px] opacity-95"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,115,0,0.7) 0%, rgba(255,0,0,0.5) 35%, transparent 65%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-30 flex min-h-screen flex-col">
        {/* Hero Name */}
        <div ref={headingRef} className="mt-[15vw] md:mt-[5vw] px-1 md:px-2">
          <h1
            className="font-sans text-center font-extrabold uppercase text-white leading-[0.85] tracking-[-0.03em] whitespace-nowrap w-full"
            style={{ fontSize: "clamp(40px, 11.5vw, 230px)" }}
          >
            KVELL DYNAMICS
          </h1>
        </div>

        {/* Spacer + Bottom Content */}
        <div className="flex flex-1 z-40 relative flex-col justify-end px-6 pb-3 md:px-10 md:pb-4">
          {/* Tagline */}
          <div ref={taglineRef} className="mb-16 pl-4 md:mb-34 md:pl-46">
            <p
              className="font-sans font-semibold text-white leading-[1.15] tracking-[-0.01em]"
              style={{ fontSize: "clamp(28px, 3.2vw, 52px)" }}
            >
              Crafting Digital{" "}
              <span className="font-serif italic font-normal">Designs</span>{" "}
              that
             <br />
              Elevate SaaS &{" "}
              <span className="font-serif italic font-normal">AI</span>

              <span className="font-serif italic font-normal">Innovators</span>
            </p>
          </div>

          {/* Bottom Bar */}
          <div ref={bottomBarRef} className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-white/70">
              ©2025
            </span>
            <span className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-white/70">
              BASED IN UK
            </span>
            <span className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-white/70">
              DESIGNER
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

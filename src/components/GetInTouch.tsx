"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chatLabels = Array(6).fill("LET'S CHAT");

export default function GetInTouch() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.set(headingRef.current, { y: 80, opacity: 0 });
        gsap.to(headingRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }

      if (buttonRef.current) {
        gsap.set(buttonRef.current, { y: 40, opacity: 0, scale: 0.95 });
        gsap.to(buttonRef.current, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-[80vh] flex flex-col items-center justify-center "
    >
      {/* Background image from public — masked to fade in from top */}
      <div
        className="absolute inset-0 z-0"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 30%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 30%)",
        }}
      >
        <Image
          src="/img/service bg.svg"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Black-to-orange gradient overlay — blends with dark section above */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(60,10,0,0.95) 15%, rgba(180,40,0,0.85) 35%, rgba(255,100,0,0.8) 60%, rgba(255,130,30,0.75) 100%)",
        }}
      />

      {/* SVG Grid Lines */}
      <div className="absolute inset-0 z-[2] opacity-[0.07] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-sans font-extrabold leading-[0.85] tracking-[-0.04em] md:whitespace-nowrap text-white text-center px-4 md:px-2"
          style={{ fontSize: "clamp(50px, 13vw, 280px)" }}
        >
          Get in Touch
        </h2>

        {/* LET'S CHAT row */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 px-4 md:px-10 mt-8 mb-16 md:mb-24">
          {chatLabels.map((label, i) => (
            <span
              key={i}
              className={`font-sans text-[10px] md:text-[11px] font-semibold tracking-[0.15em] uppercase text-white/70 ${i > 2 ? "hidden md:inline" : ""}`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <a
          ref={buttonRef}
          href="#"
          className="group relative inline-flex items-center justify-center px-16 md:px-24 py-6 md:py-8 rounded-2xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {/* Button border glow */}
          <div className="absolute inset-0 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-sm" />
          {/* Button inner */}
          <div className="absolute inset-[3px] rounded-[13px] bg-gradient-to-b from-white/95 to-orange-50/90 shadow-lg" />
          {/* Button text */}
          <span
            className="relative z-10 font-sans font-semibold tracking-[-0.01em] text-orange-600"
            style={{ fontSize: "clamp(24px, 4vw, 48px)" }}
          >
            Book Discovery Call
          </span>
        </a>
      </div>
    </section>
  );
}

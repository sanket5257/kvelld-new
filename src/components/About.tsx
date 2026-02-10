"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const traits = ["FATHER", "COACH", "HIKER", "DESIGNER", "NOMAD"];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const traitsRef = useRef<HTMLDivElement>(null);
  const approachRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Photo scrolls up and scales from small to full
      if (photoRef.current) {
        gsap.set(photoRef.current, {
          y: 200,
          scale: 0.6,
          rotation: -3,
          opacity: 0,
        });
        gsap.to(photoRef.current, {
          y: 0,
          scale: 1,
          rotation: 2,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 10%",
            scrub: 0.8,
          },
        });
      }

      // Glow fades in
      if (glowRef.current) {
        gsap.set(glowRef.current, { opacity: 0 });
        gsap.to(glowRef.current, {
          opacity: 0.8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "top 10%",
            scrub: 0.8,
          },
        });
      }

      // Heading + traits fade out as approach section scrolls over
      if (headingWrapRef.current && approachRef.current) {
        gsap.to(headingWrapRef.current, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: approachRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 0.5,
          },
        });
      }
      if (traitsRef.current && approachRef.current) {
        gsap.to(traitsRef.current, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: approachRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 0.5,
          },
        });
      }

      // Approach text fades in
      if (approachRef.current) {
        gsap.set(approachRef.current, { y: 60, opacity: 0 });
        gsap.to(approachRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: approachRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 bg-black text-white">
      {/* SVG Grid Lines */}
      <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* "About Charlie" Heading — sticky, stays in place */}
        <div ref={headingWrapRef} className="sticky top-0 z-0 px-1 md:px-2 pt-28 md:pt-40 pb-6">
          <h2
            ref={headingRef}
            className="font-sans text-center font-extrabold leading-[0.85] tracking-[-0.04em] md:whitespace-nowrap text-white"
            style={{ fontSize: "clamp(50px, 13vw, 280px)" }}
          >
            About Charlie
          </h2>
        </div>

        {/* Traits Row — stays with heading */}
        <div ref={traitsRef} className="sticky top-[clamp(80px,14vw,280px)] z-0 flex flex-wrap items-center justify-between gap-2 px-4 pt-6 pb-0 md:px-10">
          {traits.map((trait) => (
            <span
              key={trait}
              className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.15em] uppercase text-white/50"
            >
              {trait}
            </span>
          ))}
        </div>

        {/* Scrolling content — only photo & description scroll over the heading */}
        <div className="relative z-10 ">
          {/* Photo + Glow Section */}
          <div className="relative flex justify-center items-end min-h-[70vh] md:min-h-[80vh] pb-0">
            {/* Glow under photo */}
            <div
              ref={glowRef}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full blur-[100px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
              }}
            />

            {/* Photo card */}
            <div
              ref={photoRef}
              className="relative w-[260px] md:w-[320px] rounded-xl overflow-hidden shadow-2xl border border-white/10 will-change-transform"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src="/img/me.avif"
                  alt="Charlie"
                  fill
                  className="object-cover object-center"
                  sizes="320px"
                />
              </div>
              {/* Name overlay */}
              <div className="bg-neutral-900/80 backdrop-blur-sm px-4 py-3">
                <p className="font-sans text-[14px] font-semibold text-white">
                  Charlie Osborne
                </p>
                <p className="font-sans text-[12px] text-white/50">
                  @charlieosborne.co
                </p>
              </div>
            </div>
          </div>

          {/* Approach Section */}
          <div ref={approachRef} className="grid grid-cols-1 md:grid-cols-4 pt-20 pb-28 md:pb-40">
            {/* Label */}
            <div className="pl-6 md:pl-10 pt-2 mb-6 md:mb-0">
              <span className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-white/60">
                Approach
              </span>
            </div>

            {/* Content — center column */}
            <div className="md:col-span-2 px-6 md:px-8">
              <h3
                className="font-sans font-bold leading-[1.1] tracking-[-0.02em] text-white mb-8"
                style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
              >
                Designing for
                <br />
                Impact and
                <br />
                <span className="font-serif italic font-normal">Clarity</span>
              </h3>

              <p className="font-sans text-[15px] md:text-[16px] text-white/60 leading-relaxed mb-6">
                I believe great design is more than aesthetics. It&apos;s about strategy, clarity, and
                growth. Every project I take on starts with a deep understanding of your brand&apos;s
                goals, audience, and positioning.
              </p>
              <p className="font-sans text-[15px] md:text-[16px] text-white/60 leading-relaxed">
                My approach blends strategy and execution, ensuring every design decision serves a
                purpose. Whether crafting a visual identity, a high-converting website, or a seamless
                user experience, I focus on creating work that not only looks great but drives real
                results.
              </p>
            </div>

            {/* Empty right column */}
            <div />
          </div>
        </div>
      </div>
    </section>
  );
}

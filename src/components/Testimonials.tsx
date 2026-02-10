"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Will Bruhn",
    role: "Co-Founder of GAM",
    company: "GAM",
    quote:
      '"This partnership has effectively redefined GAM\'s identity and product. Aligning them with our core values of scientific innovation and trustworthiness in the healthcare space."',
    image: "/img/me.avif",
    rotation: -3,
  },
  {
    name: "Olivia Parkes",
    role: "CEO of TheSystemsBoss",
    company: "TheSystemsBoss",
    quote:
      '"Charlie brought our brand to life with expert design and professionalism, helping us stand out and connect with clients. His work made a real impact, and I highly recommend him."',
    image: "/img/me.avif",
    rotation: 2,
  },
  {
    name: "Craig MacAlpine",
    role: "Director of Innovations",
    company: "Pharsalus",
    quote:
      '"Working with Charlie was a game-changer for our brand. His strategic approach and design expertise transformed our digital presence and helped us connect with our audience."',
    image: "/img/me.avif",
    rotation: -2,
  },
];

const subLabels = [
  "DON'T JUST TAKE MY WORD FOR IT",
  "KIND WORDS",
  "HAPPY CUSTOMERS",
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingWrapRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Each card animates in with stagger
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.set(card, { y: 100, opacity: 0, scale: 0.85 });
        gsap.to(card, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.15,
        });
      });

      // Heading fades out as cards scroll over
      if (headingWrapRef.current && cardsRef.current) {
        gsap.to(headingWrapRef.current, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 60%",
            end: "top 10%",
            scrub: 0.5,
          },
        });
      }
      if (labelsRef.current && cardsRef.current) {
        gsap.to(labelsRef.current, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 60%",
            end: "top 10%",
            scrub: 0.5,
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
        {/* "Testimonials" Heading — sticky */}
        <div ref={headingWrapRef} className="sticky top-0 z-0 px-1 md:px-2 pt-28 md:pt-40 pb-6">
          <h2
            className="font-sans text-center font-extrabold leading-[0.85] tracking-[-0.04em] md:whitespace-nowrap text-white"
            style={{ fontSize: "clamp(50px, 13vw, 280px)" }}
          >
            Testimonials
          </h2>
        </div>

        {/* Sub-labels row — sticky below heading */}
        <div
          ref={labelsRef}
          className="sticky top-[clamp(80px,14vw,280px)] z-0 flex flex-wrap items-center justify-between gap-2 px-4 pt-6 pb-0 md:px-10"
        >
          {subLabels.map((label) => (
            <span
              key={label}
              className="font-sans text-[9px] md:text-[11px] font-medium tracking-[0.15em] uppercase text-white/50"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div ref={cardsRef} className="relative z-10 pt-32 md:pt-48 pb-28 md:pb-40">
          {/* Top Row — 2 cards */}
          <div className="flex flex-col md:flex-row justify-center gap-16 md:gap-24 px-6 md:px-10">
            {testimonials.slice(0, 2).map((t, i) => (
              <div
                key={i}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="flex flex-col items-center text-center max-w-md"
              >
                {/* Photo card */}
                <div className="relative mb-6">
                  {/* Glow */}
                  <div
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[200px] h-[120px] rounded-full blur-[60px]"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, transparent 70%)",
                    }}
                  />
                  <div
                    className="relative w-[180px] md:w-[200px] rounded-xl overflow-hidden shadow-2xl border border-white/10"
                    style={{ transform: `rotate(${t.rotation}deg)` }}
                  >
                    <div className="relative aspect-[3/4]">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover object-center"
                        sizes="200px"
                      />
                    </div>
                    <div className="bg-neutral-900/80 backdrop-blur-sm px-3 py-2">
                      <p className="font-sans text-[13px] font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="font-sans text-[11px] text-white/50">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Company */}
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-[10px] text-white/60">✦</span>
                  <span className="font-sans text-[13px] font-semibold tracking-wide text-white">
                    {t.company}
                  </span>
                </div>

                {/* Quote */}
                <p className="font-serif italic text-[15px] md:text-[16px] text-white/70 leading-relaxed max-w-sm">
                  {t.quote}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row — 1 card centered */}
          <div className="flex justify-center px-6 md:px-10 mt-16 md:mt-24">
            <div
              ref={(el) => { cardRefs.current[2] = el; }}
              className="flex flex-col items-center text-center max-w-md"
            >
              {/* Photo card */}
              <div className="relative mb-6">
                {/* Glow */}
                <div
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[200px] h-[120px] rounded-full blur-[60px]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, transparent 70%)",
                  }}
                />
                <div
                  className="relative w-[180px] md:w-[200px] rounded-xl overflow-hidden shadow-2xl border border-white/10"
                  style={{ transform: `rotate(${testimonials[2].rotation}deg)` }}
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={testimonials[2].image}
                      alt={testimonials[2].name}
                      fill
                      className="object-cover object-center"
                      sizes="200px"
                    />
                  </div>
                  <div className="bg-neutral-900/80 backdrop-blur-sm px-3 py-2">
                    <p className="font-sans text-[13px] font-semibold text-white">
                      {testimonials[2].name}
                    </p>
                    <p className="font-sans text-[11px] text-white/50">
                      {testimonials[2].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Company */}
              <div className="flex items-center gap-1.5 mb-4">
                <span className="text-[10px] text-white/60">✦</span>
                <span className="font-sans text-[13px] font-semibold tracking-wide text-white">
                  {testimonials[2].company}
                </span>
              </div>

              {/* Quote */}
              <p className="font-serif italic text-[15px] md:text-[16px] text-white/70 leading-relaxed max-w-sm">
                {testimonials[2].quote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  // Row 1                                                   col1=UP  col2=DOWN  col3=UP
  { src: "/img/project1.avif", alt: "GAM - Healthcare Platform",        cardY: -40,  imgY: -20,  rotateFrom: -1, rotateTo: 0 },
  { src: "/img/project2.avif", alt: "TheSystemsBoss - SaaS Platform",   cardY: 50,   imgY: 25,   rotateFrom: 1,  rotateTo: 0 },
  { src: "/img/project3.avif", alt: "Pharsalus - Consultancy Dashboard", cardY: -30,  imgY: -15,  rotateFrom: -1, rotateTo: 0 },
  // Row 2
  { src: "/img/project2.avif", alt: "TheSystemsBoss - Mobile View",     cardY: -50,  imgY: -25,  rotateFrom: 1,  rotateTo: 0 },
  { src: "/img/project3.avif", alt: "Pharsalus - Analytics View",        cardY: 60,   imgY: 30,   rotateFrom: -1, rotateTo: 0 },
  { src: "/img/project1.avif", alt: "GAM - Dashboard View",             cardY: -35,  imgY: -18,  rotateFrom: 1,  rotateTo: 0 },
  // Row 3
  { src: "/img/project3.avif", alt: "Pharsalus - Brand Identity",        cardY: -45,  imgY: -22,  rotateFrom: -1, rotateTo: 0 },
  { src: "/img/project1.avif", alt: "GAM - Product Design",             cardY: 40,   imgY: 20,   rotateFrom: 1,  rotateTo: 0 },
  { src: "/img/project2.avif", alt: "TheSystemsBoss - Dashboard",       cardY: -25,  imgY: -12,  rotateFrom: -1, rotateTo: 0 },
];

export default function ProjectGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageInnerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isMobile } = context.conditions!;
          const speedMultiplier = isMobile ? 0.5 : 1;

          // Animate each card with unique y-offset + scale down
          cardRefs.current.forEach((card, i) => {
            if (!card) return;
            const item = galleryItems[i];

            gsap.set(card, { willChange: "transform" });
            gsap.to(card, {
              y: item.cardY * speedMultiplier,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.1,
              },
            });
          });

          // Parallax + rotate on inner images
          imageInnerRefs.current.forEach((el, i) => {
            if (!el) return;
            const item = galleryItems[i];

            gsap.set(el, {
              rotate: item.rotateFrom,
              willChange: "transform",
            });

            gsap.to(el, {
              y: item.imgY * speedMultiplier,
              rotate: item.rotateTo,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          });
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-20   py-20 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryItems.map((item, i) => (
          <div
            key={i}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="relative overflow-hidden rounded-2xl aspect-4/3 origin-top will-change-transform"
          >
            <div
              ref={(el) => {
                imageInnerRefs.current[i] = el;
              }}
              className="absolute -inset-[10%]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

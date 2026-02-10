"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const blurLayers = [
  { blur: 2, top: "0%", opacity: 0.3 },
  { blur: 4, top: "15%", opacity: 0.4 },
  { blur: 8, top: "30%", opacity: 0.5 },
  { blur: 16, top: "45%", opacity: 0.6 },
  { blur: 32, top: "60%", opacity: 0.8 },
  { blur: 64, top: "75%", opacity: 1 },
];

export default function BottomDock() {
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dockRef.current) return;

    gsap.set(dockRef.current, { opacity: 0, y: 30 });

    gsap.to(dockRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: dockRef.current,
        start: "top bottom",
        toggleActions: "play none none reverse",
      },
      delay: 0.5,
    });
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none h-60" ref={dockRef}>
      {blurLayers.map((layer, i) => (
        <div
          key={i}
          className="absolute inset-x-0 bottom-0"
          style={{
            top: layer.top,
            backdropFilter: `blur(${layer.blur}px) saturate(1.3)`,
            WebkitBackdropFilter: `blur(${layer.blur}px) saturate(1.3)`,
            opacity: layer.opacity,
            maskImage: `linear-gradient(to bottom, transparent, black)`,
            WebkitMaskImage: `linear-gradient(to bottom, transparent, black)`,
          }}
        />
      ))}
    </div>
  );
}

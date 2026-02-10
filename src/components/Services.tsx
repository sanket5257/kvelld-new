"use client";

import { useState, useRef } from "react";
import Image from "next/image";

const services = [
  {
    number: "01",
    name: "Strategy",
    description: "Research-driven brand & product strategy that aligns business goals with user needs.",
    image: "/img/project1.avif",
  },
  {
    number: "02",
    name: "Brand Identity",
    description: "Distinctive visual systems that communicate your brand's core values and personality.",
    image: "/img/project2.avif",
  },
  {
    number: "03",
    name: "Web Design",
    description: "Pixel-perfect interfaces crafted for conversion, clarity, and memorable experiences.",
    image: "/img/project3.avif",
  },
  {
    number: "04",
    name: "Web Development",
    description: "High-performance, responsive builds using modern frameworks and best practices.",
    image: "/img/project1.avif",
  },
  {
    number: "05",
    name: "Web Apps",
    description: "Scalable web applications with seamless UX, built for speed and reliability.",
    image: "/img/project2.avif",
  },
  {
    number: "06",
    name: "UX/UI",
    description: "User-centered design systems that simplify complexity and delight at every touchpoint.",
    image: "/img/project3.avif",
  },
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    imageRef.current.style.left = `${x}px`;
    imageRef.current.style.top = `${y}px`;
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-black text-white"
      onMouseMove={handleMouseMove}
    >
      {/* Service BG SVG at top — fades from transparent into section */}
      <div
        className="absolute inset-x-0 -top-[100vh] h-[calc(100%+100vh)] z-10 pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 10%, black 40%, black 85%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 10%, black 40%, black 85%, transparent 100%)",
        }}
      >
        <Image
          src="/img/service bg.svg"
          alt=""
          fill
          className="object-cover object-center rotate-180"
        />
      </div>

      {/* Orange gradient glow at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] rounded-full blur-[120px] opacity-60 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,115,0,0.5) 0%, rgba(255,60,0,0.3) 30%, transparent 70%)",
        }}
      />

      {/* SVG Grid Lines — matching Hero pattern */}
      <div className="absolute inset-0 z-[2] opacity-[0.07] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Services Heading */}
        <div className="px-6 pt-32 pb-20 md:px-10 md:pt-44 md:pb-28">
          <h2
            className="font-sans text-center font-extrabold leading-[0.85] tracking-[-0.04em] md:whitespace-nowrap text-white"
            style={{ fontSize: "clamp(40px, 11.5vw, 230px)" }}
          >
            Services
          </h2>
        </div>

        {/* Service Rows */}
        <div className="border-t border-white/10">
          {services.map((service, i) => (
            <div
              key={service.number}
              className="group border-b border-white/10 transition-colors duration-300 hover:bg-white/[0.03] cursor-pointer"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Grid aligned to 25/50/75 positions */}
              <div className="grid grid-cols-1 md:grid-cols-4 items-center py-6 md:py-8 gap-2 md:gap-0">
                {/* Column 1: Number */}
                <div className="pl-6 md:pl-10">
                  <span className="font-sans text-[12px] md:text-[14px] font-medium tracking-[0.1em] text-white/40">
                    ({service.number})
                  </span>
                </div>

                {/* Column 2: Service Name */}
                <div className="pl-6 md:pl-0">
                  <h3
                    className="font-sans font-bold tracking-[-0.02em] text-white group-hover:text-white/80 transition-colors"
                    style={{ fontSize: "clamp(20px, 3vw, 48px)" }}
                  >
                    {service.name}
                  </h3>
                </div>

                {/* Column 3–4: Description */}
                <div className="md:col-span-2 pl-6 pr-6 md:pl-0 md:pr-10">
                  <p className="font-sans text-[13px] md:text-[15px] text-white/40 leading-relaxed max-w-md">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom spacing */}
        <div className="h-20 md:h-32" />
      </div>

      {/* Hover Image — follows cursor */}
      <div
        ref={imageRef}
        className="absolute z-20 w-[280px] h-[200px] md:w-[360px] md:h-[260px] rounded-xl overflow-hidden pointer-events-none transition-opacity duration-300"
        style={{
          opacity: hoveredIndex !== null ? 1 : 0,
          transform: "translate(-50%, -50%)",
        }}
      >
        {hoveredIndex !== null && (
          <Image
            src={services[hoveredIndex].image}
            alt={services[hoveredIndex].name}
            fill
            className="object-cover object-center"
            sizes="360px"
          />
        )}
      </div>
    </section>
  );
}

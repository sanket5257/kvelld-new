"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const navItems = ["WORK", "SERVICES", "ABOUT", "TESTIMONIALS", "CONNECT"];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (delta > 10 && currentY > 100) {
        setHidden(true);
        setMenuOpen(false);
      } else if (delta < -10) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.to(navRef.current, {
      y: hidden ? -100 : 0,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [hidden]);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-100 px-6 py-5 md:px-10 mix-blend-difference"
    >
      {/* Desktop nav */}
      <div className="hidden md:flex items-center flex-1 justify-between">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-white transition-opacity hover:opacity-70"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Mobile hamburger */}
      <div className="flex md:hidden items-center justify-between">
        <span className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-white">
          MENU
        </span>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-[5px] w-6"
          aria-label="Toggle menu"
        >
          <span className={`block h-[1.5px] w-full bg-white transition-transform duration-300 ${menuOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-full bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[1.5px] w-full bg-white transition-transform duration-300 ${menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-white transition-opacity hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

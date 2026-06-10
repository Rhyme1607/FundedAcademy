"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const AboutHero = () => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let request_id: number;

    const handleScroll = () => {
      request_id = requestAnimationFrame(() => {
        if (textRef.current) {
          const scrolled = window.scrollY;
          // Move text up faster than scroll (-0.5 factor) for distinct parallax
          // "Smoothly" handled by rAF
          textRef.current.style.transform = `translateY(${scrolled * -0.5}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(request_id);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image - Now relative to dictate height */}
      <div className="relative w-full">
        <Image
          src="/about/hero-bg.png"
          alt="Funded Academy Aurora Background"
          width={0}
          height={0}
          sizes="100vw"
          priority
          className="w-full h-auto block" // h-auto ensures intrinsic aspect ratio is maintained, showing full image.
        />

        {/* Dark Overlay for readability + Bottom Gradient Transition */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 w-full h-[15%] bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* FA Big Logo Overlay - As seen in design */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 opacity-30 pointer-events-none">
        {/* Visual approximation of the big FA background logo if needed */}
      </div>

      {/* Content - Absolute center regarding the image */}
      <div 
        ref={textRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 gap-2 md:gap-4 will-change-transform"
      >
        <div className="mb-2 md:mb-4">{/* Logo placeholder if needed */}</div>

        <Reveal animation="fade-up">
          <p className="text-[var(--olive-100)] text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest mb-1 md:mb-2">
            Bridging the gap between
          </p>
        </Reveal>
        <Reveal animation="fade-up" delay={100}>
          <h1 className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-[70px] font-bold leading-tight">
            Potential and Opportunity
          </h1>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutHero;

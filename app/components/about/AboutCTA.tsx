import Link from "next/link";
import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const AboutCTA = () => {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about/about-bg.jpg"
          alt="Background"
          fill
          className="object-cover"
          quality={100}
        />
        {/* Top Gradient Overlay for smooth transition from previous section */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#2246ba] to-transparent" />
      </div >

      {/* Content Container */}
      < div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-[124px] md:px-16 pt-20 pb-0 flex flex-col md:flex-row items-center md:items-end justify-between gap-10" >
        {/* Left Text Content */}
        < div className="flex-1 pb-20 md:pb-32 max-w-xl" >
          <Reveal animation="fade-up">
            <p className="text-white text-xl md:text-2xl leading-relaxed font-medium mb-10">
              Funded Academy stands for opportunity, integrity, and progress,
              building a world where skill is rewarded, growth is continuous,
              and every trader has a fair chance to succeed on their own merit.
            </p>
          </Reveal>

          <Reveal animation="fade-up" delay={200}>
            <Link
              href="/challenges"
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--olive-100)] text-black font-bold rounded-full hover:opacity-90 transition-all transform hover:scale-105"
            >
              Start Trading
            </Link>
          </Reveal>
        </div >

        {/* Right Image - Man with Laptop */}
        < div className="relative w-full md:w-[800px] flex justify-end" >
          <Reveal animation="slide-in-right" delay={300} className="w-full">
            <Image
              src="/about/laptop-man.png"
              alt="Trader working on laptop"
              width={0}
              height={0}
              sizes="100vw"
              className="w-full h-auto object-contain md:object-cover mask-image-b transform scale-110 origin-bottom-right"
            />
          </Reveal>
          {/* Optional: Add gradient fade at bottom if the image cuts off hard, or if it needs to blend into footer */}
          <div className="absolute left-0 right-0 bottom-0 h-20 bg-gradient-to-t from-[#1a2336] via-transparent to-transparent pointer-events-none md:hidden" />
        </div >
      </div >
    </section >
  );
};

export default AboutCTA;

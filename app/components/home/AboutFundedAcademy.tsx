import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function AboutFundedAcademy() {
  return (
    <section className="w-full flex flex-col items-center justify-center p-[20px] md:px-[123px] md:py-[80px] gap-[40px] md:gap-[80px] bg-[var(--extra-black)]">
      {/* Description text */}
      <Reveal animation="fade-up">
        <p className="font-semibold text-[16px] md:text-[21px] leading-[1.5] text-white text-center max-w-[786px]">
          Funded Academy was built for traders who want a fair and transparent
          path to success. Our programs focus on skill, consistency, and
          discipline, not deposits or luck. Every part of our process is
          designed to give traders the confidence and tools to perform at their
          best.
        </p>
      </Reveal>

      <div className="relative w-full max-w-[1190px] rounded-[16px] overflow-hidden p-[20px] md:p-[60px] flex flex-col gap-5 md:gap-[16px] mt-10">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/about-container-bg.png"
            alt="Background"
            fill
            className="object-cover select-none"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Top Row: Two Cards */}
        <div className="relative z-10 flex flex-col md:flex-row gap-5 md:gap-[16px] w-full">
          <Reveal animation="slide-in-left" className="flex-1">
            <div className="h-full bg-black/40 backdrop-blur-[30px] border border-white/10 p-[20px] md:p-[40px] rounded-[8px] flex flex-col gap-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] group">
              <h3 className="font-extrabold text-[18px] text-[#cfe400] transition-transform duration-500 group-hover:translate-x-1">
                Fair and Transparent Structure
              </h3>
              <p className="font-medium text-[14px] md:text-[16px] text-white leading-[1.5]">
                We keep our rules simple, realistic, and fair. From clear
                trading objectives to straightforward profit sharing, every
                trader knows exactly how progress is measured and rewarded.
              </p>
            </div>
          </Reveal>

          <Reveal animation="slide-in-right" className="flex-1">
            <div className="h-full bg-black/40 backdrop-blur-[30px] border border-white/10 p-[20px] md:p-[40px] rounded-[8px] flex flex-col gap-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] group">
              <h3 className="font-extrabold text-[18px] text-[#cfe400] transition-transform duration-500 group-hover:translate-x-1">
                Education and Growth
              </h3>
              <p className="font-medium text-[14px] md:text-[16px] text-white leading-[1.5]">
                We believe in continuous learning. Our educational resources,
                performance analytics, and expert insights help traders refine
                their skills and build long-term success.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: Large Card (MetaTrader 5) */}
        <div className="relative z-10 w-full">
          <Reveal animation="fade-up" delay={200}>
            <div className="w-full bg-black/40 backdrop-blur-[30px] border border-white/10 p-[20px] md:p-[40px] rounded-[8px] flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-0 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] group">
              <div className="flex flex-col gap-4 max-w-[500px]">
                <h3 className="font-extrabold text-[24px] md:text-[30px] text-[#cfe400]">
                  Powered by MetaTrader 5
                </h3>
                <p className="font-medium text-[14px] md:text-[18px] text-white leading-[1.5]">
                  All trading and evaluations are done through MT5, the most
                  trusted platform in the industry known for its stability,
                  speed, and precision. It provides a seamless trading
                  experience that mirrors real market conditions.
                </p>
              </div>

              {/* Icon Image */}
              <div className="relative w-[150px] h-[150px] md:w-[250px] md:h-[250px] shrink-0">
                {/* Optional: Keep glow if desired, or matching design. Design matches a clean icon. I'll keep the glow but adjust if needed. The design screenshot had it relatively clean but vibrant. */}
                {/* Actually, let's keep the glow effect as it adds to the premium feel and wasn't explicitly said to be removed, but I'll make sure the icon is the new one. */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#cfe400] blur-[60px] opacity-20 rounded-full z-0 transition-opacity duration-500 group-hover:opacity-30" />
                <Image
                  src="/mt5-icon-new.png"
                  alt="MetaTrader 5"
                  fill
                  className="object-contain relative z-10 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Group 66: Financial Expert Image Section */}
      <Reveal animation="fade-up" delay={400} className="w-full">
        <div className="w-full max-w-[1038px] aspect-[1038/578] mt-[50px] md:mt-[100px] mx-auto border-2 border-[var(--olive-100)] rounded-[16px] md:rounded-[24px] p-[12px] md:p-[24px] bg-[var(--extra-black)] flex items-center justify-center relative">
          {/* Main Image */}
          <div className="w-full h-full rounded-[12px] md:rounded-[16px] overflow-hidden relative z-10">
            <Image
              src="/financial-expert.png"
              alt="Financial Expert"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

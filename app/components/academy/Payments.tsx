import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function Payments() {
  return (
    <section className="py-12 md:py-20 bg-white relative z-10">
      <div className="mx-auto max-w-[1194px] px-6">
        <div className="text-center mb-12 md:mb-16">
          <Reveal animation="fade-up">
            <h2 className="font-display font-bold text-2xl md:text-[34px] text-[#161616]">
              Payments, Payouts & Policies
            </h2>
            <p className="font-sans text-base md:text-[18px] text-[#161616]/80 mt-4 max-w-3xl mx-auto leading-relaxed">
              Get clarity on how program fees, performance rewards, and
              operational processes work. Everything you need to understand the
              business side of your trading journey, transparent, detailed, and
              easy to navigate. This section covers:
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-[30px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
            {/* Card 1: Green */}
            <Reveal animation="fade-up" delay={200} className="h-[395px]">
              <div
                tabIndex={0}
                className="rounded-[8px] bg-[#9fe284] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  How fees are structured (and what they represent)
                </h3>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-[110px] h-[175px] md:w-[137px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/How fees are structured.svg"
                      alt="How fees are structured"
                      fill
                      sizes="(min-width: 768px) 137px, 110px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Blue */}
            <Reveal animation="fade-up" delay={300} className="h-[395px]">
              <div
                tabIndex={0}
                className="rounded-[8px] bg-[#62ddff] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Payout timelines and eligibility
                </h3>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-[190px] h-[175px] md:w-[246px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Payout timelines.svg"
                      alt="Payout timelines"
                      fill
                      sizes="(min-width: 768px) 246px, 190px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Yellow */}
            <Reveal animation="fade-up" delay={400} className="h-[395px]">
              <div
                tabIndex={0}
                className="rounded-[8px] bg-[#cfe400] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Refund conditions
                </h3>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-[160px] h-[175px] md:w-[211px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Frame.svg"
                      alt="Refund conditions illustration"
                      fill
                      sizes="(min-width: 768px) 211px, 160px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
            {/* Card 4: Pink */}
            <Reveal animation="fade-up" delay={500} className="h-[395px]">
              <div
                tabIndex={0}
                className="rounded-[8px] bg-[#ff86b4] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[502px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Compliance, KYC, and data security
                </h3>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-[190px] h-[175px] md:w-[246px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Compliance, KYC, and data security.svg"
                      alt="Compliance, KYC, and data security"
                      fill
                      sizes="(min-width: 768px) 246px, 190px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 5: Orange */}
            <Reveal animation="fade-up" delay={600} className="h-[395px]">
              <div
                tabIndex={0}
                className="rounded-[8px] bg-[#ffc438] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[502px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Legal terms, disclaimers, and risk transparency
                </h3>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-[150px] h-[175px] md:w-[179px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Legal terms, disclaimers, and risk transparency.svg"
                      alt="Legal terms, disclaimers, and risk transparency"
                      fill
                      sizes="(min-width: 768px) 179px, 150px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

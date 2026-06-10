import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function ProgramGuidelines() {
  return (
    <section className="py-16 md:py-24 bg-white text-[#161616]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <Reveal animation="fade-up">
            <h2 className="font-display font-bold text-3xl md:text-[40px] leading-tight mb-6">
              Program Guidelines & Account Management
            </h2>
            <p className="font-sans font-medium text-[18px] leading-[1.5] text-[#161616] text-center whitespace-pre-wrap max-w-[784px] mx-auto">
              {`Understand how our simulated funding programs work from start to finish. Learn about evaluation phases, scaling opportunities, trading rules, and account management best practices, all explained clearly and without jargon.  Key topics include:`}
            </p>
          </Reveal>
        </div>

        {/* 
          Grid Layout Strategy:
          Mobile: flex-col or grid-cols-1
          Desktop: A custom grid setup. 
          Row 1: 3 columns.
          Row 2: 2 columns centered or just 2 columns.
          Actually, the design shows row 1 with 3 equal cards, row 2 with 2 equal cards spanning the same total width?
          Or just 2 cards in a row. 
          Let's use a composite grid approach or just two flex/grid containers.
        */}

        <div className="flex flex-col gap-6">
          {/* Top Row - 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal animation="fade-up" delay={200} className="h-[395px]">
              <div
                tabIndex={0}
                className="bg-[#28408c] rounded-[8px] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-white z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  How the evaluation model works
                </h3>
                <div className="absolute bottom-10 right-10 w-[120px] h-[175px] md:w-[155px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/How the evaluation model works.svg"
                      alt="Evaluation model"
                      fill
                      sizes="(min-width: 768px) 155px, 120px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal animation="fade-up" delay={300} className="h-[395px]">
              <div
                tabIndex={0}
                className="bg-[#fa9c43] rounded-[8px] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Program rules and risk parameters
                </h3>
                <div className="absolute bottom-10 right-10 w-[170px] h-[175px] md:w-[215px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Program rules and risk parameters.svg"
                      alt="Rules and risk"
                      fill
                      sizes="(min-width: 768px) 215px, 170px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal animation="fade-up" delay={400} className="h-[395px]">
              <div
                tabIndex={0}
                className="bg-[#cfe400] rounded-[8px] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[298px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Scaling and payout structure
                </h3>
                <div className="absolute bottom-10 right-10 w-[170px] h-[175px] md:w-[216px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Scaling and payout structure.svg"
                      alt="Scaling and payout"
                      fill
                      sizes="(min-width: 768px) 216px, 170px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom Row - 2 Cards */}
          {/* On mobile, standard aspect square seems fine to maintain card-like feel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal animation="fade-up" delay={500} className="h-[395px]">
              <div
                tabIndex={0}
                className="bg-[#71d4cd] rounded-[8px] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-[#161616] z-10 max-w-[502px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Common mistakes to avoid
                </h3>
                <div className="absolute bottom-10 right-10 w-[220px] h-[175px] md:w-[289px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Common mistakes to avoid.svg"
                      alt="Common mistakes"
                      fill
                      sizes="(min-width: 768px) 289px, 220px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal animation="fade-up" delay={600} className="h-[395px]">
              <div
                tabIndex={0}
                className="bg-[#aa80f9] rounded-[8px] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
              >
                <h3 className="font-display font-bold text-[21px] leading-[1.2] text-white z-10 max-w-[502px] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Account setup, dashboard overview, and metrics
                </h3>
                <div className="absolute bottom-10 right-10 w-[190px] h-[175px] md:w-[246px] md:h-[225px]">
                  <div className="relative h-full w-full">
                    <Image
                      src="/academy/Account setup, dashboard overview, and metrics.svg"
                      alt="Account setup"
                      fill
                      sizes="(min-width: 768px) 246px, 190px"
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

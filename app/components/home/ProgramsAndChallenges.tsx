"use client";

import React, { useState } from "react";
import AccountSizesTable from "./AccountSizesTable";
import { Reveal } from "../shared/Reveal";

const imgMaskGroup =
  "https://www.figma.com/api/mcp/asset/e7bb5f6f-bc60-4edc-b30f-f23d6321e63c";

const CHALLENGE_TYPES = [
  { id: "2-step", label: "2-Step Challenge" },
  { id: "1-step", label: "1-Step Challenge" },
  { id: "instant", label: "Instant Funding" },
];

export default function ProgramsAndChallenges() {
  const [selectedType, setSelectedType] = useState("2-step");

  return (
    <section
      id="programs"
      className="w-full relative bg-[var(--extra-black)] flex flex-col items-center overflow-hidden"
    >
      <div className="relative w-full flex flex-col items-center">
        {/* Top Content (Title + Intro) - Sits on black background */}
        <div className="relative z-20 flex flex-col items-center w-full max-w-[900px] px-[20px] pt-[80px] pb-[40px] text-center">
          <Reveal animation="fade-up">
            <h2 className="font-bold text-[32px] md:text-[48px] leading-[1.2] text-white">
              Programs and Challenges
            </h2>
          </Reveal>

          <div className="flex flex-col gap-4 mt-[20px]">
            <Reveal animation="fade-up" delay={200}>
              <p className="font-semibold text-[18px] md:text-[21px] leading-[1.5] text-white">
                At Funded Academy, every trader can choose a path that matches
                their experience and trading style. Whether you prefer to prove
                consistency through structured evaluation or start trading funded
                capital right away, our programs are built for performance,
                growth, and opportunity.
              </p>
            </Reveal>

            <Reveal animation="fade-up" delay={400}>
              <p className="font-medium text-[14px] md:text-[16px] text-[#d1cf6a] leading-[1.5]">
                All programs at Funded Academy are powered by MetaTrader 5, the
                industry-proven trading platform trusted for its reliability,
                stability, and precision. From evaluation to live trading, MT5
                delivers seamless execution, advanced analytics, and a trading
                environment built for performance.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="h-[24px] md:hidden" />

        {/* Mobile Background - Starts AFTER intro content (device independent) */}
        <div className="absolute left-0 top-full w-full h-[620px] z-0 pointer-events-none flex flex-col items-center md:hidden">
          <div
            className="relative w-full h-[300px] flex-shrink-0"
            data-node-id="6437:287"
          >
            <img
              src={imgMaskGroup}
              alt=""
              className="block w-full h-full object-cover"
            />
          </div>
          <div className="w-full flex-grow bg-[#161616] -mt-[1px] relative z-[-1]" />
        </div>
      </div>

      {/* Desktop Background - Keep existing positioning */}
      <div className="absolute top-[180px] left-0 w-full h-[160px] z-10 pointer-events-none bg-gradient-to-b from-[var(--extra-black)] via-[rgba(0,0,0,0.92)] to-transparent hidden md:block" />

      <div className="absolute top-[220px] left-0 w-full h-full z-0 pointer-events-none flex flex-col items-center hidden md:flex">
        <div
          className="relative w-full h-[547px] md:min-w-[1440px] flex-shrink-0"
          data-node-id="6437:287"
        >
          <img
            src={imgMaskGroup}
            alt=""
            className="block w-full h-full object-fill"
          />
        </div>
        <div className="w-full flex-grow bg-[#161616] -mt-[1px] relative z-[-1]" />
      </div>

      {/* Main Content (Tabs + Table) - Sits on top of the curve/bg */}
      <div className="relative z-20 w-full flex justify-center">
        <div className="absolute inset-x-0 top-[-72px] h-[200px] pointer-events-none md:hidden bg-[radial-gradient(ellipse_at_top,rgba(207,228,0,0.24)_0%,rgba(207,228,0,0.07)_42%,rgba(0,0,0,0)_78%)]" />
        <div className="absolute inset-x-0 top-[-62px] h-[200px] pointer-events-none md:hidden blur-2xl bg-[radial-gradient(ellipse_at_top,rgba(207,228,0,0.14)_0%,rgba(207,228,0,0.05)_52%,rgba(0,0,0,0)_84%)]" />
        <div className="relative w-full bg-[#161616] md:bg-transparent rounded-t-[56px] md:rounded-none flex justify-center shadow-[0_-6px_36px_rgba(207,228,0,0.08)] md:shadow-none overflow-hidden md:overflow-visible">
          <div className="flex flex-col items-center w-full max-w-[1280px] px-[12px] md:px-[20px] pt-[40px] md:pt-[140px] pb-[80px] gap-[24px] md:gap-[40px]">
          {/* Tabs */}
          <Reveal animation="fade-up">
            <div className="w-full flex justify-center">
              <div className="w-[calc(100vw-32px)] max-w-[420px] md:w-full md:max-w-none mt-[14px] md:mt-0 px-[14px] md:p-0">
                <div className="flex flex-col md:flex-row justify-center gap-[10px] md:gap-[20px] w-full md:w-auto">
                  {CHALLENGE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`px-[16px] md:px-[24px] py-[14px] md:py-[14px] rounded-[8px] md:rounded-[10px] border border-[var(--olive-100)] text-[16px] md:text-[18px] font-semibold leading-none transition-all duration-300 ease-out active:scale-95 w-full md:w-auto
                                        ${selectedType === type.id
                          ? "bg-[var(--olive-100)] text-[#161616]"
                          : "bg-transparent text-white hover:bg-[rgba(207,228,0,0.1)] hover:scale-105"
                        }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Description Text */}
          <Reveal
            animation="fade-up"
            delay={200}
            className="w-full flex justify-center"
          >
            <div className="flex flex-col items-center gap-[24px] text-center max-w-[1000px]">
              <p className="font-medium text-[16px] md:text-[18px] text-white leading-[1.5]">
                The classic route to becoming a funded trader. The 2-Step
                Challenge is designed to test skill, strategy, and discipline
                across two evaluation phases on MetaTrader 5. Each stage mirrors
                real market conditions to measure consistency and control.
              </p>

            <ul className="flex flex-col gap-[10px] items-start md:items-center text-left md:text-center">
              <li className="flex items-start md:items-center gap-2">
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--olive-100)] mt-2 md:mt-0 shrink-0" />
                <span className="font-medium text-[16px] text-[var(--olive-100)]">
                  Realistic trading objectives with fair daily and overall
                  targets
                </span>
              </li>
              <li className="flex items-start md:items-center gap-2">
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--olive-100)] mt-2 md:mt-0 shrink-0" />
                <span className="font-medium text-[16px] text-[var(--olive-100)]">
                  Overnight and weekend trading available under standard rules
                </span>
              </li>
              <li className="flex items-start md:items-center gap-2">
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--olive-100)] mt-2 md:mt-0 shrink-0" />
                <span className="font-medium text-[16px] text-[var(--olive-100)]">
                  Transparent tracking and progress metrics through the MT5
                  platform
                </span>
              </li>
            </ul>

            <p className="font-medium text-[16px] text-white leading-[1.5] mt-2">
              Pass both phases and receive access to a funded account where your
              performance translates into real profits.
            </p>
          </div>
        </Reveal>

          {/* Table Section */}
          <div className="w-full mt-[20px] overflow-x-auto pb-4">
            <AccountSizesTable />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

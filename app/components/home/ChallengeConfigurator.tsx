"use client";

import React, { useState, useRef, useEffect } from "react";
import { Reveal } from "../shared/Reveal";

// --- Types & Data ---

type ProgramType = "2-step" | "1-step" | "instant";

interface AccountSize {
  id: string;
  label: string;
  value: number;
}

const PROGRAMS: { id: ProgramType; label: string }[] = [
  { id: "2-step", label: "2-Step Challenge" },
  { id: "1-step", label: "1-Step Challenge" },
  { id: "instant", label: "Instant Funding" },
];

const ACCOUNT_SIZES: AccountSize[] = [
  { id: "5k", label: "$5,000", value: 5000 },
  { id: "10k", label: "$10,000", value: 10000 },
  { id: "25k", label: "$25,000", value: 25000 },
  { id: "50k", label: "$50,000", value: 50000 },
  { id: "100k", label: "$100,000", value: 100000 },
  { id: "200k", label: "$200,000", value: 200000 },
];

// Base pricing mapping (approximate based on previous code/screenshots)
// We'll calculate targets/drawdowns dynamically.
const PRICING_BASE: Record<
  ProgramType,
  Record<string, { price: number; oldPrice: number }>
> = {
  "2-step": {
    "5k": { price: 65, oldPrice: 98 },
    "10k": { price: 108, oldPrice: 160 },
    "25k": { price: 198, oldPrice: 300 },
    "50k": { price: 308, oldPrice: 460 },
    "100k": { price: 498, oldPrice: 750 },
    "200k": { price: 948, oldPrice: 1400 },
  },
  "1-step": {
    "5k": { price: 75, oldPrice: 110 },
    "10k": { price: 120, oldPrice: 180 },
    "25k": { price: 230, oldPrice: 340 },
    "50k": { price: 360, oldPrice: 540 },
    "100k": { price: 580, oldPrice: 870 },
    "200k": { price: 1100, oldPrice: 1650 },
  },
  instant: {
    "5k": { price: 120, oldPrice: 180 },
    "10k": { price: 220, oldPrice: 330 },
    "25k": { price: 500, oldPrice: 750 },
    "50k": { price: 950, oldPrice: 1400 },
    "100k": { price: 1800, oldPrice: 2700 }, // Extrapolated
    "200k": { price: 3500, oldPrice: 5200 }, // Extrapolated
  },
};

// --- Helper Functions for Stats ---

function formatCurrency(val: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);
}

function getProgramStats(program: ProgramType, sizeValue: number) {
  // Percentages based on standard prop firm models (and the screenshot)
  let phase1Pct = 0.08; // Default
  let phase2Pct = 0.05;
  let dailyDrawdownPct = 0.05; // 5%
  let overallDrawdownPct = 0.1; // 10%

  if (program === "2-step") {
    phase1Pct = 0.07; // 7% as per screenshot
    phase2Pct = 0.05;
    dailyDrawdownPct = 0.05;
    overallDrawdownPct = 0.1;
  } else if (program === "1-step") {
    phase1Pct = 0.1; // 10% usually
    phase2Pct = 0; // N/A
    dailyDrawdownPct = 0.04;
    overallDrawdownPct = 0.06; // Trailing usually, but let's assume fixed for simple display unless specified
  } else {
    // Instant
    phase1Pct = 0;
    phase2Pct = 0;
    dailyDrawdownPct = 0.05;
    overallDrawdownPct = 0.1;
  }

  return {
    phase1:
      phase1Pct > 0
        ? `${formatCurrency(sizeValue * phase1Pct)} (${Math.round(phase1Pct * 100)}%)`
        : "N/A",
    phase2:
      phase2Pct > 0
        ? `${formatCurrency(sizeValue * phase2Pct)} (${Math.round(phase2Pct * 100)}%)`
        : "N/A",
    daily: `${formatCurrency(sizeValue * dailyDrawdownPct)} (${Math.round(dailyDrawdownPct * 100)}%)`,
    overall: `${formatCurrency(sizeValue * overallDrawdownPct)} (${Math.round(overallDrawdownPct * 100)}%)`,
  };
}

const ArrowRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 12H19M19 12L12 5M19 12L12 19"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ChallengeConfigurator() {
  const [selectedProgram, setSelectedProgram] = useState<ProgramType>("2-step");
  const [sliderIndex, setSliderIndex] = useState(0); // 0 to ACCOUNT_SIZES.length - 1

  const currentSize = ACCOUNT_SIZES[sliderIndex];
  const pricing = PRICING_BASE[selectedProgram][currentSize.id] || {
    price: 0,
    oldPrice: 0,
  };
  const stats = getProgramStats(selectedProgram, currentSize.value);

  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    updateSlider(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updateSlider(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const updateSlider = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = x / rect.width;

    // Snap to nearest step
    const steps = ACCOUNT_SIZES.length - 1;
    const rawIndex = percent * steps;
    const roundedIndex = Math.round(rawIndex);

    setSliderIndex(roundedIndex);
  };

  const handleLeftPct = (sliderIndex / (ACCOUNT_SIZES.length - 1)) * 100;

  return (
    <section className="w-full flex justify-center pb-[80px] px-[20px] bg-[#161616]">
      <div className="w-full max-w-[1240px] grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        {/* LEFT PANEL: SELECTOR CARD */}
        <Reveal animation="slide-in-left" duration={600} className="h-full">
          <div className="bg-[#2c2d2d] rounded-[24px] p-[30px] md:p-[48px] flex flex-col justify-between h-full shadow-lg min-h-[500px]">
            <div className="flex flex-col gap-[40px]">
              {/* Program Selector */}
              <div className="flex flex-col gap-[16px]">
                <h3 className="font-sans font-bold text-[24px] leading-[1.2] text-white">
                  Select Program
                </h3>
                <div className="flex flex-col md:flex-row gap-[12px]">
                  {PROGRAMS.map((prog) => {
                    const isActive = selectedProgram === prog.id;
                    return (
                      <button
                        key={prog.id}
                        onClick={() => setSelectedProgram(prog.id)}
                        className={`px-[24px] py-[14px] rounded-[8px] border transition-all duration-300 font-sans font-medium text-[16px] tracking-wide leading-none w-full md:w-auto
                          ${isActive
                            ? "bg-[#C6C600] border-[#C6C600] text-[#161616]"
                            : "bg-transparent border-[#C6C600] text-white hover:bg-[rgba(198,198,0,0.1)]"
                          }`}
                      >
                        {prog.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stake Selector (Slider) */}
              <div className="flex flex-col gap-[24px]">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-sans font-bold text-[24px] leading-[1.2] text-white">
                    Choose Your Stake
                  </h3>
                  <p className="font-sans text-[16px] text-gray-300 font-normal leading-relaxed max-w-[500px]">
                    Drag the handle to move through account sizes. The bubble
                    shows what you pay for the current setup.
                  </p>
                </div>

                {/* Custom Slider */}
                <div className="py-[40px] px-[35px] select-none touch-none">
                  <div
                    ref={sliderRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    className="relative w-full h-[8px] bg-[#4a4a4a] rounded-full cursor-pointer flex items-center"
                  >
                    {/* Handle */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-[90px] h-[45px] bg-[#C6C600] rounded-[8px] flex items-center justify-center shadow-lg transition-transform duration-100 ease-linear hover:scale-105 active:scale-95 z-20"
                      style={{ left: `calc(${handleLeftPct}% - 45px)` }}
                    >
                      <span className="font-sans font-bold text-[#161616] text-[18px]">
                        ${pricing.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Account Size Display */}
            <div className="mt-auto">
              <p className="font-sans font-bold text-[24px] text-white mb-2">
                Account Size
              </p>
              <p className="font-sans font-bold text-[48px] leading-[1] text-white tracking-tight">
                {currentSize.label}
              </p>
            </div>
          </div>
        </Reveal>

        {/* RIGHT PANEL: PRICING & STATS CARD */}
        <Reveal animation="slide-in-right" duration={600} className="h-full">
          <div className="bg-[#2c2d2d] rounded-[24px] p-[30px] md:p-[48px] flex flex-col h-full shadow-lg relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-[20px] mb-[40px]">
              <h2 className="font-sans font-bold text-[64px] leading-[1] text-white tracking-tight">
                ${pricing.price}
              </h2>
              <span className="font-sans font-medium text-[32px] text-[#9E9E9E] line-through decoration-2">
                ${pricing.oldPrice}
              </span>
            </div>

            {/* Stats List */}
            <div className="flex flex-col gap-[20px] w-full mb-[40px]">
              <StatRow
                label="Challenge Type"
                value={
                  PROGRAMS.find((p) => p.id === selectedProgram)?.label || "N/A"
                }
              />
              <StatRow label="Account size" value={currentSize.label} />
              <StatRow label="Price" value={`$${pricing.price}`} />
              {selectedProgram === "2-step" ? (
                <>
                  <StatRow label="Phase 1 target" value={stats.phase1} />
                  <StatRow label="Phase 2 target" value={stats.phase2} />
                </>
              ) : selectedProgram === "1-step" ? (
                <StatRow label="Profit target" value={stats.phase1} />
              ) : (
                <StatRow label="Target" value="None" />
              )}

              <StatRow label="Daily drawdown" value={stats.daily} />
              <StatRow label="Overall drawdown" value={stats.overall} />
            </div>

            {/* Start Trading Button */}
            <button className="w-full mt-auto bg-[#C6C600] rounded-[12px] h-[72px] flex items-center justify-center gap-[12px] group hover:brightness-110 transition-all cursor-pointer shadow-[0_4px_24px_rgba(198,198,0,0.2)] active:scale-[0.99] hover:shadow-[0_0_20px_rgba(207,228,0,0.4)]">
              <span className="font-sans font-bold text-[20px] text-[#161616]">
                Start Trading
              </span>
              <div className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight />
              </div>
            </button>

            {/* Glow Effect at bottom (simulated) */}
            <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[80%] h-[150px] bg-[#C6C600] blur-[100px] opacity-10 pointer-events-none"></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between w-full">
      <span className="font-sans font-medium text-[16px] text-[#9E9E9E]">
        {label}
      </span>
      <span className="font-sans font-bold text-[16px] text-white text-right">
        {value}
      </span>
    </div>
  );
}

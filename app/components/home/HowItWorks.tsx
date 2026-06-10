import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const steps = [
  {
    step: "Step 1.",
    title: "Choose Your Program",
    description:
      "Select the program that fits your trading style. You can start with the 2 Step Challenge, the 1 Step Challenge, or go directly for Instant Funding. Each option is built to match your goals, whether you want to prove consistency or begin trading funded capital immediately.",
  },
  {
    step: "Step 2.",
    title: "Trade on MetaTrader 5",
    description:
      "All evaluations and funded accounts run on MT5, the most stable and widely used trading platform in the industry. You will trade in real market conditions with professional tools, accurate pricing, and complete transparency.",
  },
  {
    step: "Step 3.",
    title: "Prove Your Skill",
    description:
      "Meet the trading objectives set for your chosen program. Our system tracks your performance in real time, measuring consistency, discipline, and strategy. Risk management and steady results are key to success.",
  },
  {
    step: "Step 4.",
    title: "Get Funded",
    description:
      "After completing your program successfully, you will receive a funded trading account through MetaTrader 5. You can trade real market conditions and earn profit shares based on your results.",
  },
  {
    step: "Step 5.",
    title: "Scale and Grow",
    description:
      "Profitable traders can request withdrawals and become eligible for higher funding levels. Funded Academy supports ongoing growth, allowing traders to scale up as they prove their skill and maintain consistent performance.",
  },
];

export default function HowItWorks() {
  return (
    <div id="how-it-works" className="w-full flex flex-col relative bg-white">
      {/* Absolute Gradient Overlay */}
      {/* Height set to 1500px (tweak: slightly higher than 1600px) */}
      <div
        className="absolute top-0 left-0 w-full h-[1500px] z-0 pointer-events-none"
        style={{
          // Fade stop at 90% to lift the white transition slightly higher as requested
          background:
            "linear-gradient(180deg, #161616 0%, #425B85 50%, #C6CEF3 90%, #FFFFFF 100%)",
        }}
      />

      {/* Content Section (z-10 to sit above gradient) */}
      <div className="w-full py-[80px] flex flex-col items-center relative gap-10 z-10">
        {/* Header */}
        <Reveal animation="fade-up">
          <div className="flex flex-col items-center gap-4 text-center max-w-[800px] px-5">
            <h2 className="text-white text-[32px] md:text-[50px] font-bold leading-tight">
              How It Works
            </h2>
            <p className="text-white text-[16px] md:text-[20px] leading-[1.5]">
              At Funded Academy, our process is designed to identify and develop
              real trading talent. Every step is transparent, performance based,
              and powered by the trusted MetaTrader 5 platform.
            </p>
          </div>
        </Reveal>

        {/* Steps List */}
        <div className="w-full max-w-[1200px] flex flex-col px-5">
          {steps.map((item, index) => (
            <Reveal key={index} animation="fade-up" delay={index * 100}>
              <div className="flex flex-col md:flex-row gap-5 md:gap-10 py-10 border-b border-[#C6CEF3] items-start md:items-center">
                {/* Label Box */}
                <div className="bg-[#C8D1F3] rounded-lg p-6 w-full md:w-[350px] shrink-0 flex flex-col justify-center min-h-[100px] md:min-h-[120px]">
                  <span className="text-black font-bold text-base md:text-lg block">
                    {item.step}
                  </span>
                  <span className="text-black font-bold text-xl md:text-2xl block">
                    {item.title}
                  </span>
                </div>

                {/* Description */}
                <p
                  className={`text-sm md:text-lg leading-relaxed opacity-90 ${index >= 3 ? "text-[#161616] md:text-white" : "text-white"
                    }`}
                >
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA Section (Frame 701) */}
        {/* Padding pushes it down to ensure it lands on the white area. */}
        <Reveal animation="fade-up" delay={200}>
          <div className="flex flex-col items-center gap-10 mt-20 px-5 max-w-[800px] text-center pb-20">
            <p className="text-[#161616] font-semibold text-[16px] md:text-[21px] leading-[1.5]">
              Funded Academy makes professional trading accessible and fair.
              With reliable technology, clear rules, and real opportunity, we
              help traders move from potential to performance with confidence.
            </p>

            <button className="bg-[#1b1c1c] text-white font-bold text-[18px] px-[45px] py-[18px] rounded-[16px] hover:bg-black transition-colors shadow-lg">
              Sign up to Funded Academy
            </button>
          </div>
        </Reveal>
      </div>

      {/* Last Homepage Image */}
      <Reveal animation="fade-in" delay={300}>
        <div className="w-full relative -mt-20 z-10 max-h-[800px] overflow-hidden">
          <Image
            src="/last.jpg"
            alt="Funded Academy Dashboard"
            width={1920}
            height={1080}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </Reveal>
    </div>
  );
}

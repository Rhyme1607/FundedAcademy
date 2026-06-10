import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function LearningHub() {
  return (
    <section className="py-16 md:py-24 bg-white relative z-10">
      <div className="mx-auto max-w-[1194px] px-6">
        <Reveal animation="fade-up">
          <h2 className="text-center text-[32px] leading-[1.2] font-medium text-[#161616] md:text-[48px] md:leading-[1.2]">
            What You’ll Find Inside
          </h2>
        </Reveal>

        <Reveal
          animation="fade-up"
          delay={200}
          className="mx-auto mt-10 md:mt-14 flex max-w-[784px] flex-col items-center justify-center gap-5 text-center text-[#161616]"
        >
          <h3 className="w-full text-[24px] leading-[1.2] font-bold md:text-[30px] md:leading-[1.2]">
            Learning Hub
          </h3>
          <p className="w-full text-[16px] leading-[1.5] font-medium text-[#161616]/80 md:text-[18px] md:leading-[1.5]">
            Build your foundation and sharpen your edge. Explore curated
            lessons, articles, and tutorials designed to help you grow as a
            trader — whether you’re just starting out or refining your
            strategies. This section is your personal academy, everything you
            need to understand not just how to trade, but how to think like a
            trader. Inside you’ll find:
          </p>
        </Reveal>

        <div className="mt-10 grid gap-[30px] md:grid-cols-3 md:mt-14">
          {/* Card 1: Trading Essentials */}
          <Reveal animation="fade-up" delay={300} className="h-[436px]">
            <div
              tabIndex={0}
              className="rounded-[8px] bg-[#FFF5C2] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
            >
              <div className="relative z-10">
                <h4 className="font-display font-bold text-lg md:text-[21px] leading-[1.2] text-[#161616] mb-3 transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Trading Essentials
                </h4>
                <p className="font-sans font-normal text-base md:text-[18px] leading-[1.5] text-[#161616]">
                  Market structure, order types, and key concepts.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 h-[180px] w-[156px] md:h-[225px] md:w-[196px]">
                <div className="relative h-full w-full">
                  <Image
                    src="/academy/Trading Essentials Illustration.svg"
                    alt="Trading Essentials"
                    fill
                    sizes="(min-width: 768px) 196px, 156px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Risk & Psychology */}
          <Reveal animation="fade-up" delay={400} className="h-[436px]">
            <div
              tabIndex={0}
              className="rounded-[8px] bg-[rgba(252,178,202,0.5)] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
            >
              <div className="relative z-10">
                <h4 className="font-display font-bold text-lg md:text-[21px] leading-[1.2] text-[#161616] mb-3 transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Risk & Psychology
                </h4>
                <p className="font-sans font-normal text-base md:text-[18px] leading-[1.5] text-[#161616]">
                  Managing drawdowns, mindset training, and emotional control.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 h-[180px] w-[116px] md:h-[225px] md:w-[144px]">
                <div className="relative h-full w-full">
                  <Image
                    src="/academy/Risk & Psychology Illustration.svg"
                    alt="Risk & Psychology"
                    fill
                    sizes="(min-width: 768px) 144px, 116px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Strategy Insights */}
          <Reveal animation="fade-up" delay={500} className="h-[436px]">
            <div
              tabIndex={0}
              className="rounded-[8px] bg-[rgba(198,206,243,0.9)] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
            >
              <div className="relative z-10">
                <h4 className="font-display font-bold text-lg md:text-[21px] leading-[1.2] text-[#161616] mb-3 transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Strategy Insights
                </h4>
                <p className="font-sans font-normal text-base md:text-[18px] leading-[1.5] text-[#161616]">
                  Backtesting, journaling, and building consistency.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 h-[180px] w-[152px] md:h-[225px] md:w-[191px]">
                <div className="relative h-full w-full">
                  <Image
                    src="/academy/Strategy Insights Illustration.svg"
                    alt="Strategy Insights"
                    fill
                    sizes="(min-width: 768px) 191px, 152px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-[30px] grid gap-[30px] md:grid-cols-2">
          {/* Card 4: Platform Mastery */}
          <Reveal animation="fade-up" delay={600} className="h-[436px]">
            <div
              tabIndex={0}
              className="rounded-[8px] bg-[rgba(212,113,114,0.6)] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
            >
              <div className="relative z-10 max-w-md">
                <h4 className="font-display font-bold text-lg md:text-[21px] leading-[1.2] text-[#161616] mb-3 transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Platform Mastery
                </h4>
                <p className="font-sans font-normal text-base md:text-[18px] leading-[1.5] text-[#161616]">
                  Practical guides on executing trades, analyzing performance,
                  and optimizing your setup.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 h-[200px] w-[240px] md:h-[225px] md:w-[360px]">
                <div className="relative h-full w-full">
                  <Image
                    src="/academy/Group.png"
                    alt="Platform Mastery"
                    fill
                    sizes="(min-width: 768px) 360px, 240px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 5: Glossary & Quick Guides */}
          <Reveal animation="fade-up" delay={700} className="h-[436px]">
            <div
              tabIndex={0}
              className="rounded-[8px] bg-[rgba(255,200,0,0.2)] p-6 md:p-10 h-full flex flex-col relative overflow-hidden transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none group"
            >
              <div className="relative z-10 max-w-md">
                <h4 className="font-display font-bold text-lg md:text-[21px] leading-[1.2] text-[#161616] mb-3 transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  Glossary & Quick Guides
                </h4>
                <p className="font-sans font-normal text-base md:text-[18px] leading-[1.5] text-[#161616]">
                  Concise explanations of trading terms and metrics you’ll
                  encounter daily.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 h-[180px] w-[187px] md:h-[225px] md:w-[234px]">
                <div className="relative h-full w-full">
                  <Image
                    src="/academy/Glossary Illustration.svg"
                    alt="Glossary & Quick Guides"
                    fill
                    sizes="(min-width: 768px) 234px, 187px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function IntroSection() {
  return (
    <section className="py-16 md:py-24 bg-white text-[#161616]">
      <div className="mx-auto max-w-[990px] px-6 text-center mb-12 md:mb-20">
        <Reveal animation="fade-up">
          <p className="font-sans font-normal text-[18px] leading-[1.4] text-[#161616] md:text-[30px] md:leading-[1.4]">
            Funded Academy Knowledge Base is your all-in-one resource for
            mastering trading concepts, understanding our programs, and
            navigating the Funded Academy ecosystem.
            <br />
            <br />
            Our goal is to empower traders with clear, practical knowledge, from
            trading fundamentals to advanced program insights, so you can focus
            on building consistency, discipline, and long-term success.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-[1194px] px-6 md:px-0">
        <Reveal animation="fade-up" delay={200} className="">
          <div
            tabIndex={0}
            className="relative rounded-[32px] md:rounded-[40px] overflow-hidden flex flex-col md:flex-row h-auto md:h-[484px] shadow-2xl transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_18px_50px_rgba(0,0,0,0.22)] active:-translate-y-2 active:shadow-[0_18px_50px_rgba(0,0,0,0.22)] focus:-translate-y-2 focus:shadow-[0_18px_50px_rgba(0,0,0,0.22)] focus:outline-none"
          >
            {/* Left Card Side - Yellow */}
            <div className="w-full md:w-1/2 bg-[#cfe400] px-8 py-10 md:px-[60px] md:py-[56px] flex flex-col relative md:h-full">
              <div className="relative z-10 flex h-full flex-col justify-between">
                <h2 className="font-display font-semibold text-[56px] md:text-[80px] leading-[0.9] tracking-tight text-black uppercase mb-8 md:mb-16">
                  <span className="inline-block border-b-[4px] border-black pb-1">
                    INTRO TO
                  </span>
                  <br />
                  <span className="inline-block border-b-[4px] border-black pb-1">
                    OPTIONS
                  </span>
                  <br />
                  <span className="inline-block border-b-[4px] border-black pb-1">
                    PRICING
                  </span>
                </h2>

                <div>
                  <p className="font-sans font-semibold text-base md:text-lg text-black mb-1">
                    Episode 02
                  </p>
                  <p className="font-sans font-bold text-xl md:text-2xl text-black">
                    Options Trading
                  </p>
                </div>
              </div>
              {/* Play Button Overlay - centered on split */}
            </div>

            {/* Right Card Side - Image */}
            <div className="w-full md:w-1/2 relative bg-slate-800 h-[300px] md:h-auto">
              <div className="absolute inset-0">
                <Image
                  src="/academy/guy.svg"
                  alt="Intro to Options Pricing"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Play Button Absolute Positioned */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:transform md:-translate-x-1/2 z-20 hidden md:block">
              <button className="w-16 h-12 bg-[#ff0000] rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <svg
                  width="20"
                  height="24"
                  viewBox="0 0 20 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 10.2679C19.3333 11.0377 19.3333 12.9623 18 13.7321L3 22.3923C1.66667 23.1621 0 22.1999 0 20.6603L0 3.33975C0 1.80014 1.66667 0.837936 3 1.6077L18 10.2679Z"
                    fill="white"
                  />
                </svg>
              </button>
            </div>
            {/* Mobile centered play button */}
            <div className="absolute top-[calc(100%-150px)] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 md:hidden">
              <button className="w-16 h-12 bg-[#ff0000] rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <svg
                  width="20"
                  height="24"
                  viewBox="0 0 20 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 10.2679C19.3333 11.0377 19.3333 12.9623 18 13.7321L3 22.3923C1.66667 23.1621 0 22.1999 0 20.6603L0 3.33975C0 1.80014 1.66667 0.837936 3 1.6077L18 10.2679Z"
                    fill="white"
                  />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

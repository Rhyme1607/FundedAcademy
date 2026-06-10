import Features from "./Features";
import { Reveal } from "../shared/Reveal";

export default function FeaturesSection() {
  return (
    <div className="w-full px-[20px] md:px-[123px] py-[160px] md:py-[220px] flex flex-col gap-[60px] items-center bg-black overflow-hidden">
      <h2 className="text-[32px] md:text-[48px] font-bold text-white text-center">
        Why Funded Academy?
      </h2>
      <div className="flex flex-col xl:flex-row gap-[60px] xl:gap-[100px] items-center justify-center w-full relative">
        {/* Left Side: iPhone App Video */}
        <Reveal animation="slide-in-left">
          <div className="w-[300px] md:w-[460px] md:h-[568px] rounded-[40px] shrink-0 relative z-10">
            <div className="w-full h-full rounded-[40px] flex items-center justify-center relative overflow-hidden shadow-2xl bg-black">
              <img
                alt=""
                src="/new_marketaccess.gif"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Right Side: Features List & Gradient */}
        <div className="relative flex items-center justify-center isolate">
          {/* Gradient Background (Rectangle 128) - Behind Features */}
          <div className="absolute left-full top-1/2 -translate-x-1/2 -translate-y-1/2 w-[978px] h-[758px] bg-[radial-gradient(circle,rgba(207,228,0,0.4)_0%,rgba(0,0,0,0)_70%)] blur-[80px] -z-10 pointer-events-none mix-blend-screen" />

          <div className="relative z-10">
            <Features />
          </div>
        </div>
      </div>
    </div>
  );
}

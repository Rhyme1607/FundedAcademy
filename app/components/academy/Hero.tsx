import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function Hero() {
  return (
    <section className="relative isolate w-full bg-[#c6cef3] py-16 md:h-[484px] md:py-0 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* <Image
          src="/academy/hero/c857eece833ea0122f2afeef06844d4ab451efdc.svg"
          alt="Academy hero background"
          fill
          className="object-cover opacity-10"
          priority
        /> */}
      </div>

      <div className="relative z-20 mx-auto flex max-w-[1194px] flex-col gap-10 px-6 md:h-full md:justify-center md:px-0">
        {/* Left Content */}
        <div className="max-w-[784px] bg-[#c6cef3]">
          <Reveal animation="fade-in">
            <p className="font-sans text-base md:text-[21px] font-semibold leading-[1.5] md:leading-[32px] text-[#161616]">
              Funded Academy Knowledge Base
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={200}>
            <h1 className="font-sans font-bold text-4xl md:text-[60px] md:leading-[72px] tracking-tight text-[#161616]">
              Learn. Trade. Grow.
            </h1>
          </Reveal>
        </div>

        {/* Illustration (absolute on desktop like Figma) */}
        <Reveal animation="fade-in" delay={400} className="relative h-[257px] w-[320px] self-center md:absolute md:right-0 md:top-1/2 md:h-[383px] md:w-[477px] md:-translate-y-1/2">
          <Image
            src="/academy/hero-illustration.svg"
            alt="Academy Hero Illustration"
            fill
            sizes="(min-width: 768px) 477px, 320px"
            className="object-contain [transform:translateZ(0)_scale(1.001)]"
            priority
          />
        </Reveal>
      </div>
    </section>
  );
}

import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const CEOMessage = () => {
  return (
    <section className="w-full relative py-24 px-6 lg:px-[124px] md:px-16 overflow-hidden">
      {/* Background Gradient - Black to Blue transition */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#2246ba] z-0" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-20 md:gap-12">
        {/* CEO Image */}
        <Reveal
          animation="fade-in"
          duration={1000}
          className="shrink-0 w-full md:w-auto flex justify-center md:block"
        >
          <div className="relative w-full max-w-[280px] aspect-[280/350] md:w-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-gray-800">
            <Image
              src="/about/ceo-portrait.png"
              alt="CEO of Funded Academy"
              fill
              className="object-cover"
            />
            {/* Name Tag overlay if design has it, otherwise below */}
          </div>
        </Reveal>

        {/* Text Content */}
        <div className="flex-1 text-white">
          <Reveal animation="fade-up" delay={200}>
            <h3 className="text-[24px] md:text-[30px] font-bold mb-6">
              Message from the CEO
            </h3>
          </Reveal>

          <Reveal animation="fade-up" delay={400}>
            <div className="space-y-6 text-gray-300 text-sm md:text-[16px] leading-relaxed">
              <p>
                Funded Academy began as an idea born from passion and
                persistence. I have always believed that trading is more than
                profit. It is a journey of discipline, growth, and opportunity.
                Too often, talented traders never get the chance to show their
                potential because they lack access or support. I wanted to
                change that.
              </p>
              <p>
                At Funded Academy, we are building more than a company. We are
                creating a community where traders can learn, improve, and
                succeed on merit. Every decision we make comes from a deep
                respect for the craft of trading and a genuine desire to see our
                traders thrive.
              </p>
              <p>
                I am humbled by the dedication of our team and the trust placed
                in us by our traders. Their determination inspires me every day
                to push further, refine our programs, and strengthen our
                platform with each new improvement.
              </p>
              <p>
                Innovation drives everything we do. We constantly test, adapt,
                and evolve to deliver the best possible experience. Funded
                Academy will always stand for fairness, transparency, and
                progress.
              </p>
              <p>
                This company is built with passion, guided by integrity, and
                powered by a relentless drive to create real opportunities for
                skilled and disciplined traders worldwide.
              </p>
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={600} className="mt-8">
            <div>
              <p className="font-semibold text-lg text-white">
                Mohammed Salehuddin Azad
              </p>
              <p className="text-[var(--olive-100)] text-sm">Founder and CEO</p>
              <p className="text-[var(--olive-100)] text-sm">Funded Academy</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CEOMessage;

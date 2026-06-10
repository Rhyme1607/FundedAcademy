import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function SupportTroubleshoot() {
  return (
    <section className="py-16 md:py-24 bg-white text-[#161616]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          {/* Left Column - Image Placeholder */}
          <Reveal animation="slide-in-left" className="w-full md:w-1/2">
            <div
              tabIndex={0}
              className="bg-[#eff9cc] rounded-3xl aspect-square w-full relative overflow-hidden flex items-center justify-center p-8 md:p-12 transition-all duration-700 ease-out transform-gpu will-change-transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:-translate-y-2 focus:shadow-[0_10px_30px_rgba(0,0,0,0.18)] focus:outline-none"
            >
              <Image
                src="/academy/Support & Troubleshooting.svg"
                alt="Support & Troubleshooting"
                fill
                className="object-contain p-8 md:p-12"
              />
            </div>
          </Reveal>

          {/* Right Column - Content */}
          <div className="w-full md:w-1/2 space-y-6 md:space-y-8">
            <Reveal animation="fade-up" delay={200}>
              <h2 className="font-display font-medium text-3xl md:text-[40px] leading-tight mb-4">
                Support & Troubleshooting
              </h2>
              <p className="font-sans font-medium text-[#161616] text-lg">
                Need help? We&apos;ve got you covered.
              </p>
            </Reveal>

            <Reveal
              animation="fade-up"
              delay={400}
              className="space-y-4 md:space-y-6"
            >
              <p className="font-sans text-[#161616]/80 text-base md:text-[18px] leading-relaxed">
                Find quick solutions for login issues, verification steps,
                platform performance, or general technical questions.
              </p>

              <p className="font-sans text-[#161616]/80 text-base md:text-[18px] leading-relaxed">
                Our dedicated team is available 24/7 to ensure your experience
                remains smooth, secure, and uninterrupted.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

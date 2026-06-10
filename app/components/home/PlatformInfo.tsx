import { Reveal } from "../shared/Reveal";

export default function PlatformInfo() {
  return (
    <section className="w-full py-[80px] md:py-[180px] flex flex-col items-center gap-[40px] relative overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/New_pattern.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlays for Blending */}
      {/* Top Gradient (Rectangle 136 - assuming inversion for top blend) */}
      <div className="absolute top-0 left-0 w-full h-[150px] md:h-[200px] bg-gradient-to-b from-[var(--extra-black)] to-transparent z-[1] pointer-events-none" />

      {/* Bottom Gradient (Rectangle 135) */}
      <div className="absolute bottom-0 left-0 w-full h-[150px] md:h-[200px] bg-gradient-to-t from-[var(--extra-black)] to-transparent z-[1] pointer-events-none" />

      {/* Content Overlay */}
      <div className="flex flex-col gap-[20px] items-center text-center max-w-[844px] px-[20px] relative z-10">
        <Reveal animation="fade-up" delay={200}>
          <h2 className="font-bold text-[24px] md:text-[30px] leading-[1.2] text-white font-['Manrope']">
            Our platform is designed to simulate real market conditions with
            precision, offering traders a transparent path to professional
            funding.
          </h2>
        </Reveal>
        <Reveal animation="fade-up" delay={400}>
          <p className="font-semibold text-[16px] md:text-[21px] leading-[1.5] text-white font-['Manrope']">
            Every program is built around fairness, innovation, and data-driven
            performance, ensuring that skill and consistency are the only things
            that matter.
          </p>
        </Reveal>
      </div>

      {/* CTA Button */}
      <Reveal animation="fade-up" delay={600}>
        <button className="bg-[var(--olive-100)] px-[35px] md:px-[45px] py-[14px] md:py-[18px] rounded-[16px] flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 ease-out relative z-10 cursor-pointer">
          <span className="font-bold text-[16px] md:text-[18px] text-black tracking-[0.36px] font-['Manrope']">
            Learn More
          </span>
        </button>
      </Reveal>
    </section>
  );
}

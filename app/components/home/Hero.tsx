import { Reveal } from "../shared/Reveal";

export default function Hero() {
  return (
    <div className="flex flex-col gap-6 items-start relative w-full px-[20px] md:px-[123px] pb-[60px] md:pb-[100px] pt-0 min-h-[600px] md:min-h-[810px] justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-[50%_80%] scale-150 sm:scale-125 md:object-center md:scale-100"
        >
          <source src="/fa-hero-lite.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/35 to-black/60" />{" "}
        {/* Overlay for readability */}
        {/* Bottom Gradient Blend (Rectangle 2) */}
        <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-b from-transparent to-black z-10" />
      </div>

      <div className="flex flex-col gap-3 items-start relative shrink-0 text-[var(--white-100)] z-10">
        <Reveal animation="fade-up" delay={100}>
          <h1 className="font-extrabold text-[40px] md:text-[72px] leading-none tracking-[-1.44px] whitespace-pre-wrap">
            <span>Trade. Learn. </span>
            <span className="text-[var(--olive-100)]">Evolve.</span>
          </h1>
        </Reveal>
        <Reveal animation="fade-up" delay={200}>
          <p className="font-medium text-[16px] md:text-[18px] leading-[1.5] max-w-[681px]">
            A transparent, performance-driven platform where skill meets
            opportunity.
          </p>
        </Reveal>
      </div>
      <Reveal animation="fade-up" delay={300}>
        <button className="bg-[var(--olive-100)] px-[30px] md:px-[45px] py-[14px] md:py-[18px] rounded-[16px] flex gap-[10px] items-center justify-center mt-6 hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-300 ease-out z-10 cursor-pointer">
          <span className="font-bold text-[16px] md:text-[18px] leading-none text-[var(--black-100)] tracking-[0.36px]">
            Begin Your Funded Journey
          </span>
        </button>
      </Reveal>
    </div>
  );
}

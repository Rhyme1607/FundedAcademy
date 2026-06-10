import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function Community() {
  return (
    <section className="py-16 md:py-24 bg-[#cfd4f3] text-[#161616] relative z-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-12 md:gap-20">
        <div className="w-full md:w-1/2 pt-2">
          <Reveal animation="fade-up">
            <h2 className="font-display font-bold text-[36px] md:text-[48px] leading-[1.05] tracking-[-0.02em] mb-6">
                <span className="block">Your Journey Starts</span>
                <span className="block">Here</span>
            </h2>
          </Reveal>
          <Reveal animation="fade-up" delay={200}>
            <p className="font-sans text-[#161616]/80 text-[14px] md:text-[15px] leading-relaxed max-w-[520px] mb-5">
                At Funded Academy, we believe trading is a craft, one that combines
                education, discipline, and technology. This Knowledge Base is your
                trusted companion along that path, guiding you through every step,
                from learning the basics to mastering advanced skills and
                understanding the structure of our programs.
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={400}>
            <p className="font-sans text-[#161616]/80 text-[14px] md:text-[15px] leading-relaxed max-w-[520px]">
                If you can&apos;t find what you&apos;re looking for, reach out through
                <span className="font-bold"> live chat or email support</span>,
                we&apos;re here to help you grow.
            </p>
          </Reveal>
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <Reveal animation="slide-in-right" delay={300} className="w-full max-w-[440px] md:max-w-[520px] aspect-[4/3] relative">
            <Image
              src="/academy/Rocket.svg"
              alt="Funded Academy rocket illustration"
              fill
              className="object-contain"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

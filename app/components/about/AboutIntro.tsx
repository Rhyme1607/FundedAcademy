import React from 'react';
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const AboutIntro = () => {
    return (
        <section className="w-full bg-black py-20 px-6 lg:px-[124px] md:px-16 flex flex-col md:flex-row items-center gap-10 lg:gap-[135px] md:gap-16">
            {/* Left Image */}
            <Reveal animation="slide-in-left" className="w-full md:w-1/2 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-[0px_0px_120px_0px_rgba(207,228,0,0.3)] border border-[var(--olive-100)]/30">
                    <Image
                        src="/about/intro-trader.png"
                        alt="Trader analyzing charts"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-cover"
                    />
                </div>
            </Reveal>

            {/* Right Text Content */}
            <div className="w-full md:w-1/2 flex flex-col gap-6">
                <Reveal animation="fade-up" delay={200}>
                    <h3 className="text-[var(--olive-100)] text-2xl md:text-[30px] font-bold leading-tight">
                        We empower traders with advanced analytics, guided learning, and a performance-based evaluation system that rewards discipline and growth.
                    </h3>
                </Reveal>
                <Reveal animation="fade-up" delay={400}>
                    <p className="text-white text-base md:text-[18px] leading-relaxed">
                        We are shaping the future of trading by creating an ecosystem where talent is discovered, supported, and scaled. At Funded Academy, traders do not just chase profits, they build mastery, confidence, and lasting success.
                    </p>
                </Reveal>
            </div>
        </section>
    );
};

export default AboutIntro;

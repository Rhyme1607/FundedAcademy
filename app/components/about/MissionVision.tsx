import React from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const MissionVision = () => {
  return (
    <section className="w-full bg-black py-20 px-6 lg:px-[124px] md:px-16">
      <div className="flex flex-col md:flex-row gap-[30px] justify-between">
        {/* Mission Box */}
        <Reveal animation="slide-in-left" className="flex-1">
          <div className="bg-black border border-gray-700/50 rounded-lg p-6 md:p-10 flex flex-col justify-between relative transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:border-[var(--olive-100)] group h-auto md:min-h-[436px]">
            <div className="space-y-4">
              <h3 className="text-white text-[30px] font-bold leading-[1.2] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                Our Mission
              </h3>
              <p className="text-white text-[18px] font-medium leading-relaxed">
                Our mission is to empower traders to transform their skill into
                lasting success. Our goal is to make professional trading
                accessible to anyone ready to prove their ability and take
                control of their financial future.
              </p>
            </div>
            {/* Icon - Bottom Right */}
            <div className="self-end mt-4">
              <Image
                src="/about/ourmission.gif"
                alt="Mission Icon"
                width={150}
                height={150}
                className="object-contain"
              />
            </div>
          </div>
        </Reveal>

        {/* Vision Box */}
        <Reveal animation="slide-in-right" className="flex-1">
          <div className="bg-black border border-gray-700/50 rounded-lg p-6 md:p-10 flex flex-col justify-between relative transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:border-[var(--olive-100)] group h-auto md:min-h-[436px]">
            <div className="space-y-4">
              <h3 className="text-white text-[30px] font-bold leading-[1.2] transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                Our Vision
              </h3>
              <p className="text-white text-[18px] font-medium leading-relaxed">
                Our vision is to reshape the future of trading by breaking down
                the barriers that hold traders back. We aim to create a global
                community where passion, performance, and education come
                together to unlock true potential.
              </p>
            </div>
            {/* Icon - Bottom Right */}
            <div className="self-end mt-4">
              <Image
                src="/about/ourvision.gif"
                alt="Vision Icon"
                width={150}
                height={150}
                className="object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default MissionVision;

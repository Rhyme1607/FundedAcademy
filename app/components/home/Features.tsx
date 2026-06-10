const features = [
  {
    title: "Support ",
    highlight: "that never sleeps.",
    description:
      "Real people, real help. Available 24/7 so you can stay focused on trading, not waiting.",
    icon: "/animation-2.gif",
  },
  {
    title: "Premium experience. ",
    highlight: "Practical pricing.",
    description:
      "Professional-grade infrastructure and programs built for value without compromise.",
    icon: "/premium exp.gif",
  },
  {
    title: "Fast payouts. ",
    highlight: "Fair process.",
    description:
      "Transparent, timely, and reliable. Your performance deserves results, not delays.",
    icon: "/fast access.gif",
  },
  {
    title: "Seamless ",
    highlight: "access anywhere.",
    description:
      "Trade effortlessly across desktop, web, and mobile with a secure, unified experience.",
    icon: "/full-earth.gif",
  },
];

import { Reveal } from "../shared/Reveal";
import Image from "next/image";

export default function Features() {
  return (
    <div className="flex flex-col gap-5 w-full max-w-[483px]">
      {features.map((feature, index) => (
        <Reveal key={index} animation="fade-up" delay={index * 100}>
          <div className="bg-[var(--extra-black)] border border-[#595959] flex gap-[30px] items-center p-[20px] rounded-[16px] w-full shrink-0 transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:border-[var(--olive-100)] group">
            <div className="flex flex-col gap-[12px] w-full">
              <p className="font-bold text-[18px] leading-[1.2] text-[var(--olive-100)]">
                <span>{feature.title}</span>
                <span className="text-white transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                  {feature.highlight}
                </span>
              </p>
              <p className="font-medium text-[14px] leading-[1.5] text-[var(--white-100)]">
                {feature.description}
              </p>
            </div>
            <div className="h-[60px] w-[47px] relative shrink-0">
              <Image
                alt=""
                className="object-contain"
                src={feature.icon}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

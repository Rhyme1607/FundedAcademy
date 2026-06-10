"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

const StarIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <Image
      src="/Shape.svg"
      alt="Star"
      fill
      className="object-contain" // Use object-contain to preserve aspect ratio
    />
  </div>
);



const reviews = [
  {
    title: "Best on the market",
    content: "I love this product because the support is great. Please ...",
    author: "Worldtraveler",
    date: "2 days ago",
  },
  {
    title: "Amazing Experience",
    content: "Funded Academy helped me scale my trading career...",
    author: "John Doe",
    date: "2 days ago",
  },
  {
    title: "Top Notch Support",
    content: "The dashboard is intuitive and payouts are fast.",
    author: "Jane Smith",
    date: "3 days ago",
  },
  {
    title: "Highly Recommended",
    content: "Transparent rules and excellent community.",
    author: "TraderPro",
    date: "5 days ago",
  },
];

export default function TrustpilotCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    const child = container?.children[index] as HTMLElement | undefined;
    if (!container || !child) return;

    const containerRect = container.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const targetLeft =
      childRect.left - containerRect.left + container.scrollLeft;

    container.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const nextIndex = (activeIndex - 1 + reviews.length) % reviews.length;
    scrollToIndex(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % reviews.length;
    scrollToIndex(nextIndex);
  };

  return (
    <div className="w-full bg-[#161616] py-[40px] md:py-[60px] flex flex-col gap-10 items-center relative overflow-hidden">
      <Reveal animation="fade-up">
        <h3 className="font-bold text-[30px] md:text-[40px] leading-[1.2] text-white text-center mb-5 max-w-[90%]">
          What customers say about us
        </h3>
      </Reveal>

      <div className="flex flex-col md:flex-row gap-5 items-center md:items-start justify-center w-full max-w-[1200px] px-5">
        {/* Summary Card */}
        <Reveal animation="slide-in-left" delay={200}>
          <div className="bg-white p-6 rounded shadow-sm w-full md:w-[280px] h-[220px] flex flex-col justify-center items-center shrink-0">
            <h3 className="text-2xl font-bold text-[#191919] mb-2">
              Excellent
            </h3>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="bg-[#00B67A] p-1 w-8 h-8 flex items-center justify-center"
                >
                  <StarIcon className="w-6 h-6 fill-white" />
                </div>
              ))}
            </div>
            <p className="text-sm text-[#191919] mb-4">
              Based on <span className="font-bold underline">456 reviews</span>
            </p>
            <div className="flex items-center gap-1">
              <StarIcon className="w-5 h-5 fill-[#00B67A]" />
              <span className="font-bold text-[#191919]">Trustpilot</span>
            </div>
          </div>
        </Reveal>

        {/* Reviews Carousel */}
        <Reveal
          animation="slide-in-right"
          delay={400}
          className="w-full md:w-auto overflow-hidden"
        >
          <div>
            <div
              ref={scrollRef}
              className="flex gap-5 overflow-hidden w-full pb-10 scrollbar-hide snap-x snap-mandatory"
            >
              {reviews.map((review, i) => (
                <div
                  key={i}
                  className="bg-white flex flex-col justify-between h-[220px] w-[300px] p-6 rounded shadow-sm shrink-0 snap-start"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className="bg-[#00B67A] p-0.5 w-5 h-5 flex items-center justify-center"
                        >
                          <StarIcon className="w-3 h-3 fill-white" />
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>

                  <h4 className="font-bold text-[#191919] text-base mb-2">
                    {review.title}
                  </h4>
                  <p className="text-sm text-[#191919] line-clamp-3 mb-4 flex-grow">
                    {review.content}
                  </p>

                  <p className="font-bold text-sm text-[var(--extra-black)]">
                    {review.author}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 mt-[-30px] mb-4">
              <button
                type="button"
                onClick={handlePrev}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#2C2D2D] text-white text-lg"
                aria-label="Previous review"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#2C2D2D] text-white text-lg"
                aria-label="Next review"
              >
                →
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="flex gap-2 mt-[-20px]">
        {reviews.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollToIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === activeIndex ? "bg-white" : "bg-[#2C2D2D]"
            }`}
            aria-label={`Go to review ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

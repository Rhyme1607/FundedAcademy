"use client";

import React from 'react';
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

// Explicitly using the verified and fixed individual assets.
// Order: Visa, Bitcoin, Mastercard, PayPal, Amex.
// FundedAcademy logo removed.
const ASSETS = [
    "/home/logos/visa.svg",
    "/home/logos/bitcoin.svg",
    "/home/logos/mastercard.svg",
    "/home/logos/paypal.svg",
    "/home/logos/amex.png",
];

export default function PaymentMethods() {
    return (
        <section className="w-full bg-[#161616] py-[60px] flex flex-col items-center justify-center gap-[40px] overflow-hidden">

            <Reveal animation="fade-up">
                <h2 className="font-bold text-[30px] leading-[1.2] text-white text-center">
                    Payment Methods We Accept
                </h2>
            </Reveal>

            {/* Marquee Container */}
            {/* Marquee Container */}
            {/* Marquee Container */}
            <Reveal animation="fade-in" delay={200} className="w-full">
                <div className="w-full relative flex overflow-hidden group">
                    {/* Track 1 */}
                    <div
                        className="flex gap-[80px] items-center whitespace-nowrap will-change-transform flex-shrink-0 animate-scroll-loop"
                    >
                        {[...ASSETS, ...ASSETS, ...ASSETS, ...ASSETS].map((src, index) => {
                            const isLarge = src.includes("bitcoin") || src.includes("mastercard") || src.includes("visa");
                            const sizeClass = isLarge ? "h-[50px]" : "h-[40px]";
                            return (
                                <div key={`t1-${index}`} className={`${sizeClass} w-auto flex items-center justify-center flex-shrink-0 mx-[40px] relative`}>
                                    <Image
                                        src={src}
                                        alt="Payment Method"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        className="h-full w-auto object-contain"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    {/* Track 2 (Duplicate) */}
                    <div
                        className="flex gap-[80px] items-center whitespace-nowrap will-change-transform flex-shrink-0 animate-scroll-loop"
                    >
                        {[...ASSETS, ...ASSETS, ...ASSETS, ...ASSETS].map((src, index) => {
                            const isLarge = src.includes("bitcoin") || src.includes("mastercard") || src.includes("visa");
                            const sizeClass = isLarge ? "h-[50px]" : "h-[40px]";
                            return (
                                <div key={`t2-${index}`} className={`${sizeClass} w-auto flex items-center justify-center flex-shrink-0 mx-[40px] relative`}>
                                    <Image
                                        src={src}
                                        alt="Payment Method"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        className="h-full w-auto object-contain"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

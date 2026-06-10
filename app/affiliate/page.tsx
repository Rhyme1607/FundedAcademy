"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import AffiliateGradient from "../components/affiliate/AffiliateGradient";
import { Reveal } from "../components/shared/Reveal";

export default function AffiliatePage() {
  const howItWorksSteps = [
    {
      title: "Sign Up",
      description: "Apply to join the Funded Academy Partner Program.",
      image: "/affiliate/signup.gif",
    },
    {
      title: "Share Your Link",
      description:
        "Receive a unique referral link to share with your audience.",
      image: "/affiliate/shareyourlink.gif",
    },
    {
      title: "Earn Commissions",
      description:
        "Get paid for every successful referral that completes a Funded Trader Program purchase.",
      image: "/affiliate/earncoms.gif",
    },
  ];

  interface FaqItem {
    question: string;
    answer: string;
    expanded: boolean;
  }

  const [faqs, setFaqs] = useState<FaqItem[]>([
    {
      question: "How do I track my earnings?",
      answer:
        "You’ll have access to a partner dashboard showing real-time data on sign-ups, conversions, and payouts.",
      expanded: true,
    },
    {
      question: "When do I get paid?",
      answer: "Payouts are processed monthly for all approved commissions.",
      expanded: false,
    },
    {
      question: "Is there a minimum payout threshold?",
      answer: "Yes, the minimum payout threshold is $100.",
      expanded: false,
    },
    {
      question: "Can I promote Funded Academy worldwide?",
      answer: "Yes, you can promote our programs to traders globally.",
      expanded: false,
    },
  ]);

  const toggleFaq = (index: number) => {
    setFaqs(
      faqs.map((faq, i) => ({
        ...faq,
        expanded: i === index ? !faq.expanded : faq.expanded,
      })),
    );
  };

  const [scrollY, setScrollY] = useState(0);
  const [parallaxEnabled, setParallaxEnabled] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mql) {
      const onChange = () => setParallaxEnabled(!mql.matches);
      mql.addEventListener?.("change", onChange);
      mql.addListener?.(onChange);

      return () => {
        mql.removeEventListener?.("change", onChange);
        mql.removeListener?.(onChange);
      };
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroGradientOffset = parallaxEnabled
    ? Math.min(scrollY * 0.12, 140)
    : 0;
  const heroImageOffset = parallaxEnabled ? Math.min(scrollY * 0.06, 90) : 0;
  const joinBgOffset = parallaxEnabled ? Math.min(scrollY * 0.08, 160) : 0;

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen pt-[58px] md:pt-[92px] flex flex-col items-center justify-start overflow-hidden bg-black">
        {/* Background Gradient */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              transform: `translate3d(0, ${heroGradientOffset}px, 0)`,
              willChange: parallaxEnabled ? "transform" : undefined,
            }}
          >
            <AffiliateGradient />
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[784px] mx-auto flex flex-col items-center text-center gap-8 px-6 md:px-0">
          <div className="space-y-6 flex flex-col items-center">
            <Reveal animation="fade-up" delay={200}>
              <span className="text-[16px] text-white font-medium leading-none tracking-[0.32px]">
                Partner With Funded Academy
              </span>
            </Reveal>

            <Reveal animation="fade-up" delay={350}>
              <h1 className="font-bold text-[44px] md:text-[60px] leading-[1.2] tracking-[0px] text-white">
                Share Opportunity. Earn as You Grow.
              </h1>
            </Reveal>

            <Reveal animation="fade-up" delay={500}>
              <p className="text-[18px] text-[#e2e2e2] max-w-[784px] leading-[1.5]">
                Turn your network into a source of income. The Funded Academy
                Partner Program is designed for creators, mentors, and trading
                communities who want to build lasting value while earning
                competitive commissions.
              </p>
            </Reveal>

            <Reveal animation="fade-up" delay={650}>
              <div className="pt-4">
                <button className="bg-[#cfe400] text-[#161616] px-[45px] py-[18px] rounded-[16px] font-bold text-[18px] tracking-[0.36px]">
                  Share success. Get rewarded.
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Hero Image Container */}
        <Reveal
          animation="fade-in"
          delay={250}
          className="relative w-full mt-auto"
        >
          <div
            className="relative w-full"
            style={{
              transform: `translate3d(0, ${heroImageOffset}px, 0)`,
              willChange: parallaxEnabled ? "transform" : undefined,
            }}
          >
            <Image
              src="/affiliate/sands-ripple.png"
              alt="Hero Background"
              width={1920}
              height={1080}
              className="w-full h-auto"
              priority
            />
            {/* Hero Bottom Gradient Fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>
        </Reveal>
      </section>

      {/* Stats / Why Partner Section */}
      <section className="py-[60px] md:py-[120px] px-6 md:px-[124px] bg-black relative">
        <div className="max-w-[784px] mx-auto mb-[40px] md:mb-[80px] text-center flex flex-col gap-[12px]">
          <Reveal animation="fade-up">
            <p className="text-[21px] font-semibold leading-[1.5] text-white">
              About the Program
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={200}>
            <p className="text-[18px] font-medium text-[#e2e2e2] leading-[1.5]">
              Our Partner Program gives you the opportunity to earn by referring
              traders to Funded Academy’s evaluation programs. Each referral
              that joins our program contributes to your commission. Simple,
              transparent, and performance driven.
              <br />
              <br />
              You share the opportunity. We handle the rest.
            </p>
          </Reveal>
        </div>

        <div className="max-w-[1194px] mx-auto grid grid-cols-1 lg:grid-cols-[420px_minmax(0,1fr)] gap-[40px] lg:gap-[80px] items-stretch">
          <Reveal animation="slide-in-left" className="h-full">
            <div className="relative min-h-[420px] rounded-[8px] overflow-hidden bg-[#cfe400] border-2 border-[#595959] isolate h-full">
              <Image
                src="/affiliate/surfer.png"
                alt="Why Partner With Funded Academy"
                fill
                className="object-cover object-center saturate-0 mix-blend-multiply"
              />
            </div>
          </Reveal>

          <div className="space-y-12">
            <Reveal animation="fade-up">
              <div>
                <h2 className="text-[40px] md:text-[48px] font-medium leading-[1.2] mb-6 text-white">
                  Why Partner With Funded Academy
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-6">
              {[
                {
                  title: "Fair Rewards",
                  desc: "Earn up to 20% commission on every funded trader program purchased through your link.",
                },
                {
                  title: "Built on Trust",
                  desc: "Work with a company that values transparency, reliability, and long-term relationships.",
                },
                {
                  title: "Global Reach",
                  desc: "We operate worldwide, giving you the ability to reach traders across regions and time zones.",
                },
                {
                  title: "Tools That Empower You",
                  desc: "Track your performance through your personal dashboard with real-time data and insights.",
                },
                {
                  title: "Support That Never Sleeps",
                  desc: "Our team is here to help you succeed, from setup to growth.",
                },
              ].map((item, idx) => (
                <Reveal key={item.title} animation="fade-up" delay={idx * 100}>
                  <div className="space-y-2">
                    <h3 className="text-[21px] font-bold leading-[1.2] text-[#c6c600]">
                      {item.title}
                    </h3>
                    <p className="text-[18px] font-medium text-white leading-[1.5]">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-[60px] md:py-[120px] px-6 md:px-[124px] bg-black relative overflow-hidden">
        <div className="max-w-[1194px] mx-auto relative z-10 flex flex-col items-center gap-[40px]">
          <div className="w-full max-w-[784px] flex flex-col items-center gap-5 text-center">
            <Reveal animation="fade-up">
              <h2 className="text-[30px] font-bold leading-[1.2] text-white">
                How It Works
              </h2>
            </Reveal>
          </div>

          <div className="w-full flex flex-col md:flex-row items-stretch justify-center gap-[30px]">
            {howItWorksSteps.map((step, index) => (
              <Reveal
                key={step.title}
                animation="fade-up"
                delay={index * 150}
                className="w-full md:flex-1 h-full"
              >
                <div className="w-full h-full min-h-[420px] bg-black border-[2px] border-[#595959] rounded-[8px] p-[40px] flex flex-col justify-between items-start gap-[40px] transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:border-[var(--olive-100)] group">
                  <div className="flex flex-col gap-[12px] text-left w-full">
                    <h3 className="text-[24px] font-bold leading-[1.2] text-white transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                      {`${index + 1}. ${step.title}`}
                    </h3>
                    <p className="text-[18px] font-medium leading-[1.5] text-white">
                      {step.description}
                    </p>
                  </div>
                  <div className="relative w-[160px] h-[160px] self-center">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal animation="fade-up" delay={250}>
            <p className="w-full max-w-[784px] text-center text-[21px] font-medium leading-[1.2] text-[#cfe400]">
              It’s that straightforward; your performance defines your rewards.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Partner Tiers */}
      <section className="py-[60px] md:py-[120px] px-6 md:px-[124px] bg-black relative overflow-hidden">
        <div className="max-w-[1194px] mx-auto relative z-10">
          <div className="flex flex-col items-center justify-center mb-[40px] gap-5 text-center w-full">
            <Reveal animation="fade-up">
              <h2 className="text-[30px] font-bold leading-[1.2] text-white">
                Partner Tiers
              </h2>
            </Reveal>
            <Reveal animation="fade-up" delay={200}>
              <p className="text-[21px] font-medium leading-[1.2] text-[#cfe400]">
                The more you grow, the more you earn.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] items-stretch">
            {[
              {
                tier: "Tier 1",
                rate: "15%",
                program: "FTP for CFD",
                eligibility: "Standard Partner Entry",
                gif: "/affiliate/t1.gif",
              },
              {
                tier: "Tier 2",
                rate: "18%",
                program: "FTP for CFD",
                eligibility: "Consistent Referrals",
                gif: "/affiliate/t2.gif",
              },
              {
                tier: "Tier 3",
                rate: "20%",
                program: "FTP for CFD",
                eligibility: "Top-Performing Partners",
                gif: "/affiliate/t3.gif",
              },
            ].map((tier, i) => (
              <Reveal key={i} animation="fade-up" delay={i * 150}>
                <div className="bg-black border-2 border-[#595959] rounded-[8px] p-[40px] flex flex-col gap-[20px] h-full transition-all duration-500 transform-gpu hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-[var(--olive-100)] active:-translate-y-2 active:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:border-[var(--olive-100)] group">
                  <div className="flex justify-between items-start">
                    <h3 className="text-[24px] font-bold text-white transition-transform duration-500 group-hover:translate-x-1 group-active:translate-x-1">
                      {tier.tier}
                    </h3>
                    <div className="flex gap-[10px] items-center">
                      <Image
                        src={tier.gif}
                        alt={`${tier.tier} Badge`}
                        width={60}
                        height={60}
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-[48px] font-medium text-[#c6c600] leading-[1.2]">
                      {tier.rate}
                    </div>
                    <div className="text-[#c6c600] text-[18px] font-bold leading-[1.2]">
                      Comission
                    </div>

                    <div className="pt-[20px] text-[18px] font-medium leading-[1.5] text-white">
                      <p>Program : {tier.program}</p>
                      <p>Eligibility : {tier.eligibility}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-[60px] md:py-[120px] px-6 md:px-[124px] bg-black">
        <div className="max-w-[1194px] mx-auto">
          <Reveal animation="fade-up">
            <h2 className="text-[30px] font-bold leading-[1.2] mb-[40px] text-center text-white">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="bg-[#161616] rounded-[8px] p-[40px] flex flex-col gap-[20px] max-w-[984px] mx-auto">
            {faqs.map((faq, i) => (
              <Reveal key={faq.question} animation="fade-up" delay={i * 75}>
                <div
                  className={`flex flex-col gap-[15px] pb-[30px] ${i !== 0 ? "pt-[10px]" : "pt-0"
                    } ${i !== faqs.length - 1 ? "border-b border-[#d3d300]" : ""
                    }`}
                >
                  <div
                    className="flex justify-between items-center cursor-pointer group"
                    onClick={() => toggleFaq(i)}
                  >
                    <p className="text-[24px] font-bold leading-[1.2] text-white">
                      {faq.question}
                    </p>
                    <div className="relative shrink-0 size-[36px] text-[#d3d300]">
                      {faq.expanded ? (
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 36 36"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="18"
                            cy="18"
                            r="17.5"
                            stroke="currentColor"
                          />
                          <path
                            d="M12 18H24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 36 36"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="18"
                            cy="18"
                            r="17.5"
                            stroke="currentColor"
                          />
                          <path
                            d="M18 12V24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M12 18H24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  {faq.expanded && (
                    <p className="text-[18px] font-medium leading-[1.5] text-[#e2e2e2]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join Today Section */}
      <section className="relative w-full h-[778px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0"
            style={{
              transform: `translate3d(0, ${joinBgOffset}px, 0)`,
              willChange: parallaxEnabled ? "transform" : undefined,
            }}
          >
            <Image
              src="/affiliate/rectangle-131.png"
              alt="Background"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-[784px] mx-auto text-center px-6 flex flex-col items-center gap-[36px]">
          <div className="flex flex-col gap-[12px] items-center w-full">
            <Reveal animation="fade-up">
              <h2 className="text-[60px] font-bold text-white leading-[1.2] w-full">
                Join Today
              </h2>
            </Reveal>
            <Reveal animation="fade-up" delay={200}>
              <p className="text-[24px] font-bold text-white leading-[1.2] w-full">
                Becoming a partner takes less than two minutes.
                <br />
                Start sharing, start earning, and grow alongside Funded Academy.
              </p>
            </Reveal>
          </div>

          <Reveal animation="fade-up" delay={350}>
            <button className="bg-[#cfe400] text-[#161616] px-[45px] py-[18px] rounded-[16px] font-bold text-[18px] tracking-[0.36px]">
              Share success. Get rewarded.
            </button>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
